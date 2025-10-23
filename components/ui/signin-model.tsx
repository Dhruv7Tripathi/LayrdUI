"use client"
import { signIn } from "next-auth/react";
import React from "react"
import { CheckCircle2, X } from "lucide-react"
import { SiGoogle } from "react-icons/si"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  // DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useSession } from 'next-auth/react';
import UserAccountNav from "../(auth)/userAccountNav";


const features = [
  "- Many premium, composable components with built-in animations and responsive styles.",
  "- Lightweight, themeable Tailwind-first approach for easy customization.",
  "- Designed for developers: clean APIs, TypeScript support, and production-ready code patterns.",
  "- Lifetime access model with free updates: buy once and receive new components and fixes over time.",
  "- Good docs and examples for quick integration into existing React apps.",
]

export function LayrdUISignInModal() {
  const { data: session } = useSession();

  return (
    <Dialog>
      <DialogTrigger asChild>
        {session?.user ? (
          <UserAccountNav user={session.user} />
        ) : (
          <Button>Login</Button>
        )}
      </DialogTrigger>
      <DialogContent className="w-full max-w-md border bg-neutral-50 dark:bg-neutral-950 text-black dark:text-white shadow-2xl rounded-xl p-8">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center text-white">
            Sign in to LayrdUI
          </DialogTitle>
          {/* <DialogDescription className="text-gray-400 text-sm text-center mt-2">
            Please sign in to continue and unlock all premium LayrdUI templates.
          </DialogDescription> */}
        </DialogHeader>
        <div className="mt-8 space-y-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-200 text-sm">{feature}</span>
            </div>
          ))}
        </div>
        <Button
          type="button"
          className="mt-8 w-full bg-white text-gray-900 font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors"
          onClick={() => {
            signIn("google", { callbackUrl: "/" });
          }}
        >
          <SiGoogle />
          Log in with Google
        </Button>
        {/* ✅ Footer */}
        <p className="text-center text-gray-400 text-xs mt-6">
          By signing up, you agree to our{" "}
          <a href="#" className="text-gray-300 hover:text-white underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-gray-300 hover:text-white underline">
            Privacy Policy
          </a>
          .
        </p>
        <button
          className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
          aria-label="Close"
          onClick={() => {
            const closeBtn = document.querySelector('[data-state="open"] button')
              ; (closeBtn as HTMLElement)?.click?.()
          }}
        >
          {/* <X className="w-6 h-6" /> */}
        </button>
      </DialogContent>
    </Dialog>
  )
}
