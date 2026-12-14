import type { Metadata } from "next"
import { DashboardShell } from "@/components/dashboard/DashboardShell"

export const metadata: Metadata = {
  title: "LumaForge – Storefront Theme Studio",
  description:
    "Customize your ecommerce storefront with a live preview. Design your store. Customize your experience.",
}

export default function Page() {
  return <DashboardShell />
}
