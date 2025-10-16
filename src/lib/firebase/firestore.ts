import { db } from './config';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import type { Patient, Doctor, DoctorAssignment } from '../types';

// Patient Functions
export const addPatient = async (patientData: Omit<Patient, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'patients'), {
    ...patientData,
    createdAt: Date.now(),
  });
  return docRef.id;
};

export const getPatients = async (userId: string) => {
  const q = query(collection(db, 'patients'), where('createdBy', '==', userId));
  const querySnapshot = await getDocs(q);
  const patients: Patient[] = [];
  querySnapshot.forEach((doc) => {
    patients.push({ id: doc.id, ...doc.data() } as Patient);
  });
  return patients.sort((a, b) => b.createdAt - a.createdAt);
};

export const getPatient = async (id: string) => {
  const docRef = doc(db, 'patients', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Patient;
  }
  return null;
};

export const updatePatient = async (id: string, data: Partial<Patient>) => {
  const docRef = doc(db, 'patients', id);
  await updateDoc(docRef, data);
};

export const deletePatient = async (id: string) => {
  await deleteDoc(doc(db, 'patients', id));
};

// Doctor Functions
export const addDoctor = async (doctorData: Omit<Doctor, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'doctors'), {
    ...doctorData,
    createdAt: Date.now(),
  });
  return docRef.id;
};

export const getDoctors = async (userId: string) => {
  // In a real app, you might not want to scope doctors to users, but we do for this example
  const q = query(collection(db, 'doctors'), where('createdBy', '==', userId));
  const querySnapshot = await getDocs(q);
  const doctors: Doctor[] = [];
  querySnapshot.forEach((doc) => {
    doctors.push({ id: doc.id, ...doc.data() } as Doctor);
  });
  return doctors.sort((a, b) => b.createdAt - a.createdAt);
};

export const getDoctor = async (id: string) => {
  const docRef = doc(db, 'doctors', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Doctor;
  }
  return null;
};

export const updateDoctor = async (id: string, data: Partial<Doctor>) => {
  const docRef = doc(db, 'doctors', id);
  await updateDoc(docRef, data);
};

export const deleteDoctor = async (id: string) => {
  await deleteDoc(doc(db, 'doctors', id));
};


// Doctor Assignment Functions
export const assignDoctorToPatient = async (patientId: string, doctorId: string) => {
  const docRef = await addDoc(collection(db, 'doctorAssignments'), {
    patientId,
    doctorId,
    assignedAt: Date.now(),
  });
  return docRef.id;
};

export const getAssignedDoctorsForPatient = async (patientId: string) => {
  const q = query(collection(db, 'doctorAssignments'), where('patientId', '==', patientId));
  const querySnapshot = await getDocs(q);
  const assignments: DoctorAssignment[] = [];
  querySnapshot.forEach((doc) => {
    assignments.push({ id: doc.id, ...doc.data() } as DoctorAssignment);
  });
  
  const doctorPromises = assignments.map(assignment => getDoctor(assignment.doctorId));
  const doctors = (await Promise.all(doctorPromises)).filter(Boolean) as Doctor[];

  return doctors;
};

export const removeDoctorFromPatient = async (patientId: string, doctorId: string) => {
  const q = query(collection(db, 'doctorAssignments'), where('patientId', '==', patientId), where('doctorId', '==', doctorId));
  const querySnapshot = await getDocs(q);
  
  const deletePromises: Promise<void>[] = [];
  querySnapshot.forEach((document) => {
    deletePromises.push(deleteDoc(doc(db, 'doctorAssignments', document.id)));
  });
  
  await Promise.all(deletePromises);
};
