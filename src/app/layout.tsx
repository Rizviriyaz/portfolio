import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rizvi Riyaz | AI Engineer & Full Stack Developer",
  description:
    "VS Code-inspired engineering portfolio of Rizvi Riyaz — AI & Automation Engineer building agentic LLM assistants, multi-tenant fleet intelligence platforms, and full-stack production systems.",
  keywords: [
    "Rizvi Riyaz",
    "AI Engineer",
    "Full Stack Developer",
    "Generative AI",
    "Agentic AI",
    "Python",
    "FastAPI",
    "React",
    "Next.js",
    "PostgreSQL",
    "AWS",
    "Docker",
  ],
  authors: [{ name: "Rizvi Riyaz" }],
  openGraph: {
    title: "Rizvi Riyaz — AI Engineer & Full Stack Developer",
    description:
      "Production AI assistants, multi-tenant fleet intelligence platforms, and full-stack engineering case studies.",
    type: "website",
    locale: "en_US",
    siteName: "Rizvi Riyaz Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rizvi Riyaz — AI Engineer & Full Stack Developer",
    description:
      "Explore ATS-AI, multi-tenant fleet intelligence systems, deep learning projects, and production engineering work.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full overflow-hidden selection:bg-[#d6c3a5]/45">
        {children}
      </body>
    </html>
  );
}
