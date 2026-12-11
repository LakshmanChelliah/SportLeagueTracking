import { describe, expect, it } from "vitest"
import { HOLIDAY_OFF, HOLIDAY_START, holidayBootScript, isHolidaySeason, torontoDateKey } from "@/lib/holiday"

describe("holiday season", () => {
  it("uses the Toronto calendar date", () => {
    // 04:59 UTC on Dec 1 is still Nov 30 in Toronto (UTC−5).
    expect(torontoDateKey(new Date("2026-12-01T04:59:00.000Z"))).toBe("2026-11-30")
    expect(torontoDateKey(new Date("2026-12-01T05:00:00.000Z"))).toBe("2026-12-01")
  })

  it("is on from December 1 through January 3", () => {
    expect(isHolidaySeason(new Date("2026-12-01T05:00:00.000Z"))).toBe(true)
    expect(isHolidaySeason(new Date("2026-12-10T19:37:00.000Z"))).toBe(true)
    expect(isHolidaySeason(new Date("2027-01-04T04:59:00.000Z"))).toBe(true)
  })

  it("turns off at the start of January 4 in Toronto", () => {
    expect(isHolidaySeason(new Date("2026-11-30T18:00:00.000Z"))).toBe(false)
    expect(isHolidaySeason(new Date("2027-01-04T05:00:00.000Z"))).toBe(false)
    expect(isHolidaySeason(new Date("2027-01-06T15:00:00.000Z"))).toBe(false)
    expect(isHolidaySeason(new Date("2027-12-20T15:00:00.000Z"))).toBe(false)
  })

  it("bakes the same window into the boot script", () => {
    const script = holidayBootScript()
    expect(script).toContain(`key>="${HOLIDAY_START}"&&key<"${HOLIDAY_OFF}"`)
    expect(script).toContain('timeZone:"America/Toronto"')
  })
})
