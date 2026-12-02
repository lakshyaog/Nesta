import type { Metadata } from "next";
import { SITE_DESCRIPTION } from "@/lib/seo";

export { default } from "./residence/page";

export const metadata: Metadata = {
  title: { absolute: "Nestaliving - Furnished PG in Greater Noida | Experience Home" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};
