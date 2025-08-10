import type { Metadata } from "next";
import Navbar from "@/components/landingpage/navbar";
import { Footer } from "@/components/landingpage/footer";
import PrimaryItems from "@/components/landingpage/primaryItems";
import { ScrollArea } from "@/components/ui/scroll-area";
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
    <section className="dark:bg-black bg-white">

      <Navbar />
      <main className="flex-1 overflow-y-auto px-2 pb-8 pt-4 lg:pr-6 xl:pr-10">
        {children}
      </main>
      <Footer />
    </section>
  );
}
