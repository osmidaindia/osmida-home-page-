import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return <Image src="/logo.png" alt="Osmida Ai" width={1774} height={887} sizes="(max-width: 640px) 160px, 240px" priority className={className} />;
}
