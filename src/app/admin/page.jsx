import AdminDashboard from "../../components/AdminDashboard";
import { getAdminSession } from "../../lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  const initialUser = session
    ? { email: session.email, role: session.role || "admin" }
    : null;

  return <AdminDashboard initialUser={initialUser} />;
}
