
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  [
    "relative isolate w-full overflow-hidden rounded-xl border px-5 py-4",
    "text-sm shadow-sm transition-all duration-300",
    "hover:shadow-md",
    "[&>svg]:absolute [&>svg]:left-5 [&>svg]:top-5",
    "[&>svg]:h-5 [&>svg]:w-5 [&>svg]:shrink-0",
    "[&>svg+div]:translate-y-[-2px]",
    "[&>svg~*]:pl-8",
  ].join(" "),
  {
    variants: {
      variant: {
        default: [
          "border-slate-200 bg-white text-[#0B1F42]",
          "before:absolute before:inset-y-3 before:left-0 before:w-1",
          "before:rounded-r-full before:bg-amber-400",
          "[&>svg]:text-amber-500",
          "dark:border-slate-700 dark:bg-[#0B1933] dark:text-slate-100",
        ].join(" "),

        destructive: [
          "border-rose-200 bg-rose-50/80 text-rose-950",
          "before:absolute before:inset-y-3 before:left-0 before:w-1",
          "before:rounded-r-full before:bg-rose-500",
          "[&>svg]:text-rose-600",
          "dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200",
          "dark:[&>svg]:text-rose-400",
        ].join(" "),

        success: [
          "border-emerald-200 bg-emerald-50/80 text-emerald-950",
          "before:absolute before:inset-y-3 before:left-0 before:w-1",
          "before:rounded-r-full before:bg-emerald-500",
          "[&>svg]:text-emerald-600",
          "dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200",
          "dark:[&>svg]:text-emerald-400",
        ].join(" "),

        warning: [
          "border-amber-200 bg-amber-50/80 text-amber-950",
          "before:absolute before:inset-y-3 before:left-0 before:w-1",
          "before:rounded-r-full before:bg-amber-500",
          "[&>svg]:text-amber-600",
          "dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200",
          "dark:[&>svg]:text-amber-400",
        ].join(" "),

        info: [
          "border-blue-200 bg-blue-50/80 text-blue-950",
          "before:absolute before:inset-y-3 before:left-0 before:w-1",
          "before:rounded-r-full before:bg-blue-500",
          "[&>svg]:text-blue-600",
          "dark:border-blue-500/30 dark:bg-blue-950/30 dark:text-blue-200",
          "dark:[&>svg]:text-blue-400",
        ].join(" "),
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof alertVariants>
>(({ className, variant, role, ...props }, ref) => (
  <div
    ref={ref}
    role={role ?? "alert"}
    className={cn(
      alertVariants({ variant }),
      className
    )}
    {...props}
  />
))
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn(
      "mb-1.5 text-sm font-bold leading-tight tracking-tight",
      "text-inherit sm:text-base",
      className
    )}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-sm leading-6 opacity-85",
      "[&_p]:leading-relaxed",
      "[&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4",
      className
    )}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export {
  Alert,
  AlertTitle,
  AlertDescription,
}
