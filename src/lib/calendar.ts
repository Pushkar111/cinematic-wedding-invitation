import { createHash } from "node:crypto";
import type { wedding } from "@/config/wedding";

type Invitation = Pick<typeof wedding, "events" | "bride" | "groom">;

function utc(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function escapeText(value: string) {
  return value.replace(/[\\;,]/g, "\\$&").replace(/\r\n?|\n/g, "\\n");
}

// RFC 5545 §3.1 counts octets, including a continuation line's leading space.
function fold(line: string) {
  let width = 0;
  let result = "";
  for (const character of line) {
    const size = Buffer.byteLength(character);
    if (width + size > 75) {
      result += "\r\n ";
      width = 1;
    }
    result += character;
    width += size;
  }
  return result;
}

export function createCalendar(invitation: Invitation, generatedAt: Date) {
  const { bride, groom, events } = invitation;
  const stamp = utc(generatedAt);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//Celebrations//EN",
    "CALSCALE:GREGORIAN",
  ];

  for (const { id, title, start, end, venue, description, dress } of events) {
    // Preserve the UID across schedule or location changes.
    const uid = createHash("sha256")
      .update(JSON.stringify([bride, groom, id]))
      .digest("hex");
    const details = [description, dress && `Dress code: ${dress}`, venue.mapUrl]
      .filter(Boolean)
      .join("\n\n");
    lines.push(
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${utc(new Date(start))}`,
      `DTEND:${utc(new Date(end))}`,
      `SUMMARY:${escapeText(`${bride} & ${groom} — ${title}`)}`,
      `LOCATION:${escapeText([venue.name, venue.address].filter(Boolean).join(", "))}`,
      `DESCRIPTION:${escapeText(details)}`,
      "END:VEVENT",
    );
  }
  return [...lines, "END:VCALENDAR", ""].map(fold).join("\r\n");
}
