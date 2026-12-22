import PostLayout from "@/components/blog/postLayout";

const deepDiveSkill = `---
name: "deep-dive"
description: "Use when the user asks for a deep dive on a technical concept, technology or system: layered, university-level dark-theme HTML artifact, researched on Opus and fact-checked via research-routing."
---

# Deep dive

For learning a concept properly, e.g. Postgres internals and locking, CPUs and vCPUs, CockroachDB vs Postgres. This is a teaching explainer, not a market or literature report (that's deep-research).

## 0. Always run research-routing, pinned to Opus

- Load the \`research-routing\` skill with the Skill tool and follow it, with one override: **the research tier is always Hard (\`model: opus\`, effort medium)**. Never step down to Sonnet or Haiku for a deep dive, even if the topic looks simple.
- The fact-check always runs as research-routing defines it (Opus, and **high** budget for deep dives, since they're full of version numbers, figures and internals). The in-chat Opus-high exception in research-routing still applies.
- Every version, release status, default value, property name, benchmark figure, latency number and licence claim must be in the claims list sent to the checker.

## 1. Scope it

- Treat the topic as standalone. Don't tie it to the user's projects unless the user says to.
- If the request names an angle ("focus on Postgres", "include Java and JPA", "compare to X"), that angle is the spine of the dive.
- Only ask a question first if the topic is genuinely ambiguous (e.g. "Kafka" could mean the broker internals or using it from Spring). Otherwise start.

## 2. Audience and voice

- Pitch: a university student who wants the real thing. Don't oversimplify; explain each piece of jargon in brackets the first time it appears.
- Lead every section with the key idea in one bold sentence, then unpack it.
- Use concrete examples and analogies (e.g. "local hard drive vs network share").
- When the topic touches backend engineering, connect it to Java, Spring Boot, JPA/Hibernate, Kafka or AWS with real code, but only where it genuinely helps.

## 3. Structure (adapt, don't force)

1. **What it is**: one-paragraph definition and why it exists (the problem it solves).
2. **How it works under the hood**: layer by layer, from the outside in. Include a diagram of the architecture or flow.
3. **Key behaviours and trade-offs**: the things that surprise people (defaults, consistency or isolation, failure modes).
4. **Comparison**: a table against the closest alternative(s) when relevant.
5. **Configuration**: when the topic is a framework, server, database or tool, a section on the configuration that matters: the most relevant/used properties or settings, their defaults, what each does, and a sample config file. Group by concern (server, threads, data, observability...) in tables.
6. **In practice**: code examples (SQL, Java, config), common pitfalls, and "things that bite people".
7. **Lesser-known features worth knowing**.
8. **Exercises**: 3-6 hands-on tasks to try.
9. **Where to go next**: primary docs, source code, papers, books, with a suggested reading order.
10. **Fact-check notes**: what the fact-checker corrected or flagged (short list).
11. **Sources**.

## 4. Output: always a dark-theme HTML artifact

- Every deep dive is delivered as a single self-contained HTML page published with the Artifact tool, never as a Docs page and never as a long answer in chat. This applies even when the request doesn't mention an article.
- Order: research, then fact-check, then build the page. Never publish uncorrected claims.
- Before writing the page, load the \`artifact-design\` skill (and \`artifact-diagramming\` when the dive has diagrams) and follow their page contract.
- **Dark theme, always.** Set \`<html data-theme="dark">\` and design the palette for dark first: a near-black background (not pure #000), soft off-white body text, muted secondary text, one accent colour for links and highlights, and readable contrast (WCAG AA) for text, tables and code. Still define the colour tokens on \`:root\` as the artifact contract requires, but both the default and the \`[data-theme="dark"]\` values are the dark palette, so it never renders light.
- Layout for long-form reading: a comfortable text column (about 70-80 characters wide), a sticky table of contents (collapsible on phones), numbered section headings with anchor links, and 16px gutters with no horizontal page scroll at phone width (tables and code blocks scroll inside their own box).
- Code blocks: monospace, dark surface slightly lighter than the page, syntax highlighting (e.g. highlight.js or Prism from cdnjs with a dark theme), and a copy button.
- Diagrams: inline SVG drawn with the page's colour tokens, never images of text. Tables: zebra rows or row rules, sticky header where long.
- Title the page after the topic (e.g. "CockroachDB vs Postgres"), with an "as of" date under the title.
- If the user later asks to revise or extend a dive, update that same artifact (same file path in this conversation, or its URL from an earlier one) rather than creating a new one.

## 5. Finish

In chat, one or two lines: what the page covers and the most notable corrections from the fact-check. Then the research-routing line and Sources. Don't repeat the article's content in chat or recap the steps.`;

const researchSkill = `---
name: "research-routing"
description: "Use on every research or information-retrieval prompt: picks model and effort by difficulty (default Opus, medium) and always runs an independent Opus fact-check before answering."
---

# Research routing + fact-checking

Runs automatically on any prompt that asks Claude to research, look up, find, compare, verify, summarise sources, or pull data/figures. No need for the user to ask for it. If another skill also applies (e.g. deep-research), use it for the research itself; this skill still decides model/effort and adds the fact-check gate.

## 1. Classify difficulty

Start at the default and step down only when the task is clearly easier. When unsure, keep the higher tier.

| Tier | Signals | Model | Effort |
|---|---|---|---|
| Hard (default) | Many sources, conflicting info, regulatory/legal/financial/medical, numbers that matter, niche or very recent topics, multi-part questions | opus | medium |
| Moderate | 2-5 sources, well-documented topic, comparing a few known items | sonnet | medium |
| Simple | One fact or one lookup (a current role, a price, a date, a definition that may have changed) | haiku | high |

The research model never goes above Opus medium unless the user asks for more. If a Simple task turns out to need judgement between conflicting sources, re-run it at the Moderate tier.

## 2. Run the research

- Spawn the research agent with the Agent tool, setting \`model\` from the table.
- Effort is not a spawn parameter, so state it on the first line of the agent's prompt and define it:
  - \`Effort: high\` (Haiku, single lookups) - check at least 2 independent, authoritative sources, prefer official/primary ones, confirm the date of the information, and report any disagreement rather than picking one.
  - \`Effort: medium\` - 5-15 searches, fetch full pages for key facts, cross-check every number against a second source.
- The agent must return:
  1. The answer.
  2. A numbered claims list: each factual claim, figure or date, with the source URL(s) supporting it.

## 3. Fact-check (always, every retrieval task)

Who checks depends on the chat model:

- **Chat is running on Opus at high effort** (Claude knows its own model from its system prompt; the effort level counts as high when the user has said so in this conversation or in a saved preference): do NOT spawn a fact-checker. The chat model checks the claims list itself at the high budget below. The research agent is already a separate agent, so the check stays independent.
- **Otherwise, or if the effort level is unknown**: spawn a separate fact-checker with the Agent tool, \`model: opus\`, \`run_in_background: false\`. Give it ONLY the original question and the claims list with sources, not the research agent's reasoning.

Check budget:
- \`high\` when the task is Hard tier, or involves money, law, regulation, health, statistics, or events in the last 12 months - re-fetch every source, find an independent second source for each key claim, check dates, units, currency and jurisdiction.
- \`medium\` otherwise - re-fetch sources for all figures and key claims; spot-check the rest.

Mark each claim: Verified / Corrected (with the right value and source) / Unverified / Contradicted (with the conflicting source).

## 4. Answer

- Apply corrections. Drop Unverified claims or clearly flag them. Mention real contradictions between sources.
- End with one line: \`Routed: <model> - <effort> | Fact-check: <spawned Opus - effort | in-chat Opus high>, X verified, Y corrected, Z unverified\`
- Then a short Sources list.
- Don't narrate the routing beyond that one line.`;

function page() {
  return (
    <PostLayout
      id="ai-deep-dives"
      imgUrl="/blog/ai-deep-dives/cover.png"
      title="Deep dives: how I use AI to keep growing as a software engineer"
      summary="How I use Claude to learn, and how that has helped me build experience across many topics"
      alt="Ask, read, question it, check it, then build"
    >
      <h2>🗂️ The old way</h2>
      <p>Learning something new used to mean searching for everything by hand. I’d read through documentation, articles and blog posts, then try to consolidate it all in my head so I could learn from it and build with it.</p>
      <p>For me, that was draining before any building had even started. I’d often start learning a tool, get overwhelmed by the content, and fall back to YouTube tutorials. Good videos were often hard to find, and when I did find one, it didn’t go as deep as I wanted.</p>
      <p>The depth you need to truly understand the guts of a topic can be found in the documentation, but it’s filled with jargon that someone new won’t really get.</p>
      <p>The old way also wasn’t two-way. Whoever wrote the content had to predict your questions and answer them up front. There’s nothing wrong with that, but you don’t get the classroom experience, where you can probe your lecturer about the parts you aren’t quite getting. With AI, you do.</p>
      <h2>✨ My new way</h2>
      <p>In software engineering, AI is mostly talked about as a coding assistant. For the die-hards, it’s the thing that writes all the code. I use it for coding too, but learning is another area where I find it really useful.</p>
      <p>AI is a really useful tool for this. It does much of the gathering and consolidating, and hands me one structured article to study.</p>
      <p>It also gives me the freedom to ask questions. It researches them and answers with references.</p>
      <p>This post is about the software engineering side: how I use Claude to learn, and how that has helped me build experience across many topics.</p>
      <h2>🤿 How a deep dive works</h2>
      <p>A skill is a set of saved instructions Claude follows for a particular kind of task. I didn’t write mine by hand; Claude did. I heard at a knowledge share that it’s best to convey your idea and let Claude write the skill in a way that “Claude will understand”. So I described how I want things explained, and my deep dive skill does the rest.</p>
      <ol>
        <li>I ask a question, often with an angle on the very specific thing I want to know, such as “how does this work in [framework X] vs [framework Y]?”</li>
        <li>Claude researches it using its Opus model.</li>
        <li>The claims are fact-checked before anything is published.</li>
        <li>I get an article with diagrams, code, trade-offs and sources, in a dark theme (that part is a me thing).</li>
        <li>A second skill links it to my existing deep dives, since my searches often overlap, and updates an index.</li>
      </ol>
      <p>The audience I set is a university student who wants the real thing: nothing oversimplified, and every bit of jargon explained.</p>
      <p>The series also stays connected. Before a new deep dive is published, my index skill links it to related ones. Afterwards, it updates the older pages to link back and refreshes the index.</p>
      <h3>🧠 Why I use Opus</h3>
      <p>Opus is one of Claude’s most capable models, and with research like this I want the information to be correct. My skills pin the research to Opus at medium effort, and the fact-check to Opus at high.</p>
      <p>That quality has a cost. It’s why I hit usage limits fairly often when I do exhaustive deep dives.</p>
      <h3>🧰 The skills, if you want them</h3>
      <p>Here are the two main ones in full. The deep dive skill relies on the research skill for its fact-check.</p>
      <details>
        <summary>Read more: the deep dive skill</summary>
        <pre>
          <code>{deepDiveSkill}</code>
        </pre>
      </details>
      <details>
        <summary>Read more: the research and fact-check skill</summary>
        <pre>
          <code>{researchSkill}</code>
        </pre>
      </details>
      <h2>🗺️ What I’ve been diving into</h2>
      <p>With every one of these topics, I’ve learned faster and understood more, because I could ask questions as they came up. I’m a better engineer because of it.</p>
      <p>That doesn’t mean I know them all off by heart. Ask me on the spot and I might not be able to explain one properly. What I have is a working idea I can call on in a discussion, or when deciding how to do something.</p>
      <p>Many of them are things that come up in passing, or that I get curious about on a random Tuesday. Before, I’d wonder how something worked, watch a video or read a blog post, do the bare minimum to get what I needed, and stop at a surface-level understanding. I wouldn’t go into the documentation because I found it overwhelming.</p>
      <p>Now I can explore every curiosity I have. Getting good, approachable content used to mean days of pulling at a thread, if I got there at all. Now it’s a matter of hours.</p>
      <h3>🐘 Postgres: going past the surface</h3>
      <p>I have a better understanding of the MVCC model (how Postgres keeps multiple versions of a row so readers and writers don’t block each other), and of how it connects to locks and isolation levels.</p>
      <h3>🧩 Sharding: from idea to architecture</h3>
      <p>I have a better understanding of the pros and cons, why I might shard, and where it could fit in my personal projects. I also have an idea of how it looks in an architecture diagram and in an enterprise setting.</p>
      <h3>⚡ WebFlux vs Web MVC: a question from my own project</h3>
      <p>This one came from a project I was working on. I had Claude generate the boilerplate, with all the dependencies I needed. Then I noticed that my API gateway was using WebFlux, while the application code was using Web MVC. I wondered why.</p>
      <p>I now have a better idea of the difference. WebFlux is reactive and non-blocking, running many requests on a few threads, which suits a gateway that mostly passes requests along. Web MVC gives each request its own thread, which can be a virtual thread.</p>
      <h3>🎒 And the rest</h3>
      <p>I’ve also built a better understanding of CockroachDB, Kafka (with Spring Boot, .NET and Rust), gRPC, network protocols, Linux servers, OAuth 2, and CPUs and vCPUs. Enough to follow the conversation, contribute, and know what to go back to and read.</p>
      <h2>💬 Reading is only the start</h2>
      <p>After reading, I ask follow-up questions to test what I think I understood. Locking is a good example: in Postgres, I now know when I’d opt for a pessimistic or an optimistic lock, based on how many conflicts we expect the application to have. If conflicts should be rare, optimistic locking (usually a version column the app checks) lets everyone proceed and catches a clash when saving. If they’ll be frequent, a pessimistic lock makes others wait their turn.</p>
      <p>AI can also be confidently wrong. A fact-check of my <a href="/deep-dives/postgresql-under-the-hood.html" target="_blank" rel="noopener noreferrer">Postgres deep dive</a> led to roughly 25 corrections, so checking is part of the workflow.</p>
      <h2>🔭 Looking ahead</h2>
      <p>This way of learning makes things quicker. The content is more digestible and more dynamic, because I can ask about whatever I don’t understand and dig further.</p>
      <p>I think it’s the better way overall, if you can afford it. Cost matters here. I’m on Pro, the cheapest paid Claude plan, and I’ve run into usage limits many times while doing deep dives like this.</p>
      <h2>🎬 Wrapping up</h2>
      <p>My workflow in one line: ask, read, question it, check it, then build.</p>
      <p>If you want to try it, start with something you use every day but couldn’t fully explain, or a topic you’ve recently started exploring. See how much quicker you can join discussions about it, and write the code for it.</p>
    </PostLayout>
  );
}

export default page;
