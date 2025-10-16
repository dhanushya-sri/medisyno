'use server';

import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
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
  
  const { email, password } = validatedFields.data;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { message: 'Registration successful!', success: true, user: userCredential.user };
  } catch (error: any) {
    return { message: error.message || 'Registration failed.', success: false };
  }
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

  const { email, password } = validatedFields.data;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { message: 'Login successful!', success: true, user: userCredential.user };
  } catch (error: any) {
    return { message: error.message || 'Login failed.', success: false };
  }
}
