import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my 7 a.m. alarm and I negotiated: it rang once, I offered five minutes, and somehow we settled on 9:47 and a croissant.";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Also keep it to one finished sentence.
if (
  line.trim().length < 1 ||
  line.length > 140 ||
  line.includes("\n") ||
  !line.endsWith(".")
) {
  console.error("entry line fails the kit rules");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
