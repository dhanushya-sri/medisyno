import { getDoctor } from '@/lib/firebase/firestore';
import { notFound, redirect } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { EditDoctorForm } from './doctor-form';
import { auth } from '@/lib/firebase/config';

export default async function DoctorDetailPage({ params }: { params: { id: string } }) {
  const doctor = await getDoctor(params.id);

  if (!doctor) {
    notFound();
  }
  
  if (doctor.createdBy !== auth.currentUser?.uid) {
    redirect('/doctors');
  }

  return (
    <div className="space-y-8">
       <div className="flex">
        <Button variant="outline" size="icon" asChild>
            <Link href="/doctors">
                <ChevronLeft className="h-4 w-4" />
            </Link>
        </Button>
      </div>

      <DashboardHeader
        title={doctor.name}
        subtitle={`Specialty: ${doctor.specialty}`}
      />
      
      <EditDoctorForm doctor={doctor} />
    </div>
  );
}
