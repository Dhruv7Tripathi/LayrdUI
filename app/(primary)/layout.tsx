import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import Cta from "@/components/layout/cta";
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
      <main className="flex-1 overflow-y-auto ml-3 md:ml-8 lg:ml-12 px-2 pb-8 pt-4 lg:pr-6 xl:pr-10">
        {children}
      </main>
      <div className="min-h-screen justify-center items-center flex px-10 sm:px-10 lg:px-20">
        <Cta />
      </div>


      <Footer />
    </section>
  );
}
