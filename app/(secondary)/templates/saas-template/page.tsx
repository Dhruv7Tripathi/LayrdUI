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
import FeaturesSection from '@/components/features/saas-feature';

const techs = [
  { name: 'NextJS', logo: <IconBrandNextjs size={34} /> },
  { name: 'React', logo: <IconBrandReact size={34} /> },
  { name: 'Tailwind', logo: <IconBrandTailwind size={34} /> },
  { name: 'Typescript', logo: <IconBrandTypescript size={34} /> }
]
const SaaSTemplate = () => {
  return (
    <div className=' bg-black mr-24'>
      <div className='flex flex-row items-center justify-between'>
        <div className='flex flex-col ml-6 mt-4'>
          <h1 className='text-4xl font-bold'>SaaS Template</h1>
          <p className='text-neutral-400 mt-6'>
            A modern SaaS template built with Next.js, TypeScript, and Tailwind CSS.
            <br />
            Easily customizable and production-ready, this template helps you launch your SaaS product faster.
            <br />
            Includes authentication, responsive design, and essential UI components out of the box.
          </p>
        </div>
        <div>
          <Link href={"https://layrd-ui-syntax.vercel.app/"}>
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
          </Link>
          <Button asChild variant="default" className="mt-4 ml-2">
            <Link href={"/Syntax.zip"}>
              Download</Link>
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
            <Image src="/products/Syntax.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/Syntax1.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
        </div>
        <div className='flex flex-row gap-4'>

          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/Syntax2.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
          <div className='flex flex-col border mt-3 mb-6 rounded-2xl'>
            <Image src="/products/Syntax.png" alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className='w-full max-w-3xl rounded-lg shadow-lg' />
          </div>
        </div>

      </div>
      <div>
        <FeaturesSection />
      </div>
    </div>
  )
}

export default SaaSTemplate
