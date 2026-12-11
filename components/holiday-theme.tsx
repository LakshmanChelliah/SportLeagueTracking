"use client"

import { Snowflake } from "lucide-react"
import { useEffect, useRef } from "react"
import { isHolidaySeason } from "@/lib/holiday"
import { activeThemeColor } from "@/lib/theme-color"

const FLAKES = [
  { left: "2%", delay: "-4s", duration: "19s", size: 14, opacity: 0.38, drift: "10px", spin: "180deg", tone: "red" },
  { left: "7%", delay: "-12s", duration: "23s", size: 11, opacity: 0.26, drift: "-8px", spin: "-140deg", tone: "green" },
  { left: "12%", delay: "-2s", duration: "17s", size: 16, opacity: 0.32, drift: "12px", spin: "220deg", tone: "cream" },
  { left: "86%", delay: "-9s", duration: "21s", size: 13, opacity: 0.3, drift: "-10px", spin: "160deg", tone: "green" },
  { left: "91%", delay: "-15s", duration: "25s", size: 15, opacity: 0.36, drift: "8px", spin: "-180deg", tone: "red" },
  { left: "96%", delay: "-6s", duration: "18s", size: 12, opacity: 0.28, drift: "-12px", spin: "200deg", tone: "cream" },
] as const

const BULBS = ["red", "green", "red", "green", "red", "green", "red", "green", "red"] as const

export function HolidayTheme({ banner = true }: { banner?: boolean }) {
  const snowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const sync = () => {
      root.classList.toggle("holiday", isHolidaySeason(new Date()))
      const theme = root.classList.contains("light") ? "light" : "dark"
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", activeThemeColor(theme))
      const snow = snowRef.current
      if (!snow) return
      if (document.hidden) snow.setAttribute("data-paused", "")
      else snow.removeAttribute("data-paused")
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    const id = window.setInterval(sync, 60_000)
    return () => {
      document.removeEventListener("visibilitychange", sync)
      window.clearInterval(id)
    }
  }, [])

  return (
    <>
      {banner ? (
        <div className="holiday-banner">
          <p className="mx-auto flex w-[min(1120px,calc(100%-48px))] items-center justify-center gap-x-4 py-2.5 text-center max-md:w-[calc(100%-32px)] max-md:flex-col max-md:gap-y-1 max-md:py-2">
            <span className="inline-flex items-center gap-2 font-display text-[26px] leading-none tracking-wide text-[var(--holiday-wish)] uppercase max-md:text-[22px]">
              <Snowflake className="size-[18px] shrink-0 text-[var(--holiday-green)]" strokeWidth={1.6} aria-hidden />
              Happy holidays
            </span>
            <span className="text-[13px] leading-5 text-[var(--holiday-note)]">
              From the GD RA Volleyball League. See you on the court next year.
            </span>
          </p>
          <div className="holiday-lights" aria-hidden="true">
            {BULBS.map((bulb, index) => (
              <span key={index} data-bulb={bulb} />
            ))}
          </div>
        </div>
      ) : null}
      <div ref={snowRef} className="holiday-snow" aria-hidden="true">
        {FLAKES.map((flake) => (
          <Snowflake
            key={`${flake.left}-${flake.delay}`}
            className="holiday-flake"
            data-tone={flake.tone}
            strokeWidth={1.5}
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              ["--drift" as string]: flake.drift,
              ["--spin" as string]: flake.spin,
            }}
          />
        ))}
      </div>
    </>
  )
}
