import { DashboardHeader } from '@/components/dashboard-header';
import { DashboardStats } from '@/components/dashboard-stats';
import { getPatients, getDoctors } from '@/lib/firebase/firestore';
import { auth } from '@/lib/firebase/config';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  // This is a server component, but auth state is best read on the client.
  // We'll assume the layout's ProtectedRoute handles auth check.
  // For server-side data fetching that depends on user, we need the user ID.
  // Since we cannot easily get user in RSC without workarounds,
  // we are passing the data to a client component.
  // A better approach for RSC would be using JWTs or server-side auth libraries.
  
  // For this example, we'll fetch all data, which is insecure without rules.
  // In a real app, Firestore rules MUST protect this data.
  const patients = await getPatients(auth.currentUser?.uid || '');
  const doctors = await getDoctors(auth.currentUser?.uid || '');
  
  return (
    <div>
      <DashboardHeader
        title="Welcome to your Dashboard"
        subtitle="Here's a quick overview of your medical practice."
      />
      <DashboardStats patients={patients} doctors={doctors} />
    </div>
  );
}
