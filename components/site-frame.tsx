"use client"

import { usePathname } from "next/navigation"
import { InstallButton } from "@/components/install-button"
import { PageTransition } from "@/components/page-transition"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { TabBar } from "@/components/tab-bar"
import { TeamChoices } from "@/components/team-picker"
import { HolidayTheme } from "@/components/holiday-theme"
import { ThemeToggle } from "@/components/theme-toggle"
import { useTeam } from "@/components/team-provider"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { team, ready, setTeam } = useTeam()

  if (pathname.startsWith("/prototype")) return children

  const gate = !ready || team == null

  if (gate) {
    if (!ready) return null
    return (
      <div className="relative z-[1] min-h-full">
        <HolidayTheme banner={false} />
        <Dialog open>
          <DialogContent
            showCloseButton={false}
            className="gap-5 p-6 sm:max-w-md"
            onEscapeKeyDown={(event) => event.preventDefault()}
            onPointerDownOutside={(event) => event.preventDefault()}
            onInteractOutside={(event) => event.preventDefault()}
          >
          <div className="flex items-start justify-between gap-3">
            <DialogHeader>
              <div className="holiday-dialog-wish">
                <p className="font-display text-[28px] leading-none tracking-wide text-[var(--holiday-red)] uppercase">Happy holidays</p>
                <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">From the GD RA Volleyball League. See you on the court next year.</p>
              </div>
              <DialogTitle className="font-display text-3xl font-bold tracking-wide uppercase">Which team are you on?</DialogTitle>
              <DialogDescription>Your next match leads the page. The rest of the night and the standings stay with it.</DialogDescription>
            </DialogHeader>
            <div className="flex items-center gap-2">
              <InstallButton tone="surface" />
              <ThemeToggle tone="surface" />
            </div>
          </div>
          <TeamChoices onPick={setTeam} />
        </DialogContent>
        </Dialog>
      </div>
    )
  }

  return (
    <>
      <div className="relative z-[1] flex min-h-full flex-1 flex-col">
        <div className="h-[3px] bg-brand" />
        <HolidayTheme />
        <SiteHeader />
        <div
          className={
            pathname.startsWith("/score")
              ? "flex-1 overflow-x-hidden max-md:overflow-y-auto md:pb-0"
              : "flex-1 overflow-x-hidden pb-[calc(var(--tab-clearance)+12px)] md:pb-0"
          }
        >
          <PageTransition>{children}</PageTransition>
        </div>
        <SiteFooter />
      </div>
      <TabBar />
    </>
  )
}
