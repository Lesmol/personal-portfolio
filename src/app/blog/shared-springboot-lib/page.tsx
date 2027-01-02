import PostLayout from "@/components/blog/postLayout";

const mailConfig = `shared:
  mail:
    enabled: true
    from-address: updates@your-domain.com`;

function page() {
  return (
    <PostLayout
      id="shared-springboot-lib"
      imgUrl="/blog/shared-springboot-lib/cover.png"
      title="Learning by building: my first Spring Boot starter 📦"
      summary="How I pulled the email code out of my Email API into a Spring Boot starter, and which parts were me and which were AI."
      alt="A package box for the shared mail starter, surrounded by MailService, templates, models and config"
    >
      <h2>📬 Where this came from</h2>
      <p>In my <a href="/blog/email-api">last post about the Email API</a> I said that service was meant to grow: whenever a side project needed to send something, it would get an endpoint and a template there.</p>
      <p>This was mainly a learning project however. I don’t need another email service, and I’m not planning to build one. Splitting the email code out is future-proofing for a future that may never come, and that’s fine.</p>
      <p>A colleague at work is working on a similar concept, and I wanted to understand it by building my own: how to create a starter and how to publish it. The idea of a new email service, and making this code extensible enough to build one on, gave me a very small nudge and a bit of justification. It wasn’t the main driver. I was going to do this regardless.</p>
      <p>So I created <a href="https://github.com/Lesmol/shared_springboot-lib" target="_blank" rel="noopener noreferrer">shared_springboot-lib</a>: a home for Spring Boot starters shared across my applications. The first one sends templated HTML emails through Amazon SES.</p>

      <h2>🤔 What is a starter, anyway?</h2>
      <p>I think of it like a JavaScript library. You publish it, your app depends on it, and its code runs inside your app. There’s no extra server.</p>
      <p>What makes it a <em>starter</em> is auto-configuration: a small file in the jar tells Spring Boot which setup class to run on startup, so the beans (the objects Spring creates and manages) are ready to inject without the app wiring them.</p>
      <p>The question I used to decide what goes in: if there were a next email service, would it want this exactly as it is? If yes, it goes in the starter. If not, it stays in the app. I just wanted the guts of it in the starter: I wanted to make sure it doesn’t hard-code any values, and that anything it needs as input comes from the application config.</p>

      <h2>🔧 How I built it</h2>
      <h3>The layout</h3>
      <ul>
        <li><strong>A parent POM</strong> with the shared build settings.</li>
        <li><strong>shared-bom</strong> (a bill of materials: a list of matching versions), so an app picks one version number for every starter.</li>
        <li><strong>starters/</strong>, with one module per starter. Today that’s just the mail starter.</li>
      </ul>
      <h3>What’s inside the mail starter</h3>
      <ul>
        <li><code>MailService</code>, which renders a Thymeleaf template and sends it through SES.</li>
        <li>The request models, the base email class and the market report template.</li>
        <li><strong>The email templates, listed in a <code>MailTemplate</code> enum.</strong> In the application I had just hard-coded the template name as a string. I used an enum because these values aren’t going to change, and it restricts you to the templates that actually exist. Each entry holds the string used to find the template file. Today there’s one: <code>MARKET_REPORT</code>, which points to <code>market-report</code>.</li>
        <li>It’s <strong>off by default</strong>. You switch it on with <code>shared.mail.enabled=true</code> and give it a from address. Leave the address out and the app fails at startup instead of on the first email. Off by default is an intentional choice. While developing the starter, I first set it on by default, so you’d only add the property to turn it off. I changed my mind because when I’m working on applications by myself, I like setting things explicitly. Here, you have to enable it for it to work (just personal preference, I don’t know, I just like it like that, lol 🤷🏽).</li>
        <li>It’s <strong>overridable</strong>. If the app declares its own SES client or mail service, the starter’s one steps back.</li>
      </ul>
      <pre>
        <code>{mailConfig}</code>
      </pre>

      <h3>Shipping it</h3>
      <p>Packages go to GitHub Packages, and GitHub Actions does the work. Why GitHub Packages? I’ve used it before, and I didn’t want to pay for more AWS billing 😈</p>
      <ul>
        <li><strong>CI</strong> tests against Spring Boot 4.1 and 4.2.</li>
        <li><strong>Publish</strong> is a manual trigger. Branches can publish their own snapshot (a work-in-progress version), but releases only come from <code>main</code>.</li>
        <li><strong>Bump version</strong> raises the patch, minor or major number in every POM. I like this one because I don’t have to do it by hand, work out the number myself or create a whole new change just for that.</li>
        <li><strong>Release notes</strong> are written by Claude from the commits and code changes. If that step fails, I still get a plain commit list. I think this is cool, because I get to know exactly what went out.</li>
      </ul>
      <aside className="callout">
        <p><strong>ℹ️ Additional notes</strong></p>
        <p>My workflow was largely inspired by things I’ve seen being used. I used to follow the Git Flow branching strategy, and now I’m on trunk-based development. The deployment strategy I had before was really unsophisticated.</p>
        <p>Claude was a heavy helper here. I used to write my own workflows and I wasn’t the best at it, so being able to lean on Claude has been very helpful.</p>
      </aside>

      <h2>✂️ Moving the Email API over</h2>
      <p>This was the most satisfying part. The Email API dropped its own SES client, template, models and sending code: <strong>268 lines deleted and 61 added</strong>, across 15 files. Looking at <a href="https://github.com/Lesmol/email-api_springboot/pull/5" target="_blank" rel="noopener noreferrer">the PR</a> gave me some sort of sick satisfaction 😌. What’s left is its endpoint and a small service that builds the request.</p>
      <p>Did I move it all over by hand? Nah. My coding agent did most of the move, and I added a few things and made some tweaks during review.</p>

      <h2>🙋🏽 What I did vs what AI did</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Me</th>
              <th>AI</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The idea and what belongs in the library</td>
              <td>Decided I wanted the models, template and sending logic shared</td>
              <td>—</td>
            </tr>
            <tr>
              <td>Understanding starters</td>
              <td>Restated how I thought it worked and asked follow-ups</td>
              <td>Claude explained auto-configuration, properties and overridable beans</td>
            </tr>
            <tr>
              <td>Library code and tests</td>
              <td>Hand-rolled the library code myself</td>
              <td>Claude wrote the tests</td>
            </tr>
            <tr>
              <td>GitHub Actions workflows</td>
              <td>Brought ideas from workflows I’d seen, and wanted trunk-based releases, version bumps and release notes</td>
              <td>Claude was a heavy helper</td>
            </tr>
            <tr>
              <td>README</td>
              <td>Conveyed the idea and message I wanted, which is much the same across my projects</td>
              <td>Claude wrote it (I’ve officially retired from writing READMEs)</td>
            </tr>
            <tr>
              <td>Moving the Email API over</td>
              <td>Pointed the coding agent at the library repo, reviewed its work and added some things myself (268 lines gone. No 3,000-line purge, but for a project this size, <a href="https://github.com/Lesmol/email-api_springboot/pull/5" target="_blank" rel="noopener noreferrer">I’ll take it</a> 😌)</td>
              <td>The coding agent did most of the move</td>
            </tr>
            <tr>
              <td>Release notes</td>
              <td>Check them after they’re published and edit what I want, since hallucinations can happen (switched the model from Haiku to Sonnet because… Haiku)</td>
              <td>Claude writes them in the pipeline</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Where AI saved me time was project setup. I think an AI agent can probably do that better than you can, and way faster. On your own, you lean on memory, what you’ve used before and the documentation. You also need a holistic view of whether there’s a better way, and if you don’t know there is one, you build the not-so-good version and have to change it later. With AI, you can ask why certain decisions were made and what the alternatives were.</p>
      <p>I’d never built a starter before, so at the start I asked for an example starter to use as a reference, which saved me a lot of time. I also asked for documentation to read. It pointed me to some of the Spring docs, but they didn’t have what I was looking for, so I didn’t really dig into them.</p>
      <p>As for what I can now build without it: I can set up my own starter, build it and publish it. I’d deployed and imported packages before, so those parts were already covered.</p>

      <h2>🧠 Some code isn’t worth hand-rolling anymore</h2>
      <p>I had a chat with another colleague about this. His view: with AI, some things just aren’t worth doing anymore. If you’re still hand-rolling the code to set up an integration with an API, you’re low-key wasting your time. It’s the same code every time, code anyone can write over and over. Why spend an hour or two on what your coding agent can do in minutes, or even seconds?</p>
      <p>I think about Spring the same way. Spring already let us stop wiring everything by hand in plain Java: we describe what we need in configuration, and Spring creates and wires the objects. Spring Boot adds a second layer on top, auto-configuring much of that from our dependencies and properties, so there’s even less to configure. AI is the next step. There’s less configuration at each layer, but it’s still configuration, and typing it out is mind-numbing.</p>
      <p>I wasn’t around for it, but from what I’ve heard in various YouTube videos, setting things up before Spring Boot could take days or weeks. With Spring Boot, it now takes less than an hour (hours if you’re new to it, or don’t really know what you’re doing).</p>
      <p>That’s partly because some of that code isn’t worth writing anymore. I don’t think anyone hand-rolls their entire Spring Boot application. We all just use <a href="https://start.spring.io" target="_blank" rel="noopener noreferrer">Spring Initializr</a>, on the website or built into IntelliJ IDEA Ultimate, to set up the project.</p>
      <p>AI is a quick start one layer above that. Spring Initializr gives you the project, but the application configuration is still yours to write. With the help of AI, you can set that up too, and do it all in minutes.</p>
      <h3>⏱️ Days vs an afternoon</h3>
      <p>Before AI, I’d run a bajillion workflows on GitHub just to test them. They’d fail for a myriad of reasons, and I’d troubleshoot and fix each one.</p>
      <p>Applications were largely the same. I don’t normally run my projects locally because it takes a lot of setting up, so I deploy to AWS and test there. I’d deploy a change, find that something or some edge case broke, and go back to fix it.</p>
      <p>With AI, I find my first run largely just works, and what I deploy after that is minor. This library has had four releases, 0.1.0 to 0.1.3. In the Java code, the only changes since the first were a bean rename and a <code>@NoArgsConstructor</code> annotation on <code>MarketUpdate</code>. The rest was mostly workflow polish, mainly out of personal preference.</p>
      <p>The break that stands out was in the Email API’s deployment. Docker was adding build attestations, which turned the image into a manifest list that Lambda rejects. Turning those off fixed it.</p>
      <p>My very rough estimate is that without AI, this would have taken me 4 to 5 days: researching, finding references and videos, building it, deploying it and integrating it, plus all the testing and fixes.</p>

      <h2>🔭 What I’d improve next</h2>
      <p><strong>Some of <a href="/blog/email-api">my last post</a>’s to-do list is still open.</strong> The from address and region are now configurable, and the starter has tests. The Email API still doesn’t validate requests, and it still returns 200 when a send fails.</p>

      <h2>🎬 That’s a wrap</h2>
      <p>The Email API does what it did before, with a lot less of its own code. I may never write a second email service, but I now know how to create a starter and publish it, which was the point.</p>
      <h3>🎞️ End credits</h3>
      <p>Oh, by the way: chances are you’ve never received this email. It has a grand total of two recipients: me and my mom (the mom part is a joke, the two is not).</p>
      <p>If you’re curious what you’re missing, here’s the email I send: <a href="/blog/shared-springboot-lib/market-report.html" target="_blank" rel="noopener noreferrer">a sample market report</a> (made-up data).</p>

      <h2>📚 Related reads</h2>
      <p>If you’re curious, here’s how I got here, in order:</p>
      <ol>
        <li><a href="/blog/email-api">From One Lambda to Four: How My Market Emails Grew Up</a>: where the email code started.</li>
        <li><a href="/blog/ai-deep-dives">Deep dives: how I use AI to keep growing as a software engineer</a>: how I learn with AI.</li>
      </ol>
    </PostLayout>
  );
}

export default page;
