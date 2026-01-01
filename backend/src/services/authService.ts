import jwt from 'jsonwebtoken';
import { IUser, IAuthToken } from '../interfaces/IUser';
import User from '../models/User';
import { emailService } from './emailService';

class AuthService {
  private readonly JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
  private readonly JWT_EXPIRES_IN = '1d';
  private readonly VERIFICATION_CODE_EXPIRY = 10 * 60 * 1000; // 10 minutes

  private verificationCodes: Map<string, { code: string; expires: number }> = new Map();

  generateToken(user: IUser): string {
    const payload: IAuthToken = {
      userId: user._id,
      email: user.email,
      isVerified: user.isVerified
    };

    return jwt.sign(payload, this.JWT_SECRET, {
      expiresIn: this.JWT_EXPIRES_IN
    });
  }

  generateVerificationCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendVerificationCode(email: string): Promise<void> {
    const code = this.generateVerificationCode();
    const expires = Date.now() + this.VERIFICATION_CODE_EXPIRY;

    this.verificationCodes.set(email, { code, expires });
    await emailService.sendVerificationCode(email, code);
  }

  verifyCode(email: string, code: string): boolean {
    const verification = this.verificationCodes.get(email);
    
    if (!verification) {
      return false;
    }

    if (Date.now() > verification.expires) {
      this.verificationCodes.delete(email);
      return false;
    }

    if (verification.code !== code) {
      return false;
    }

    this.verificationCodes.delete(email);
    return true;
  }

  async register(email: string, password: string): Promise<IUser> {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    const user = await User.create({
      email,
      password,
      twoFactorEnabled: true // Enable 2FA by default
    });

    await this.sendVerificationCode(email);
    return user;
  }

  async login(email: string, password: string): Promise<{ user: IUser; needsVerification: boolean }> {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    if (user.twoFactorEnabled) {
      await this.sendVerificationCode(email);
      return { user, needsVerification: true };
    }

    return { user, needsVerification: false };
  }
}

export const authService = new AuthService(); 