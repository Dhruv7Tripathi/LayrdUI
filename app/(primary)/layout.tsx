import type { Metadata } from "next";
import Navbar from "@/components/landingpage/navbar";
import { Footer } from "@/components/landingpage/footer";
export const metadata: Metadata = {
  title: "LayrdUI - Beautiful Templates and Components",
  description: " Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS. Ship faster with our production-ready blocks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Navbar />
      <main className="min-h-screen bg-background">
        {children}
      </main>
      {/* <Footer /> */}
    </div>
  );
}
