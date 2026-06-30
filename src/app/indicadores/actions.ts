"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getApiUserId, updateMarketIndicators } from "@/lib/api";

export async function refreshMarketIndicators() {
  const session = await auth();

  if (!session?.user || !getApiUserId(session.user)) {
    redirect("/login");
  }

  await updateMarketIndicators(session.user);
  revalidatePath("/indicadores");
}
