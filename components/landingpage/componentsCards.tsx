import { Card } from "@/components/ui/card";
import Image from "next/image";

interface ComponentPackCardProps {
  id: string;
  title: string;
  description: string;
  componentCount: number;
  previewImage: string;
}

export function ComponentPackCard({
  title,
  description,
  previewImage,
}: ComponentPackCardProps) {
  return (
    <Card className="bg-neutral-900/[1.98] ring-1 ring-white/10 overflow-hidden rounded-xl duration-300">
      <div className="relative h-48 w-full">
        <Image
          src={previewImage || "/placeholder.svg"}
          alt={`${title} preview`}
          fill
          className="object-cover object-top rounded-xl  group-hover:scale-100 transition-transform duration-300"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent" /> */}
      </div>

      <div className="p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold text-black dark:text-white transition-colors">
            {title}
          </h3>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
    </Card>
  );
}
