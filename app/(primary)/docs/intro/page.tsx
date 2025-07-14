"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IconBrandNextjs, IconBrandTailwind, IconBrandReact, IconBrandFramerMotion } from "@tabler/icons-react";
import { Spotlight } from "@/components/ui/spotlight";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <section className="text-center px-6 py-20 sm:py-28 lg:py-36">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome to <span className="text-primary">LayrdUI</span>
        </motion.h1>
        <motion.p
          className="mt-6 max-w-2xl mx-auto text-muted-foreground text-lg sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          LayrdUI offers a beautiful collection of ready-to-use, animated, responsive, and themeable UI blocks built with React, TailwindCSS, and Framer Motion.
        </motion.p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/products">Explore Components</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/docs">Documentation</Link>
          </Button>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="text-center py-12">
        <h2 className="text-xl font-semibold mb-6">Powered By</h2>
        <div className="flex flex-wrap justify-center gap-6 opacity-80">
          {[
            { icon: IconBrandNextjs, label: "Next.js" },
            { icon: IconBrandReact, label: "React" },
            { icon: IconBrandTailwind, label: "TailwindCSS" },
            { icon: IconBrandFramerMotion, label: "Framer Motion" },
          ].map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-center gap-2 text-sm sm:text-base"
            >
              <Icon size={24} />
              {label}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/5 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-10">Why LayrdUI?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Beautifully Designed",
                desc: "Components that look stunning out of the box and adapt to your brand.",
              },
              {
                title: "Developer Friendly",
                desc: "Built with TypeScript and TailwindCSS. Easily customizable and extendable.",
              },
              {
                title: "Framer Motion Powered",
                desc: "Smooth animations and transitions built-in with zero effort.",
              },
              {
                title: "Dark Mode Ready",
                desc: "All components support dark mode automatically.",
              },
              {
                title: "Production Ready",
                desc: "Built with performance and accessibility in mind.",
              },
              {
                title: "Copy & Paste Simplicity",
                desc: "No setup required — just drop into your Next.js project.",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="p-5 border rounded-xl hover:shadow-md transition">
                <h3 className="text-lg font-medium mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} LayrdUI. All rights reserved.
      </footer>
    </div>
  );
}
