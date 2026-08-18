import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/catalog";

export function BrandMark({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const box =
    size === "lg"
      ? "h-[4.25rem] w-[6.75rem] md:h-[4.75rem] md:w-[7.5rem]"
      : size === "sm"
        ? "h-10 w-16"
        : "h-14 w-[5.5rem] md:h-[4.25rem] md:w-[6.75rem]";
  return (
    <span className={`relative inline-block ${box} ${className}`}>
      <Image
        src={asset("/brand/logo.png")}
        alt="Kobe Cup"
        fill
        sizes="140px"
        className="object-contain object-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
        priority={size !== "sm"}
      />
    </span>
  );
}

export function BrandLink({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <Link href="/" aria-label="Kobe Cup" className="inline-flex justify-center">
      <BrandMark size={size} />
    </Link>
  );
}
