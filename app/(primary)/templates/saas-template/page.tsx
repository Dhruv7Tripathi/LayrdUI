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
    <div className='px-6 md:px-16 py-8 bg-black text-white'>
      <div className='flex flex-row items-center justify-between'>
        <div className='flex flex-col  mt-4'>
          <h1 className='text-4xl font-bold'>Syntax Template</h1>
          <p className='text-neutral-400 mt-6'>
            Syntax Template is a robust SaaS starter kit designed to accelerate your product launch.
            <br />
            Built with Next.js, TypeScript, and Tailwind CSS, it offers a clean architecture, authentication, and responsive layouts.
            <br />
            Easily customizable, Syntax Template provides essential UI components and best practices for building scalable SaaS applications.
          </p>
        </div>
        <div className='mr-16'>
          <Link href={"https://layrd-ui-syntax.vercel.app/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
          </Link>
          <Button asChild variant="default" className="mt-4 ml-2">
            <Link
              href="https://drive.google.com/uc?export=download&id=1cxnlcDcmUivwhYebUzQBxM6ejgxL6Pck"
              target="_blank"
              rel="noreferrer"
            >
              Download
            </Link>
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
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/Syntax.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/Syntax1.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/Syntax2.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/Syntax.png"
              alt="SaaS Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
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
