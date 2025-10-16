import { DashboardHeader } from "@/components/dashboard-header";
import { DoctorForm } from "./doctor-form";
import { auth } from "@/lib/firebase/config";
import type { User } from "@/lib/types";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { ShieldCheck } from "lucide-react";

export default function NewDoctorPage() {
    const userRole = (auth.currentUser as User | null)?.role;

    if (userRole !== 'admin') {
      return (
        <div>
            <DashboardHeader
                title="Add New Doctor"
            />
            <Alert>
              <ShieldCheck className="h-4 w-4" />
              <AlertTitle>Access Denied</AlertTitle>
              <AlertDescription>
                You do not have permission to perform this action.
              </AlertDescription>
            </Alert>
        </div>
      )
    }

    return (
        <div>
            <DashboardHeader
                title="Add New Doctor"
                subtitle="Fill in the details below to create a new doctor profile."
            />
            <DoctorForm />
        </div>
    );
}
