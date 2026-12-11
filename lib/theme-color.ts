import { HOLIDAY_THEME_COLOR } from "@/lib/holiday"

const themeColor = { light: "#0c3969", dark: "#09090b" } as const

export function activeThemeColor(theme: "light" | "dark") {
  const holiday = document.documentElement.classList.contains("holiday")
  return holiday ? HOLIDAY_THEME_COLOR[theme] : themeColor[theme]
}
