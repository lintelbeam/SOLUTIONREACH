import Image from "next/image";

export function SRLogo() {
  return (
    <Image
      src="/solutionreach-blue 1.png"
      alt="Solutionreach"
      width={266}
      height={49}
      priority
      className="h-auto w-[190px] sm:w-[230px] lg:w-[266px]"
    />
  );
}
