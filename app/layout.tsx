import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * The shared root for every page on joinourmarriage.com. Keep it bare: no fonts, no global
 * CSS, no theme. The landing page and each couple's invitation bring their own.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
