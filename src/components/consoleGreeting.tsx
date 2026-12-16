"use client";

import { useEffect } from "react";

// A seasonal hello for anyone who opens DevTools. Runs once, only on the three
// joke themes, so the default console stays quiet.

const BIG = "font: 700 20px system-ui, sans-serif;";
const SMALL = "font: 13px/1.5 system-ui, sans-serif;";

const messages: Record<string, [string, string, string][]> = {
  christmas: [
    ["Ho ho ho!", "#ff7077", "You found the console. Naughty list or nice list? git blame knows."],
    ["", "#ff7077", "Merry Christmas from Pretoria. Say hi: github.com/Lesmol"],
  ],
  "new-year": [
    ["Happy New Year!", "#b8a9ff", "Resolution: fewer incidents, more green builds."],
    ["", "#b8a9ff", "If you are reading this, you are my kind of person: github.com/Lesmol"],
  ],
  valentines: [
    ["Be my valentine?", "#ff7fa3", "I promise to review your pull requests."],
    ["", "#ff7fa3", "Roses are red, my tests are green. Say hi: github.com/Lesmol"],
  ],
};

export default function ConsoleGreeting() {
  useEffect(() => {
    const lines = messages[document.documentElement.dataset.theme ?? ""];
    if (!lines) return;
    for (const [title, colour, text] of lines) {
      if (title) console.log(`%c${title}%c ${text}`, `${BIG}color:${colour};`, SMALL);
      else console.log(`%c${text}`, `${SMALL}color:${colour};`);
    }
  }, []);
  return null;
}
