import { getPatient, getDoctors, getAssignedDoctorsForPatient } from '@/lib/firebase/firestore';
import { notFound, redirect } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { EditPatientForm } from './patient-form';
import { SpecialistSuggester } from './specialist-suggester';
import { DoctorMapper } from './doctor-mapper';
import { auth } from '@/lib/firebase/config';

export default async function PatientDetailPage({ params }: { params: { id: string } }) {
  const patient = await getPatient(params.id);

  if (!patient) {
    notFound();
  }
  
  if (patient.createdBy !== auth.currentUser?.uid) {
     // Basic security check, should be enforced by Firestore rules
    redirect('/patients');
  }

  // Fetch all doctors for the assignment dropdown
  const allDoctors = await getDoctors(auth.currentUser.uid);
  const assignedDoctors = await getAssignedDoctorsForPatient(params.id);

  return (
    <div className="space-y-8">
       <div className="flex">
        <Button variant="outline" size="icon" asChild>
            <Link href="/patients">
                <ChevronLeft className="h-4 w-4" />
            </Link>
        </Button>
      </div>

      <DashboardHeader
        title={patient.name}
        subtitle={`Patient ID: ${patient.id}`}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <EditPatientForm patient={patient} />
            <DoctorMapper patientId={patient.id} allDoctors={allDoctors} assignedDoctors={assignedDoctors} />
        </div>
        <div className="lg:col-span-1">
            <SpecialistSuggester initialDescription={patient.medicalHistory} />
        </div>
      </div>
    </div>
  );
}
