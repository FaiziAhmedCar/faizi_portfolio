import { handleAdminCollection } from "../../../../lib/adminCrud";

export async function GET(request) {
  return handleAdminCollection(request, "experiences");
}
export async function POST(request) {
  return handleAdminCollection(request, "experiences");
}
export async function PUT(request) {
  return handleAdminCollection(request, "experiences");
}
export async function DELETE(request) {
  return handleAdminCollection(request, "experiences");
}
