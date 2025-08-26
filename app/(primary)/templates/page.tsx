"use client";
import React from "react";
import Templates from "@/components/landingpage/templates";

export default function TemplatesPage() {
  return (
    <div className=" py-12">
      {/* Hero Section */}
      <div className="mb-12 flex min-h-[380px]  flex-col items-center justify-center gap-6 text-center border-b border-neutral-800">
        <h1 className="text-4xl sm:text-6xl font-bold">LayrdUI Templates</h1>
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
