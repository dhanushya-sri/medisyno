import { DashboardHeader } from "@/components/dashboard-header";
import { PatientForm } from "./patient-form";

export default function NewPatientPage() {
    return (
        <div>
            <DashboardHeader
                title="Add New Patient"
                subtitle="Fill in the details below to create a new patient record."
            />
            <PatientForm />
        </div>
    );
}
