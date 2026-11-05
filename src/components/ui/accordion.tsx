
import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "group relative mb-3 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300",
      "hover:border-amber-400/60 hover:shadow-md",
      "data-[state=open]:border-amber-400/70 data-[state=open]:shadow-lg data-[state=open]:shadow-amber-500/5",
      "dark:border-slate-700/70 dark:bg-slate-900 dark:hover:border-amber-400/50",
      className
    )}
    {...props}
  />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex w-full">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between gap-4 px-5 py-5 text-left",
        "text-sm font-semibold leading-relaxed text-slate-800 sm:px-6 sm:text-base",
        "transition-all duration-300 hover:text-[#B7791F]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&[data-state=open]]:text-[#B7791F]",
        "[&[data-state=open]>span>svg]:rotate-180",
        "dark:text-slate-100 dark:[&[data-state=open]]:text-amber-400",
        className
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-amber-600 transition-colors duration-300 group-data-[state=open]:border-amber-400/40 group-data-[state=open]:bg-amber-400/20 dark:text-amber-400">
          <Plus
            className="h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-45"
            aria-hidden="true"
          />
        </span>

        <span className="min-w-0">{children}</span>
      </span>

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 transition-all duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:border-amber-400/40 group-data-[state=open]:bg-amber-400/10 dark:border-slate-700 dark:bg-slate-800">
        <ChevronDown
          className="h-4 w-4 text-slate-500 group-data-[state=open]:text-amber-600 dark:text-slate-300 dark:group-data-[state=open]:text-amber-400"
          aria-hidden="true"
        />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      "overflow-hidden text-sm text-slate-600",
      "data-[state=closed]:animate-accordion-up",
      "data-[state=open]:animate-accordion-down",
      "dark:text-slate-300"
    )}
    {...props}
  >
    <div className="mx-5 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent sm:mx-6" />

    <div
      className={cn(
        "px-5 pb-6 pt-4 leading-7 sm:px-6 sm:pb-7",
        className
      )}
    >
      {children}
    </div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
}
