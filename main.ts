// The honest restart popup, after nineteen days of being snoozed.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { parse } from "node:path";

const popup = [
  "You've clicked 'Remind me tomorrow' for 19 straight days,",
  "so tomorrow is cancelled: restarting in the middle",
  "of your client call to install 'bug fixes'.",
].join(" ");

const LIMIT = 199;
if (popup.length === 0 || popup.length > LIMIT) {
  throw new RangeError(`popup is ${popup.length} chars, limit ${LIMIT}`);
}
if (popup.includes("\n")) throw new Error("popup must stay one line");

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const folder = parse(destination).dir;
if (folder && !existsSync(folder)) mkdirSync(folder, { recursive: true });
writeFileSync(destination, popup + "\n", "utf8");
console.log(`wrote ${popup.length}/${LIMIT} chars to ${destination}`);
