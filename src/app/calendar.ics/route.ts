import { wedding } from "@/config/wedding";
import { createCalendar } from "@/lib/calendar";

export const dynamic = "force-static";

export function GET() {
  return new Response(createCalendar(wedding, new Date()), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="wedding.ics"',
    },
  });
}
