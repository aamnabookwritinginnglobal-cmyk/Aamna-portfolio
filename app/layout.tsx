import "@fontsource-variable/manrope/index.css";
import "../styles/site.css";
import "../styles/reference-layout.css";
import "../styles/master-update.css";
import "../styles/final-layout.css";
import "../styles/neural-design.css";
import type { Metadata } from "next";
import Shell from "../components/ui/Shell";
import { profile } from "../data/profile";
const title = "Aamna Fatima | Full Stack Developer & Digital Marketer";
const description =
  "Portfolio of Aamna Fatima, Full Stack Developer and Digital Marketer at Prislogics.";
export const metadata: Metadata = {
  title: { default: title, template: "%s | Aamna Fatima" },
  description,
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : undefined,
  openGraph: {
    title,
    description,
    type: "website",
    images: process.env.SITE_URL ? ["/images/male-robot.webp"] : [],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("aamna-brand-intro-v1"))document.documentElement.dataset.brandOpening="true"}catch{}',
          }}
        />
        <Shell>{children}</Shell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              jobTitle: ["Full Stack Developer", "Digital Marketer"],
              worksFor: { "@type": "Organization", name: profile.company },
            }),
          }}
        />
      </body>
    </html>
  );
}
