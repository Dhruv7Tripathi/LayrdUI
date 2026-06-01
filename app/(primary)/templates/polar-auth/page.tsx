"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useSession } from "next-auth/react";
import ReactIcon from "@/components/icons/React";
import Motion from "@/components/icons/Motion";
import Nextjs from "@/components/icons/Nextjs";
import ShadcnIcon from "@/components/icons/Shadcn";
import TailwindIcon from "@/components/icons/tailwind";
import axios from "axios";
import { useRouter } from "next/navigation";
import PolarAuthFeatures from "@/components/features/polar-auth";
const PolarAuth = () => {
  const { data: session, status } = useSession();
  const [hasPaid, setHasPaid] = useState(false);
  const router = useRouter();

  // ✅ Check payment status once authenticated
  useEffect(() => {
    if (status !== "authenticated") return;

    const checkPayment = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/verify-payment`
        );
        setHasPaid(data?.isPremium || false);
        // if (data?.hasPaid || data?.userType === "premium") {
        //   setHasPaid(true);
        // } else {
        //   setHasPaid(false);
        // }
      } catch (err) {
        console.error("Payment check failed:", err);
      }
    };

    checkPayment();
  }, [status]);

  if (status === "loading") {
    return <p className="text-center mt-20">Loading...</p>;
  }

  // ✅ Buy button handler
  const handleBuy = async () => {
    if (!session) {
      // 👇 Redirect unauthenticated users to /signin
      router.push("/signin");
      return;
    }

    try {
      const { data } = await axios.post("/api/checkout");
      if (data?.url) window.location.href = data.url;
    } catch (err) {
      console.error("Checkout failed:", err);
    }
  };

  return (
    <div className="w-full py-8 bg-white dark:bg-black">
      <div className="flex flex-col lg:flex-row items-center px-6">
        <div className="flex flex-col mt-4">
          <h1 className="text-4xl font-bold">Polar Auth</h1>
          <p className="text-neutral-400 max-w-xl mt-6">
            PolarAuth is a modern boilerplate packed with seamless authentication and integrated Polar payment gateway, so you can focus on your product, not boilerplate setup.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center px-6 mt-12">
        {/* Left: Icons */}
        <div className="flex flex-wrap items-center gap-1">
          <Nextjs fontSize={30} />
          <ReactIcon fontSize={30} />
          <Motion fontSize={30} />
          <TailwindIcon />
          <ShadcnIcon fontSize={30} />
        </div>

        {/* Right: Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-0">
          <Link
            href="https://polar-auth.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 text-neutral-50 hover:bg-neutral-100 hover:text-black dark:hover:bg-neutral-900 dark:hover:text-white rounded-lg text-center"
          >
            Live Preview
          </Link>

          {hasPaid ? (
            <Button
              onClick={() =>
                window.open(
                  // "https://drive.google.com/uc?export=download&id=1dXKGCge3pphkl1LHGG8jxnJDF6Coi_lK",
                  "/templates/saas-starter.zip",
                  // "_blank"
                )
              }
              className="border"
            >
              Download
            </Button>
          ) : (
            <Button onClick={handleBuy} className="border">
              Get ALL Access
            </Button>
          )}
        </div>
      </div>

      {/* Image Gallery */}
      <div className="mt-12 w-full px-6">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/polar-auth.png" alt="Screenshot 1" />
            <ImageCard src="/products/polar-auth-1.png" alt="Screenshot 2" />
          </div>
          <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/polar-auth-2.png" alt="Screenshot 3" />
            <ImageCard src="/products/polar-auth-3.png" alt="Screenshot 4" />
          </div>
          <div className="flex flex-col lg:flex-row gap-4">
            <ImageCard src="/products/polar-auth-4.png" alt="Screenshot 5" />
            <ImageCard src="/products/polar-auth-5.png" alt="Screenshot 6" />
          </div>
        </div>
      </div>
      <PolarAuthFeatures />
    </div>
  );
};

const ImageCard = ({ src, alt }: { src: string; alt: string }) => (
  <div className="flex-1 border rounded-lg overflow-hidden shadow-lg">
    <Image
      src={src}
      alt={alt}
      height={400}
      width={600}
      className="w-full h-auto object-cover"
    />
  </div>
);

export default PolarAuth;
