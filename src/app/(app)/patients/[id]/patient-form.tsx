'use client';

import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

import { updatePatientAction } from '../actions';
import type { Patient } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormSubmitButton } from '@/components/form-submit-button';

const initialState = {
  message: '',
  status: '',
};

export function EditPatientForm({ patient }: { patient: Patient }) {
  const updatePatientWithId = updatePatientAction.bind(null, patient.id);
  const [state, formAction] = useFormState(updatePatientWithId, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.status === 'success') {
        toast({
          title: 'Success',
          description: state.message,
        });
      } else {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>Edit Patient Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" defaultValue={patient.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Date of Birth</Label>
            <Input id="dateOfBirth" name="dateOfBirth" type="date" defaultValue={patient.dateOfBirth} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="gender">Gender</Label>
            <Select name="gender" defaultValue={patient.gender}>
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactInfo">Contact Info (Email or Phone)</Label>
            <Input id="contactInfo" name="contactInfo" defaultValue={patient.contactInfo} />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="medicalHistory">Medical History</Label>
            <Textarea id="medicalHistory" name="medicalHistory" defaultValue={patient.medicalHistory} rows={5} />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <FormSubmitButton>Save Changes</FormSubmitButton>
        </CardFooter>
      </Card>
    </form>
  );
}
