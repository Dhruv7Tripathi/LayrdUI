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
const SimplePortfolio = () => {
  return (
    <div className='px-6 md:px-16 py-8 bg-black'>
      <div className='flex flex-row items-center justify-between'>
        <div className='flex flex-col ml-6 mt-4'>
          <h1 className='text-4xl font-bold'>Pheonix Portfolio</h1>
          <p className='text-neutral-400 mt-6'>
            A modern SaaS template built with Next.js, TypeScript, and Tailwind CSS.
            <br />
            Easily customizable and production-ready, this template helps you launch your SaaS product faster.
            <br />
            Includes authentication, responsive design, and essential UI components out of the box.
          </p>
        </div>

        <div className='mr-16'>
          <Link
            href="https://portfolio-temp-seven-alpha.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>
              Live Preview
            </button>
          </Link>

          <Button asChild variant="default" className="mt-4 ml-2">
            <Link
              href="https://drive.google.com/uc?export=download&id=16LBDOV9aLwNNEXHTy_ALzAQ6LI2cRvDt"
              download
            >
              Download
            </Link>
          </Button>
        </div>


      </div>
      <div className="flex flex-wrap mt-6 ml-6 items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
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
        <div className="flex flex-row gap-4">
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/pheonix.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/pheonix1.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
        </div>
        <div className='flex flex-row gap-4'>

          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/pheonix2.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/pheonix.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
        </div>

      </div>
    </div>
  )
}

export default SimplePortfolio
