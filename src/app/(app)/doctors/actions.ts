'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { auth } from '@/lib/firebase/config';
import { addDoctor, updateDoctor, deleteDoctor as fbDeleteDoctor } from '@/lib/firebase/firestore';
import { redirect } from 'next/navigation';

const DoctorSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    specialty: z.string().min(2, "Specialty is required."),
    contactInfo: z.string().min(1, "Contact info is required."),
    officeAddress: z.string().min(1, "Office address is required."),
});


export async function createDoctorAction(prevState: any, formData: FormData) {
    if (!auth.currentUser) {
        return { message: 'Not authenticated', status: 'error' };
    }

    const validatedFields = DoctorSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: "Invalid form data",
            errors: validatedFields.error.flatten().fieldErrors,
            status: 'error',
        };
    }

    try {
        await addDoctor({
            ...validatedFields.data,
            createdBy: auth.currentUser.uid,
        });
    } catch (e) {
        return { message: 'Failed to create doctor', status: 'error' };
    }

    revalidatePath('/doctors');
    redirect('/doctors');
}

export async function updateDoctorAction(doctorId: string, prevState: any, formData: FormData) {
    if (!auth.currentUser) {
        return { message: 'Not authenticated', status: 'error' };
    }

    const validatedFields = DoctorSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            message: "Invalid form data",
            errors: validatedFields.error.flatten().fieldErrors,
            status: 'error',
        };
    }

    try {
        await updateDoctor(doctorId, validatedFields.data);
    } catch (e) {
        return { message: 'Failed to update doctor', status: 'error' };
    }

    revalidatePath('/doctors');
    revalidatePath(`/doctors/${doctorId}`);
    return { message: 'Doctor updated successfully', status: 'success' };
}

export async function deleteDoctorAction(id: string) {
    try {
        await fbDeleteDoctor(id);
        revalidatePath('/doctors');
        return { message: 'Doctor deleted successfully', status: 'success' };
    } catch (error) {
        return { message: 'Failed to delete doctor', status: 'error' };
    }
}
