import { Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  twoFactorSecret?: string;
  twoFactorEnabled: boolean;
  isVerified: boolean;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IUserInput {
  email: string;
  password: string;
}

export interface IAuthToken {
  userId: string;
  email: string;
  isVerified: boolean;
} 