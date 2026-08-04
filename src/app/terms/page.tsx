import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage page="terms" />;
}
