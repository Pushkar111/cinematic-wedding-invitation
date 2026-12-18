import { wedding, localDate } from "@/config/wedding";
import { Projection } from "./Projection";
import "@/styles/rain.css";

export const metadata = { title: "The Last Raindrop | " + wedding.share.title };
export const viewport = { themeColor: "#051725" };

export default function Lab() {
  return (
    <Projection
      names={
        <>
          {wedding.bride} <em>&amp;</em> {wedding.groom}
        </>
      }
      date={
        <>
          <time dateTime={wedding.date}>{localDate(wedding.date)}</time>
          <span> · </span>
          {wedding.city.split(",")[0]}
        </>
      }
    />
  );
}
