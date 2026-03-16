import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import ReactIcon from '@/components/icons/React';
import Motion from '@/components/icons/Motion';
import Nextjs from '@/components/icons/Nextjs';
import ShadcnIcon from '@/components/icons/Shadcn';
import TailwindIcon from "@/components/icons/tailwind"
import { CodeBlock } from '@/components/code/CodeBlock';
import BloggifyFeatures from '@/components/features/bloggify';
const SimplePortfolio = () => {
  return (
    <div className='w-full py-8 bg-white dark:bg-black'>
      <div className='flex flex-col lg:flex-row items-center px-6'>
        <div className='flex flex-col mt-4'>
          <h1 className='text-4xl font-bold'>Bloggify Template</h1>
          <p className='dark:text-neutral-300 text-neutral-800 mt-6'>
            Bloggify is a modern, content-first blog template built with Next.js, TypeScript, and Tailwind CSS.
            <br />
            It provides a clean, SEO-friendly layout with responsive and accessible components, dark mode support,

          </p>
        </div>

      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center px-6 mt-12">
        {/* Left: Icons */}
        <div className="flex flex-wrap items-center gap-1">
          <Nextjs fontSize={30} />
          <ReactIcon fontSize={30} />
          <Motion fontSize={30} />
          <TailwindIcon />
          <ShadcnIcon fontSize={30} />
        </div>

        {/* Right: Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-0">
          <Link
            href="https://bloggify-template.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className='px-4 py-2 bg-neutral-100 dark:bg-neutral-900 text-neutral-50 hover:bg-neutral-100 hover:text-black dark:hover:bg-neutral-900 dark:hover:text-white rounded-lg text-center'
          >
            Live Preview
          </Link>

          <Button asChild variant="default">
            <Link
              download={'/templates/marketing-template.zip'}
              href="/templates/marketing-template.zip"
            >
              Download
            </Link>
          </Button>

        </div>
      </div>

      {/* Image Gallery */}
      <div className='mt-12 w-full px-6'>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/bloggify.png" alt="Screenshot 1" />
            <ImageCard src="/products/bloggify1.png" alt="Screenshot 2" />
          </div>
          <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/bloggify2.png" alt="Screenshot 3" />
            <ImageCard src="/products/bloggify3.png" alt="Screenshot 4" />
          </div>
          {/* <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/linear4.png" alt="Screenshot 3" />
            <ImageCard src="/products/linear5.png" alt="Screenshot 4" />
          </div> */}

        </div>
      </div>
      <div className='mt-4 ml-6 mr-6'>

        <CodeBlock
          fileName={"Clone Repository"}
          code={"git clone https://github.com/Dhruv7Tripathi/bloggify-template.git"}
        />
      </div>
      <div>
        <BloggifyFeatures />
      </div>
    </div>
  );
};

const ImageCard = ({ src, alt }: { src: string, alt: string }) => (
  <div className='flex-1 border rounded-lg overflow-hidden shadow-lg'>
    <Image
      src={src}
      alt={alt}
      height={400}
      width={600}
      className='w-full h-auto object-cover'
    />
  </div>
);

export default SimplePortfolio;
