"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex h-full w-64 flex-col border-r border-brand-border bg-brand-bg-2", className)}
    {...props}
  >
    {children}
  </div>
))
Sidebar.displayName = "Sidebar"

const SidebarHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex h-16 items-center border-b border-brand-border px-6", className)} {...props} />
  ),
)
SidebarHeader.displayName = "SidebarHeader"

const SidebarContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <ScrollArea className="flex-1">
      <div ref={ref} className={cn("flex flex-col gap-2 p-4", className)} {...props} />
    </ScrollArea>
  ),
)
SidebarContent.displayName = "SidebarContent"

const SidebarFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("border-t border-brand-border p-4", className)} {...props} />
  ),
)
SidebarFooter.displayName = "SidebarFooter"

interface SidebarItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode
  active?: boolean
}

const SidebarItem = React.forwardRef<HTMLButtonElement, SidebarItemProps>(
  ({ className, icon, active, children, ...props }, ref) => (
    <Button
      ref={ref}
      variant="ghost"
      className={cn(
        "w-full justify-start gap-3 px-3 py-2 text-left font-normal",
        active && "bg-brand-primary text-white hover:bg-brand-primary/90",
        !active && "text-brand-fg-2 hover:bg-brand-bg hover:text-brand-fg",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </Button>
  ),
)
SidebarItem.displayName = "SidebarItem"

interface MobileSidebarProps {
  children: React.ReactNode
}

const MobileSidebar = ({ children }: MobileSidebarProps) => (
  <Sheet>
    <SheetTrigger asChild>
      <Button variant="ghost" size="icon" className="md:hidden">
        <Menu className="h-5 w-5" />
      </Button>
    </SheetTrigger>
    <SheetContent side="left" className="w-64 p-0">
      {children}
    </SheetContent>
  </Sheet>
)

export { Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarItem, MobileSidebar }
