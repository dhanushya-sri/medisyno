'use client';

import { useFormState } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

import { createPatientAction } from '../actions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormSubmitButton } from '@/components/form-submit-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const initialState = {
  message: '',
  errors: {},
  status: '',
};

export function PatientForm() {
  const [state, formAction] = useFormState(createPatientAction, initialState);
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
          <CardTitle>New Patient Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="John Doe" />
            {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateOfBirth">Date of Birth</Label>
            <Input id="dateOfBirth" name="dateOfBirth" type="date" />
             {state.errors?.dateOfBirth && <p className="text-sm text-destructive">{state.errors.dateOfBirth[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="gender">Gender</Label>
            <Select name="gender">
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
            <Input id="contactInfo" name="contactInfo" placeholder="john.doe@example.com" />
            {state.errors?.contactInfo && <p className="text-sm text-destructive">{state.errors.contactInfo[0]}</p>}
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="medicalHistory">Medical History</Label>
            <Textarea id="medicalHistory" name="medicalHistory" placeholder="Any relevant medical history..." rows={5} />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href="/patients">Cancel</Link>
          </Button>
          <FormSubmitButton>Create Patient</FormSubmitButton>
        </CardFooter>
      </Card>
    </form>
  );
}
