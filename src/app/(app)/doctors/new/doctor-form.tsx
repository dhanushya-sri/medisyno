'use client';

import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

import { createDoctorAction } from '../actions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { FormSubmitButton } from '@/components/form-submit-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const initialState = {
  message: '',
  errors: {},
  status: '',
};

export function DoctorForm() {
  const [state, formAction] = useFormState(createDoctorAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'error') {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>New Doctor Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="Dr. Jane Smith" />
            {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialty">Specialty</Label>
            <Input id="specialty" name="specialty" placeholder="Cardiology" />
             {state.errors?.specialty && <p className="text-sm text-destructive">{state.errors.specialty[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactInfo">Contact Info</Label>
            <Input id="contactInfo" name="contactInfo" placeholder="jane.smith@med.com" />
            {state.errors?.contactInfo && <p className="text-sm text-destructive">{state.errors.contactInfo[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="officeAddress">Office Address</Label>
            <Input id="officeAddress" name="officeAddress" placeholder="123 Health St, Medville" />
            {state.errors?.officeAddress && <p className="text-sm text-destructive">{state.errors.officeAddress[0]}</p>}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href="/doctors">Cancel</Link>
          </Button>
          <FormSubmitButton>Create Doctor</FormSubmitButton>
        </CardFooter>
      </Card>
    </form>
  );
}
