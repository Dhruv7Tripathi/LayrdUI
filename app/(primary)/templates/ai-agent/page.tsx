import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  IconBrandNextjs,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandTypescript
} from '@tabler/icons-react'
import { Tags, TagItem } from '@/components/ui/tags'
import FeaturesSection from '@/components/features/ai-agent'

const techs = [
  { name: 'NextJS', logo: <IconBrandNextjs size={34} /> },
  { name: 'React', logo: <IconBrandReact size={34} /> },
  { name: 'Tailwind', logo: <IconBrandTailwind size={34} /> },
  { name: 'Typescript', logo: <IconBrandTypescript size={34} /> }
]

const AIAgent = () => {
  return (
    <div className="bg-black text-white px-6 md:px-16 py-8">

      {/* Tech tags at the top */}
      <div className="flex flex-col mb-8 md:flex-row items-start md:items-center justify-between gap-8">
        <div className='flex-1 flex-col mt-4'>
          <h1 className='text-4xl font-bold'>AI Agent</h1>
          <p className='text-neutral-400 mt-6'>
            A modern AI agent template built with Next.js, TypeScript, and Tailwind CSS.
            <br />
            Easily customizable and production-ready, this template helps you launch your AI product faster.
            <br />
            Includes authentication, responsive design, and essential UI components out of the box.
          </p>
        </div>
        <div>
          <div className='mr-16'>
            <Link href={"https://ai-agentlayrdui.vercel.app/"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
            </Link>
            <Button asChild variant="default" className="mt-4 ml-2">
              <Link href={"/Syntax.zip"}>Download</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="mb-8 opacity-60 flex justify-start">
        <Tags overlap={true}>
          {techs.map((tech, index) => (
            <TagItem key={index} item={tech} />
          ))}
        </Tags>
      </div>

      {/* Header section */}

      {/* Screenshots */}
      <div className="mt-12 space-y-8">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/aiagent.png"
              alt="AI Agent UI Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/aiagent1.png"
              alt="AI Agent UI Screenshot"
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
              src="/products/aiagent2.png"
              alt="AI Agent Dashboard Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/aiagent.png"
              alt="AI Agent UI Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Features section */}
      <div className="mt-16">
        <FeaturesSection />
      </div>
    </div>
  )
}

export default AIAgent
