/** First Toronto calendar day the holiday theme is on. */
export const HOLIDAY_START = "2026-12-01"

/** First Toronto calendar day the holiday theme is off. January 4 stays off. */
export const HOLIDAY_OFF = "2027-01-04"

/** Browser chrome color while the holiday theme is on. Matches the dressed header. */
export const HOLIDAY_THEME_COLOR = {
  light: "#143028",
  dark: "#0c241c",
} as const

/** Calendar date in America/Toronto as YYYY-MM-DD. December and January are both standard time. */
export function torontoDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? ""
  return `${value("year")}-${value("month")}-${value("day")}`
}

export function isHolidaySeason(date: Date): boolean {
  const key = torontoDateKey(date)
  return key >= HOLIDAY_START && key < HOLIDAY_OFF
}

/**
 * Runs before paint so the dressed colors are on the first frame.
 * The comparison matches isHolidaySeason: on from HOLIDAY_START, off on HOLIDAY_OFF.
 * GitHub Pages is a static export, so this cannot be decided at build time.
 */
export function holidayBootScript(): string {
  return `(function(){try{var parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/Toronto",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());var y="",m="",d="";for(var i=0;i<parts.length;i++){var t=parts[i].type;if(t==="year")y=parts[i].value;else if(t==="month")m=parts[i].value;else if(t==="day")d=parts[i].value}var key=y+"-"+m+"-"+d;var on=key>="${HOLIDAY_START}"&&key<"${HOLIDAY_OFF}";document.documentElement.classList.toggle("holiday",on);if(!on)return;var light=document.documentElement.classList.contains("light");var color=light?"${HOLIDAY_THEME_COLOR.light}":"${HOLIDAY_THEME_COLOR.dark}";var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",color)}catch(e){}})();`
}
