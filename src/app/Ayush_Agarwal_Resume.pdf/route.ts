import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "Ayush_Agarwal_Resume.pdf");
    const data = await fs.readFile(filePath);
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Ayush_Agarwal_Resume.pdf"',
      },
    });
  } catch {
    return NextResponse.json({ error: "Resume PDF not found" }, { status: 404 });
  }
}
