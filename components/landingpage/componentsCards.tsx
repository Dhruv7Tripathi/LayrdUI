import { Card } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

interface ComponentPackCardProps {
  id: string;
  title: string;
  description: string;
  componentCount: number;
  previewImage: string;
  href: string;
}

export function ComponentPackCard({
  title,
  description,
  previewImage,
  href,
}: ComponentPackCardProps) {
  return (
    <Link href={href} className="block group">
      <Card className="dark:bg-neutral-950 bg-neutral-50 ring-1 ring-white/10 overflow-hidden rounded-xl duration-300">
        <div className="relative h-48 w-full">
          <Image
            src={previewImage || "/placeholder.svg"}
            alt={`${title} preview`}
            height={192} // 48 * 4 (to maintain aspect ratio and quality)
            width={484}
            className="object-cover aspect-[2/1] border-b border-black object-top rounded-xl group-hover:scale-100 transition-transform duration-300"
          />
        </div>
        <div className="p-6 mt-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-semibold text-black dark:text-white transition-colors">
              {title}
            </h3>
          </div>
          <p className="text-neutral-400 text-sm leading-relaxed">{description}</p>
        </div>
      </Card>
    </Link>
  );
}
