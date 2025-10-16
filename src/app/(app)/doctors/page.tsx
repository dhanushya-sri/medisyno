import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { getDoctors } from "@/lib/firebase/firestore";
import { auth } from "@/lib/firebase/config";
import type { Doctor, User } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { DoctorTableActions } from "./doctor-table-actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldCheck } from "lucide-react";
import { headers } from "next/headers";

export const dynamic = 'force-dynamic';

const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "specialty", header: "Specialty" },
    { accessorKey: "contactInfo", header: "Contact" },
    { accessorKey: "officeAddress", header: "Address" },
];

export default async function DoctorsPage() {
    const userRole = (auth.currentUser as User | null)?.role;

    if (userRole !== 'admin') {
      return (
        <div>
            <DashboardHeader
                title="Doctors"
                subtitle="Manage doctor profiles in the system"
            />
            <Alert>
              <ShieldCheck className="h-4 w-4" />
              <AlertTitle>Access Denied</AlertTitle>
              <AlertDescription>
                You do not have permission to view this page. This feature is for administrators only.
              </AlertDescription>
            </Alert>
        </div>
      )
    }

    const doctors: Doctor[] = await getDoctors(auth.currentUser?.uid || "");
    
    const emptyState = (
      <div className="text-center">
        <h3 className="text-lg font-semibold">No doctors found</h3>
        <p className="text-sm text-muted-foreground">Get started by adding a new doctor.</p>
        <Button asChild className="mt-4">
          <Link href="/doctors/new"><PlusCircle className="mr-2 h-4 w-4" /> Add Doctor</Link>
        </Button>
      </div>
    );

    return (
        <div>
            <DashboardHeader
                title="Doctors"
                subtitle="Manage doctor profiles in the system"
            >
                <Button asChild>
                    <Link href="/doctors/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Doctor
                    </Link>
                </Button>
            </DashboardHeader>

            <DataTable 
              columns={columns} 
              data={doctors} 
              actionCell={(row) => <DoctorTableActions doctorId={row.id} />}
              emptyState={emptyState}
            />
        </div>
    );
}
