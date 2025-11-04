"use client";
import React from "react";
import Templates from "@/components/landingpage/templates";

export default function TemplatesPage() {
  return (
    <div className="relative min-h-screen py-16 overflow-x-hidden">
      <div
        className="
    absolute inset-0
    h-[550px] w-[100%]
    pointer-events-none
    z-0
    opacity-80
    [background-size:55px_55px]
    [background-position:0_0,0_0]
    [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]
    [-webkit-mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]

    bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]
    dark:bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)]
  "
        aria-hidden="true"
      />
      {/* <div
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)",
          maskImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)",
        }}
        className="absolute -z-10 inset-0 opacity-80 h-[600px] w-full 
    bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] 
    dark:bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)]
    bg-[size:6rem_5rem]"
      /> */}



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
      <div className="relative sm:px-0 px-2 z-10">
        <Templates />
      </div>
    </div>
  );
}
