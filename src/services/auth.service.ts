import { SignUpDto } from '../dtos/auth/requests/signup.dto';
import { plainToInstance } from 'class-transformer';
import { UserDto } from '../dtos/auth/responses/user.dto';
import { Conflict, Unauthorized } from 'http-errors'
import prisma from '../prisma';
import { hashPassword, verifyPassword } from '../utils/password.util';
import { generateToken, verifyToken } from '../utils/jwt.util';

export class AuthService {

  static async signup(body: SignUpDto): Promise<{ user: UserDto; token: string }> {
    const exists = await prisma.user.findUnique({ where: { email: body.email } });

    if (exists) {
      throw new Conflict('User with this email already exists');
    }

    const hashedPassword = await hashPassword(body.password);

    const user = await prisma.user.create({
      data: {
        ...body,
        password: hashedPassword,
      },
    });

    const token = generateToken({
      userId: user.id,
      email: user.email,
    });

    return {
      user: plainToInstance(UserDto, user, {
        excludeExtraneousValues: true,
      }),
      token,
    };
  }

  static async signin(email: string, password: string): Promise<{ user: UserDto; token: string }> {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new Unauthorized('Invalid email or password');
    }

    const isPasswordValid = await verifyPassword(password, user.password);

    if (!isPasswordValid) {
      throw new Unauthorized('Invalid email or password');
    }

    const token = generateToken({
      userId: user.id,
      email: user.email,
    });

    return {
      user: plainToInstance(UserDto, user, {
        excludeExtraneousValues: true,
      }),
      token,
    };
  }

  static async forgotPassword(email: string): Promise<{ message: string; token?: string }> {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return { message: 'If an account with that email exists, a password reset link has been sent' };
    }

    const resetToken = generateToken({
      userId: user.id,
      email: user.email,
    });

    await prisma.user.update({
      where: { id: user.id },
      data: { resetPasswordToken: resetToken },
    });

    return { 
      message: 'Password reset link has been sent',
      token: resetToken,
    };
  }

  static async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const payload = verifyToken(token);

    if (!payload) {
      throw new Unauthorized('Invalid or expired reset token');
    }

    const user = await prisma.user.findUnique({ where: { id: payload.userId } });

    if (!user || user.resetPasswordToken !== token) {
      throw new Unauthorized('Invalid or expired reset token');
    }

    const hashedPassword = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: payload.userId },
      data: { 
        password: hashedPassword,
        resetPasswordToken: null,
      },
    });

    return { message: 'Password reset successfully' };
  }
}
