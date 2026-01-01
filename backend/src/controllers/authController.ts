import { Request, Response } from 'express';
import { authService } from '../services/authService';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await authService.register(email, password);
    
    res.status(201).json({
      message: 'Registration successful. Please check your email for verification code.',
      userId: user._id
    });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : 'Registration failed'
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const { user, needsVerification } = await authService.login(email, password);

    if (needsVerification) {
      res.status(200).json({
        message: 'Please enter the verification code sent to your email',
        needsVerification: true,
        userId: user._id
      });
    } else {
      const token = authService.generateToken(user);
      res.status(200).json({
        token,
        user: {
          id: user._id,
          email: user.email,
          isVerified: user.isVerified
        }
      });
    }
  } catch (error) {
    res.status(401).json({
      message: error instanceof Error ? error.message : 'Login failed'
    });
  }
};

export const verifyCode = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, code } = req.body;
    const isValid = authService.verifyCode(email, code);

    if (!isValid) {
      res.status(400).json({ message: 'Invalid or expired verification code' });
      return;
    }

    const user = await User.findOne({ email });
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    user.isVerified = true;
    await user.save();

    const token = authService.generateToken(user);
    res.status(200).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : 'Verification failed'
    });
  }
}; 