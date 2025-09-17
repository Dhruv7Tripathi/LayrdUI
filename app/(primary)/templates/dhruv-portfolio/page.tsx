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
import { Tags, TagItem } from "@/components/ui/tags";
import FeaturesSection from '@/components/features/dhruv-portfolio';
// import Cta from '@/components/layout/cta';
const techs = [
  { name: 'NextJS', logo: <IconBrandNextjs size={34} /> },
  { name: 'React', logo: <IconBrandReact size={34} /> },
  { name: 'Tailwind', logo: <IconBrandTailwind size={34} /> },
  { name: 'Typescript', logo: <IconBrandTypescript size={34} /> }
]
const AIAgent = () => {
  return (
    <div className='px-6 md:px-16 py-8 bg-black'>
      <div className='flex flex-row items-center justify-between gap-8'>
        <div className='flex flex-col  mt-4'>
          <h1 className='text-4xl font-bold'>Dhruv Portfolio</h1>
          <p className='text-neutral-400 mt-6'>
            Dhruv Portfolio is a sleek and modern portfolio template designed for developers and creatives.
            <br />
            Built with Next.js, TypeScript, and Tailwind CSS, it offers a fast, responsive, and easily customizable foundation.
            <br />
            Showcase your projects, skills, and achievements with a clean UI, and deploy your personal site effortlessly.
          </p>
        </div>
        <div className='mr-16'>
          <Link href={"https://dhruvtripathi.in"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
          </Link>
          <Button asChild variant="default" className="mt-4 ml-2">
            <Link href={"/dhruv-portfolio.zip"}>
              Download</Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap mt-6  items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
        <Tags overlap={true}>
          {techs.map((tech, index) => (
            <TagItem
              key={index}
              item={tech}
            />
          ))}
        </Tags>
      </div>
      <div className='mt-12'>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/dhruv.png" alt="Bloggify Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/dhruv1.png" alt="Bloggify Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/dhruv2.png" alt="Bloggify Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/dhruv3.png" alt="Blogify Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
        </div>

      </div>
      <FeaturesSection />
    </div>
  )
}

export default AIAgent
