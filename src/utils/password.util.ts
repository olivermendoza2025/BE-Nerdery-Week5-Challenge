import bcrypt from 'bcryptjs';

// How many times bcrypt scrambles the password
const SALT_ROUNDS = 5;

/**
 * Hash a plain text password using bcryptjs
 * @param password - The plain text password to hash
 * @returns Promise containing the hashed password
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Verify a plain text password against a hashed password
 * @param password - The plain text password to verify
 * @param hashedPassword - The hashed password to compare against
 * @returns Promise containing boolean indicating if passwords match
 */
export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}
