import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  IconBrandNextjs,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandTypescript
} from "@tabler/icons-react";
// import { Tags, TagItem } from "@/components/ui/tags";
import ReactIcon from '@/components/icons/React';
import Motion from '@/components/icons/Motion';
import Nextjs from '@/components/icons/Nextjs';
import ShadcnIcon from '@/components/icons/Shadcn';
import TailwindIcon from "@/components/icons/tailwind"

// const techs = [
//   { name: 'NextJS', logo: <IconBrandNextjs size={34} /> },
//   { name: 'React', logo: <IconBrandReact size={34} /> },
//   { name: 'Tailwind', logo: <IconBrandTailwind size={34} /> },
//   { name: 'Typescript', logo: <IconBrandTypescript size={34} /> }
// ];

const SimplePortfolio = () => {
  return (
    <div className='w-full py-8 bg-white dark:bg-black'>
      <div className='flex flex-col lg:flex-row items-center px-6'>
        <div className='flex flex-col mt-4'>
          <h1 className='text-4xl font-bold'>Phoenix Portfolio</h1>
          <p className='text-neutral-400 max-w-xl mt-6'>
            Phoenix Portfolio is a simple, modern portfolio template built with Tailwind CSS and TypeScript on Next.js. Perfect for showcasing your work with clean design and smooth microinteractions.
          </p>
        </div>

      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center px-6 mt-12">
        {/* Left: Icons */}
        <div className="flex flex-wrap items-center gap-4">
          <Nextjs fontSize={30} />
          <ReactIcon fontSize={30} />
          <Motion fontSize={30} />
          <TailwindIcon />
          <ShadcnIcon fontSize={30} />
        </div>

        {/* Right: Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-0">
          <Link
            href="https://portfolio-temp-seven-alpha.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className='px-4 py-2 bg-black text-neutral-50 hover:bg-neutral-50 hover:text-black dark:hover:bg-neutral-950 dark:hover:text-white rounded-lg text-center'
          >
            Live Preview
          </Link>

          <Button asChild variant="default">
            <Link
              href="https://drive.google.com/uc?export=download&id=16LBDOV9aLwNNEXHTy_ALzAQ6LI2cRvDt"
              download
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
            <ImageCard src="/products/pheonix.png" alt="Screenshot 1" />
            <ImageCard src="/products/pheonix1.png" alt="Screenshot 2" />
          </div>
          <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/pheonix2.png" alt="Screenshot 3" />
            <ImageCard src="/products/pheonix3.png" alt="Screenshot 4" />
          </div>
        </div>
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
