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
      <div className="mx-auto max-w-[95.8rem] items-start gap-3 border-x px-2 md:px-6 lg:flex lg:px-8">
        <aside className="top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 border-r pb-3 lg:sticky lg:block lg:w-[240px] lg:overflow-hidden">
          <ScrollArea className="h-full w-full pb-2 pt-8">
            <PrimaryItems />
          </ScrollArea>
        </aside>
        <main className="flex-1 overflow-y-auto px-2 pb-8 pt-4 lg:pr-6 xl:pr-10">
          {children}
        </main>
      </div>
      <Footer />
    </section>
  );
}
