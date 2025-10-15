"use client";

import { cn } from "@/lib/utils";

export default function ShimmerButton({
  children,
  className,
  shimmerColor = "#ffffff",
  shimmerSize = "0.05em",
  borderRadius = "0.5rem",
  shimmerDuration = "3s",
  background = "rgba(0, 0, 0, 1)",
  ...props
}) {
  return (
    <button
      style={{
        "--spread": "90deg",
        "--shimmer-color": shimmerColor,
        "--radius": borderRadius,
        "--speed": shimmerDuration,
        "--cut": shimmerSize,
        "--bg": background,
      }}
      className={cn(
        "m-1 group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-white/10 px-6 py-3 text-white [background:var(--bg)] [border-radius:var(--radius)] dark:text-black",
        "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-[1px]",
        className,
      )}
      {...props}
    >
      {/* spark container */}
      <div
        className={cn(
          "absolute inset-0 overflow-visible [container-type:size]",
        )}
      >
        {/* spark */}
        <div className="absolute inset-0 h-full w-full [background-image:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))] [background-size:calc(100cqw-2*var(--cut))_calc(100cqh-2*var(--cut)),calc(100cqw-2*var(--cut))_calc(100cqh-2*var(--cut))] [background-position:calc(50%+var(--cut))_calc(50%+var(--cut))] [background-repeat:no-repeat] [animation:shimmer_var(--speed)_infinite_linear] [translate:calc(-50%+var(--cut))_calc(-50%+var(--cut))]" />
      </div>

      {/* backdrop */}
      <div
        className={cn(
          "absolute -z-20 [background:var(--bg)] [border-radius:var(--radius)] [inset:var(--cut)]",
        )}
      />
      
      {/* content */}
      <div className="z-10 flex items-center">{children}</div>
    </button>
  );
}
