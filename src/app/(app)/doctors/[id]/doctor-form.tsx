'use client';

import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

import { updateDoctorAction } from '../actions';
import type { Doctor } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { FormSubmitButton } from '@/components/form-submit-button';

const initialState = {
  message: '',
  status: '',
};

export function EditDoctorForm({ doctor }: { doctor: Doctor }) {
  const updateDoctorWithId = updateDoctorAction.bind(null, doctor.id);
  const [state, formAction] = useFormState(updateDoctorWithId, initialState);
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
          <CardTitle>Edit Doctor Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" defaultValue={doctor.name} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialty">Specialty</Label>
            <Input id="specialty" name="specialty" defaultValue={doctor.specialty} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactInfo">Contact Info</Label>
            <Input id="contactInfo" name="contactInfo" defaultValue={doctor.contactInfo} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="officeAddress">Office Address</Label>
            <Input id="officeAddress" name="officeAddress" defaultValue={doctor.officeAddress} />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <FormSubmitButton>Save Changes</FormSubmitButton>
        </CardFooter>
      </Card>
    </form>
  );
}
