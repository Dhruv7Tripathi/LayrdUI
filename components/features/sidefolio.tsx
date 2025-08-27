"use client";
import React from "react";

// Sidefolio: A modern portfolio template for developers and designers
// Description: Sidefolio is a sleek, minimal, and highly customizable portfolio template built with Next.js, Tailwind CSS, and Framer Motion. It offers a seamless user experience, responsive design, and easy deployment, making it perfect for showcasing your work and skills online.

const features = [
  {
    title: "Built with Next.js Tailwind CSS and framer motion",
    description:
      "A well structured template that is super easy to customize and play with.",
  },
  {
    title: "Modern, Minimal and Clean Design",
    description:
      "A modern, minimal and clean design that is tastefully filled with microinteractions to keep your users engaged.",
  },
  {
    title: "SEO Optimized",
    description:
      "Optimized for search engines, with a focus on SEO best practices.",
  },
  {
    title: "Mobile responsive",
    description:
      "Ensures optimal viewing experience across all devices and screen sizes.",
  },
  {
    title: "Typescript",
    description:
      "Built with Typescript, ensuring type safety and autocomplete for your code.",
  },
  {
    title: "Easy to deploy and customize",
    description:
      "Easily deploy your website to Vercel, Netlify, or any other platform.",
  },
  {
    title: "Help and support",
    description:
      "We have a support chat where you can ask questions and get help from our community or our team directly.",
  },
  {
    title: "Future updates",
    description:
      "We regularly update the templates with new features and improvements.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto ">
        <h2 className="text-3xl font-bold mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {features.map((feature, idx) => (
            <div key={idx}>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="text-gray-400 mt-2">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
