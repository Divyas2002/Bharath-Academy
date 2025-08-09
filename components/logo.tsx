import Image from "next/image";

export function Logo() {
  return (
    <Image 
      src="/logo.png"
      alt="Bharath Academy Logo"
      width={183}
      height={40}
      priority
      className="header-logo"
    />
  );
}
