import { NextResponse } from "next/server";
import { getAdminSession } from "../../../../lib/auth";
import { normalizeCloudifyUrl } from "../../../../lib/cloudify";

export async function POST(request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rawCloudifyUrl = (
    process.env.URL ||
    process.env.NEXT_PUBLIC_CLOUDIFY_URL ||
    ""
  ).replace(/\/+$/, "");
  const cloudifyUrl = rawCloudifyUrl.replace(
    /^https:\/\/([^/]*\.sslip\.io)/i,
    "http://$1"
  );
  const apiKey = process.env.API;

  if (!cloudifyUrl || !apiKey) {
    return NextResponse.json(
      { error: "Cloudify environment variables are not configured." },
      { status: 500 }
    );
  }

  try {
    const incoming = await request.formData();
    const file = incoming.get("file");
    if (!file) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "faizi-portfolio");

    const res = await fetch(`${cloudifyUrl}/api/v1/upload`, {
      method: "POST",
      headers: { "x-api-key": apiKey },
      body: fd,
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { error: `Cloudify upload failed: ${errText}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    const normalizedUrl = normalizeCloudifyUrl(data.asset?.url);
    return NextResponse.json({
      url: normalizedUrl,
      publicId: data.asset?.publicId,
      asset: data.asset ? { ...data.asset, url: normalizedUrl } : data.asset,
    });
  } catch (err) {
    console.error("Admin upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload to Cloudify." },
      { status: 500 }
    );
  }
}
