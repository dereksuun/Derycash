import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getApiUrl, getApiUserHeaders } from "@/lib/api";

export async function GET(request: Request) {
  const session = await auth();

  if (!session?.user?.appToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const requestUrl = new URL(request.url);
  const response = await fetch(`${getApiUrl()}/api/reports/financial.pdf?${requestUrl.searchParams.toString()}`, {
    headers: getApiUserHeaders(session.user),
    cache: "no-store"
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        error: "report_export_failed",
        message: "Nao foi possivel exportar o relatorio."
      },
      { status: response.status }
    );
  }

  const body = await response.arrayBuffer();

  return new Response(body, {
    headers: {
      "content-type": response.headers.get("content-type") ?? "application/pdf",
      "content-disposition": response.headers.get("content-disposition") ?? 'attachment; filename="derycash-relatorio.pdf"'
    }
  });
}
