import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Button } from "@/components/ui/button";
import { getPatients } from "@/lib/firebase/firestore";
import { auth } from "@/lib/firebase/config";
import type { Patient } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { PatientTableActions } from "./patient-table-actions";

export const dynamic = 'force-dynamic';

const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "dateOfBirth", header: "Date of Birth" },
    { accessorKey: "gender", header: "Gender" },
    { accessorKey: "contactInfo", header: "Contact" },
];

export default async function PatientsPage() {
    const patients: Patient[] = await getPatients(auth.currentUser?.uid || "");

    const emptyState = (
      <div className="text-center">
        <h3 className="text-lg font-semibold">No patients found</h3>
        <p className="text-sm text-muted-foreground">Get started by adding a new patient.</p>
        <Button asChild className="mt-4">
          <Link href="/patients/new"><PlusCircle className="mr-2 h-4 w-4" /> Add Patient</Link>
        </Button>
      </div>
    );

    return (
        <div>
            <DashboardHeader
                title="Patients"
                subtitle="Manage your patient records"
            >
                <Button asChild>
                    <Link href="/patients/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Patient
                    </Link>
                </Button>
            </DashboardHeader>

            <DataTable 
              columns={columns} 
              data={patients} 
              actionCell={(row) => <PatientTableActions patientId={row.id} />}
              emptyState={emptyState}
            />
        </div>
    );
}
