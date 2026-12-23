import { existsSync } from "node:fs";
import { join } from "node:path";
import AboutView from "./AboutView";

export default function About({ expanded = false }: { expanded?: boolean }) {
  return (
    <AboutView
      expanded={expanded}
      cv={
        existsSync(join(process.cwd(), "public", "cv.pdf")) ? "/cv.pdf" : null
      }
    />
  );
}
