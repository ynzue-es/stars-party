import Image from "next/image";

/** Une capture réelle de l'app (public/captures), dans son iPhone. */
export function Telephone({ nom, alt, priority, className }: { nom: string; alt: string; priority?: boolean; className?: string }) {
  return (
    <div className={`rounded-[15%/7%] bg-encre p-[3%] shadow-2xl shadow-encre/25 ${className ?? ""}`}>
      <Image
        src={`/captures/${nom}.jpg`}
        alt={alt}
        width={720}
        height={1565}
        priority={priority}
        sizes="300px"
        className="h-auto w-full rounded-[13%/6%]"
      />
    </div>
  );
}
