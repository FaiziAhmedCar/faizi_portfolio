import { handleAdminCollection } from "../../../../lib/adminCrud";

export async function GET(request) {
  return handleAdminCollection(request, "projects");
}
export async function POST(request) {
  return handleAdminCollection(request, "projects");
}
export async function PUT(request) {
  return handleAdminCollection(request, "projects");
}
export async function DELETE(request) {
  return handleAdminCollection(request, "projects");
}
