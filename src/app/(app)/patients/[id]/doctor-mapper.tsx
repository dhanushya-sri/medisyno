'use client';

import { useState, useTransition } from 'react';
import { assignDoctorToPatient, removeDoctorFromPatient } from '@/lib/firebase/firestore';
import type { Doctor } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { revalidatePath } from 'next/cache'; // This won't work on client, but we will call a server action
import { useRouter } from 'next/navigation';
import { Loader2, Trash2, UserPlus } from 'lucide-react';

async function assignDoctorAction(patientId: string, doctorId: string) {
    'use server';
    await assignDoctorToPatient(patientId, doctorId);
}

async function removeDoctorAction(patientId: string, doctorId: string) {
    'use server';
    await removeDoctorFromPatient(patientId, doctorId);
}

export function DoctorMapper({ patientId, allDoctors, assignedDoctors }: { patientId: string, allDoctors: Doctor[], assignedDoctors: Doctor[] }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();

  const unassignedDoctors = allDoctors.filter(
    (doc) => !assignedDoctors.some((assignedDoc) => assignedDoc.id === doc.id)
  );

  const handleAssign = () => {
    if (!selectedDoctorId) return;
    startTransition(async () => {
      await assignDoctorAction(patientId, selectedDoctorId);
      toast({ title: 'Success', description: 'Doctor assigned successfully.' });
      setSelectedDoctorId('');
      router.refresh();
    });
  };
  
  const handleRemove = (doctorId: string) => {
    startTransition(async () => {
      await removeDoctorAction(patientId, doctorId);
      toast({ title: 'Success', description: 'Doctor unassigned successfully.' });
      router.refresh();
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Doctor Assignments</CardTitle>
        <CardDescription>Assign and manage doctors for this patient.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <h4 className="font-semibold">Assigned Doctors</h4>
          {assignedDoctors.length > 0 ? (
            <ul className="space-y-2">
              {assignedDoctors.map(doc => (
                <li key={doc.id} className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <p className="font-medium">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">{doc.specialty}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleRemove(doc.id)} disabled={isPending}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No doctors assigned yet.</p>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Select value={selectedDoctorId} onValueChange={setSelectedDoctorId}>
          <SelectTrigger className="w-full sm:w-[250px]">
            <SelectValue placeholder="Select a doctor to assign" />
          </SelectTrigger>
          <SelectContent>
            {unassignedDoctors.map(doc => (
              <SelectItem key={doc.id} value={doc.id}>{doc.name} - {doc.specialty}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={handleAssign} disabled={isPending || !selectedDoctorId}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <UserPlus className="mr-2 h-4 w-4" />}
          Assign Doctor
        </Button>
      </CardFooter>
    </Card>
  );
}
