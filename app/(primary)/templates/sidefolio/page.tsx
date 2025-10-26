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
// import FeaturesSection from '@/components/features/sidefolio';

const techs = [
  { name: 'NextJS', logo: <IconBrandNextjs size={34} /> },
  { name: 'React', logo: <IconBrandReact size={34} /> },
  { name: 'Tailwind', logo: <IconBrandTailwind size={34} /> },
  { name: 'Typescript', logo: <IconBrandTypescript size={34} /> }
]
const Sidefolio = () => {
  return (
    <div className='bg-black text-white px-6 md:px-6 py-8 '>
      <div className='flex flex-row items-center justify-between'>
        <div className='flex flex-col  mt-4'>
          <h1 className='text-4xl font-bold'>Sidefolio</h1>
          <p className='text-neutral-400 mt-6'>
            Sidefolio is a sleek and modern portfolio template designed for developers and creatives.
            <br />
            Built with Next.js, TypeScript, and Tailwind CSS, it offers a fast, responsive, and easily customizable platform to showcase your work.
            <br />
            Highlight your projects, skills, and experience with a clean layout and interactive UI components.
          </p>
        </div>
        <div>
          <Link href={"https://sidefolio-temp.vercel.app/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
          </Link>
          <Button asChild variant="default" className="mt-4 ml-2">
            <Link href={"/Syntax.zip"}>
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
      <div className="mt-12 space-y-8">
        {/* Grid of 2x2 images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/sidefolio.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/sidefolio1.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/sidefolio2.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/sidefolio3.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
      <div className='mt-20'>
        {/* <FeaturesSection /> */}
      </div>
    </div>
  )
}

export default Sidefolio
