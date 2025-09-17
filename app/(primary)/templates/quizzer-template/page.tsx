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

const Quizzer = () => {
  return (
    <div className='px-6 md:px-16 py-8 text-white bg-black'>

      {/* Header Section */}
      <div className='flex flex-row items-center justify-between gap-8'>
        <div className='flex flex-col  mt-4'>
          <h1 className='text-4xl font-bold'>Quizzer Template</h1>
          <p className='text-neutral-400 mt-6'>
            Quizzer Template is a modern quiz creation website built with Next.js, TypeScript, and Tailwind CSS.
            <br />
            Effortlessly design, manage, and share interactive quizzes for education, training, or fun.
            <br />
            {/* Features include user authentication, responsive layouts, question management, and customizable UI components to accelerate your quiz platform development. */}
          </p>
        </div>
        <div className='mr-16'>
          <Link href={"https://quizzer-template.vercel.app/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <button className='px-4 py-2 bg-neutral-800 text-white rounded-lg'>Live Preview</button>
          </Link>
          <Button asChild variant="default" className="mt-4 ml-2">
            <Link href={"/quizzer-template.zip"}>
              Download</Link>
          </Button>
        </div>
      </div>

      {/* Tech Tags */}
      <div className="flex flex-wrap mt-6 items-center gap-2 opacity-60">
        <Tags overlap={true}>
          {techs.map((tech, index) => (
            <TagItem key={index} item={tech} />
          ))}
        </Tags>
      </div>

      {/* Screenshots */}
      <div className="mt-12 space-y-8">

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/quizzer.png"
              alt="Quizzer Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/quizzer1.png"
              alt="Quizzer Template Screenshot"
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
              src="/products/quizzer2.png"
              alt="Quizzer Template Screenshot"
              height={400}
              width={600}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="border rounded-2xl overflow-hidden">
            <Image
              src="/products/quizzer.png"
              alt="Quizzer Template Screenshot"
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

export default Quizzer
