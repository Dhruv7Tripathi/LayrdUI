import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
export default function HeroSection() {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }
  return (
    <div>
      <div className="min-h-screen bg-white dark:bg-black">
        <div className="">
          <div className="container justify-center text-center mx-auto px-4 py-8 mt-24">
            <h1 className="text-7xl ml-12 max-w-8xl font-bold text-center">
              Empowering Businesses <br /> with Intelligent AI Agents
            </h1>
            <p className="text-neutral-200 text-center max-w-[800px] mt-4 mx-auto">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit . Porro eveniet dolore earum nesciunt fuga,
              repudiandae, inventore nisi labore, aperiam error itaque. Culpa vero dolores non. Iste similique ex
              blanditiis aperiam!
            </p>
          </div>
          <div className="flex mt-4 space-x-2 justify-center mb-12">
            <button>
              <Link href="/#" className="ml-4 bg-blue-600 font-semibold text-lg text-white px-4 py-2 rounded-4xl">
                Get Started
              </Link>
            </button>
            <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
              <Button
                size="lg"
                className="text-base w-full sm:w-auto bg-white dark:bg-black text-neutral-900 dark:text-neutral-100 group"
              >
                Learn More
                <motion.span whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <ChevronRight className="size-5 hover:size-6 text-blue-500 transition-transform group-hover:translate-x-1" />
                </motion.span>
              </Button>
            </motion.div>
          </div>
          <motion.div
            className="bottom-4 w-full z-20 text-center text-sm text-gray-800 dark:text-gray-200"
            variants={itemVariants}
          >
            <p className="flex justify-center gap-4">
              <span className="text-blue-400">✓</span> No credit card
              <span className="text-blue-400">✓</span> 14-day trial
              <span className="text-blue-400">✓</span> Cancel anytime
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative py-8 mx-auto max-w-7xl"
          >
            <div className="relative z-10 py-8 rounded-2xl w-[1250px] h-[800px] bg-neutral-900/60  backdrop-blur-md mx-auto mt-8 overflow-hidden">
              <Image src="/others/dashboard.png" alt="AI-powered SaaS Dashboard" fill className="rounded-3xl " priority />
              <div className="absolute bottom-0 left-0 h-[480px] w-full bg-gradient-to-t dark:from-black from-white via-transparent to-transparent z-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}