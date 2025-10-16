import type { User as FirebaseUser } from 'firebase/auth';

export interface User extends FirebaseUser {
  // Example of extending for role-based access control
  role?: 'admin' | 'practitioner';
}

export type Patient = {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other' | '';
  contactInfo: string;
  medicalHistory: string;
  createdBy: string; // User UID
  createdAt: number;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  contactInfo: string;
  officeAddress: string;
  createdBy: string; // User UID
  createdAt: number;
};

export type DoctorAssignment = {
  id: string;
  patientId: string;
  doctorId: string;
  assignedAt: number;
};
