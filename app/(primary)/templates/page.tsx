"use client";
import React from "react";
import Templates from "@/components/landingpage/templates";

export default function TemplatesPage() {
  return (
    <div className=" py-16">
      {/* Hero Section */}
      <div className="mb-32 pb-8 flex mt-14   flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-4xl sm:text-6xl\ bg-gradient-stop mx-auto max-w-6xl text-balance bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900/30 dark:from-neutral-100 dark:via-neutral-100 via-50% dark:to-neutral-100/30 bg-clip-text py-2 font-medium leading-[1.1] tracking-tighter text-transparent md:text-6xl lg:text-7xl">LayrdUI Templates</h1>
        <p className="max-w-3xl text-neutral-400 text-base sm:text-lg">
          LayrdUI is a modern React component library focused on simplicity and flexibility.
          Build beautiful, responsive interfaces quickly with customizable, accessible components.
          Perfect for developers who want to accelerate their workflow without sacrificing quality.
        </p>
      </div>

      {/* Templates Section */}
      <Templates />
    </div>
  );
}
