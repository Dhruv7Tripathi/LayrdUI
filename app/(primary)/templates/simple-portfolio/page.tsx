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


const techs = [
  { name: 'NextJS', logo: <IconBrandNextjs size={34} /> },
  { name: 'React', logo: <IconBrandReact size={34} /> },
  { name: 'Tailwind', logo: <IconBrandTailwind size={34} /> },
  { name: 'Typescript', logo: <IconBrandTypescript size={34} /> }
]
const minimalPortfolio = () => {
  return (
    <div className='bg-black text-white px-6 md:px-16 py-8 '>
      <div className='flex flex-row items-center justify-between'>
        <div className='flex flex-col  mt-4'>
          <h1 className='text-4xl font-bold'>Simple Portfolio</h1>
          <p className='text-neutral-400 mt-6'>
            This portfolio showcases a clean, modern design focused on simplicity and usability.
            <br />
            Built with Next.js, TypeScript, and Tailwind CSS, it highlights your projects and skills with responsive layouts and smooth UI components.
            <br />
            Perfect for developers looking to present their work professionally and make a strong impression online.
          </p>
        </div>
        <div>
          <Link href={"https://animatedportfolio-nu.vercel.app/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
          </Link>
          <Button asChild variant="default" className="mt-4 ml-2">
            <Link href={"/zip-files/Animated-portfolio.zip"} target="_blank" rel="noreferrer" download>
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
              src="/products/animatedportfolio.png"
              alt="Animated Portfolio Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/animatedportfolio1.png"
              alt="Animated Portfolio Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/animatedportfolio2.png"
              alt="Animated Portfolio Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/animatedportfolio.png"
              alt="Animated Portfolio Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

    </div>
  )
}

export default minimalPortfolio
