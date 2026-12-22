import { pageMetadata } from "../site";
import FilmPlayer from "./player";
export const metadata = pageMetadata(
  "/film",
  "Inside the Machine · Ayush Devani",
  "Play Ayush Devani’s 24-second interactive film. Scroll from a midnight workspace into the laptop processor and back out at sunrise.",
);
export default function FilmPage() {
  return <FilmPlayer />;
}
