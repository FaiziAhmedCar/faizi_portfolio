import AdminDashboard from "../../components/AdminDashboard";
import { getAdminSession } from "../../lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const initialUser = session
    ? { email: session.email, role: session.role || "admin" }
    : null;

  return <AdminDashboard initialUser={initialUser} />;
}
