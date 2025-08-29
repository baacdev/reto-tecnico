import { cn } from "@/app/utils/utils"
import React from "react"

export default function SectionContainer({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        "max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-9 py-12",
        className
      )}
    >
      {children}
    </section>
  )
}
