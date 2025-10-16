'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { auth } from '@/lib/firebase/config';
import { addPatient, updatePatient, deletePatient as fbDeletePatient } from '@/lib/firebase/firestore';
import { redirect } from 'next/navigation';

const PatientSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    dateOfBirth: z.string().min(1, "Date of birth is required."),
    gender: z.enum(['Male', 'Female', 'Other', '']),
    contactInfo: z.string().min(1, "Contact info is required."),
    medicalHistory: z.string().optional(),
});


export async function createPatientAction(prevState: any, formData: FormData) {
    if (!auth.currentUser) {
        return { message: 'Not authenticated', status: 'error' };
    }

    const validatedFields = PatientSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: "Invalid form data",
            errors: validatedFields.error.flatten().fieldErrors,
            status: 'error',
        };
    }

    try {
        await addPatient({
            ...validatedFields.data,
            createdBy: auth.currentUser.uid,
        });
    } catch (e) {
        return { message: 'Failed to create patient', status: 'error' };
    }

    revalidatePath('/patients');
    redirect('/patients');
}

export async function updatePatientAction(patientId: string, prevState: any, formData: FormData) {
    if (!auth.currentUser) {
        return { message: 'Not authenticated', status: 'error' };
    }

    const validatedFields = PatientSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: "Invalid form data",
            errors: validatedFields.error.flatten().fieldErrors,
            status: 'error',
        };
    }

    try {
        await updatePatient(patientId, validatedFields.data);
    } catch (e) {
        return { message: 'Failed to update patient', status: 'error' };
    }

    revalidatePath('/patients');
    revalidatePath(`/patients/${patientId}`);
    return { message: 'Patient updated successfully', status: 'success' };
}

export async function deletePatientAction(id: string) {
    try {
        await fbDeletePatient(id);
        revalidatePath('/patients');
        return { message: 'Patient deleted successfully', status: 'success' };
    } catch (error) {
        return { message: 'Failed to delete patient', status: 'error' };
    }
}
