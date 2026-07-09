import Image from "next/image";

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <span
        className="block h-full w-full rounded-full p-[2px]"
        style={{ background: "linear-gradient(135deg, #D97757 0%, #7C6FBE 55%, #3E7CB1 100%)" }}
      >
        <Image
          src="/profile/srinivasan-ramanujam.png"
          alt="Srinivasan Ramanujam"
          width={size}
          height={size}
          className="h-full w-full rounded-full object-cover"
          priority
        />
      </span>
      <svg
        width={size * 0.32}
        height={size * 0.32}
        viewBox="0 0 16 16"
        className="absolute -top-0.5 -right-0.5 rounded-full"
        style={{ background: "#D97757" }}
      >
        <g stroke="white" strokeWidth="1.6" strokeLinecap="round">
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="6" y1="4" x2="10" y2="4" />
        </g>
      </svg>
    </span>
  );
}
