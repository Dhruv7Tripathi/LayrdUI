"use client";
import React from "react";
import Templates from "@/components/landingpage/templates";

export default function TemplatesPage() {
  return (
    <div className="relative min-h-screen py-16">
      <div
        className="
    absolute inset-0
    h-full w-full
    pointer-events-none
    z-0
    opacity-30
    [background-size:35px_35px]
    [background-position:0_0,0_0]
    [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]
    [-webkit-mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]

    bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]
    dark:bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)]
  "
        aria-hidden="true"
      />

      {/* <div className="absolute inset-0 -z-10">
        <div className="h-full w-full bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:35px_35px] opacity-30 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      </div> */}

      <div className="mb-32 pb-8 mt-14 flex flex-col items-center justify-center gap-6 text-center relative z-10">
        <h1 className="text-4xl sm:text-6xl md:text-6xl lg:text-7xl mx-auto max-w-6xl text-balance bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900/30 dark:from-neutral-100 dark:via-neutral-100 dark:to-neutral-100/30 bg-clip-text py-2 font-medium leading-[1.1] tracking-tighter text-transparent px-2">
          LayrdUI Templates
        </h1>
        <p className="max-w-3xl text-neutral-400 text-base sm:text-lg">
          LayrdUI is a modern React component library focused on simplicity and flexibility.
          Build beautiful, responsive interfaces quickly with customizable, accessible components.
          Perfect for developers who want to accelerate their workflow without sacrificing quality.
        </p>
      </div>

      {/* Templates Component */}
      <div className="relative z-10">
        <Templates />
      </div>
    </div>
  );
}
