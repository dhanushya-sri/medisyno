'use server';

import { z } from 'zod';

const AuthSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters long.'),
});

type AuthState = {
  message: string;
  success: boolean;
  user?: any;
};

// Mock user object for demonstration
const mockUser = {
  uid: 'mock-user-id-123',
  email: 'test@example.com',
  displayName: 'Mock User',
  role: 'admin',
};

export async function registerUser(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const validatedFields = AuthSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.password?.[0] || 'Invalid email or password.',
      success: false,
    };
  }
  
  console.log('Mock Registration with:', validatedFields.data.email);

  return { 
    message: 'Registration successful!', 
    success: true, 
    user: { ...mockUser, email: validatedFields.data.email } 
  };
}

export async function loginUser(prevState: AuthState, formData: FormData): Promise<AuthState> {
    const validatedFields = AuthSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      message: 'Invalid email or password.',
      success: false,
    };
  }
  
  console.log('Mock Login with:', validatedFields.data.email);

  return { 
    message: 'Login successful!', 
    success: true, 
    user: { ...mockUser, email: validatedFields.data.email } 
  };
}
