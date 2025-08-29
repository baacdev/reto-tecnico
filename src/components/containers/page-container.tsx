import { cn } from "@/app/utils/utils";
import React from "react";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContainer({
  children,
  className,
}: PageContainerProps) {
  return (
    <main className={cn("min-h-screen", className)}>
      {children}
    </main>
  );
}
