/* ==========================================================================
   GLOSSARY — official course vocabulary (filterable on the Reference page)
   ========================================================================== */

const glossary = [
  ["Abstraction", "A foundational computer science technique that manages complexity by hiding low-level implementation details behind clean, high-level interfaces."],
  ["Algorithm", "A finite, step-by-step, unambiguous set of instructions designed to accomplish a specific task or solve a computational problem."],
  ["Algorithmic bias", "Systematic, unfair outcomes in a computing innovation produced by flawed data, unrepresentative training samples, or developers' blind spots."],
  ["Algorithmic efficiency", "A measure of computational execution time and memory resources required by an algorithm as input size (n) scales."],
  ["Analog data", "Information recorded as continuous, uninterrupted physical measurements (e.g. vinyl grooves, mercury thermometers, sound waves)."],
  ["API (Application Programming Interface)", "A documented specification of routines, protocols, and tools that allows independent software systems to communicate and exchange data."],
  ["Argument", "The concrete data value supplied to a procedure parameter during an active call."],
  ["Assignment", "The statement that evaluates an expression and stores its value into a variable, replacing any previous value."],
  ["Asymmetric encryption", "A cryptographic system utilizing a public key to encrypt information and a separate, private key held by the recipient to decrypt it."],
  ["Bandwidth", "The maximum rate of data transfer across a network connection, typically measured in bits per second (bps) or megabits per second (Mbps)."],
  ["Binary", "The base-2 positional numbering system utilizing only the symbols 0 and 1."],
  ["Binary search", "A search algorithm that finds the position of a target value within a sorted list by repeatedly halving the search interval. Runs in logarithmic time."],
  ["Bit", "Binary digit: the smallest indivisible unit of digital data, storing either a 0 or 1."],
  ["Boolean expression", "An expression that evaluates strictly to either true or false."],
  ["Byte", "A standard sequence of eight adjacent bits capable of representing 256 distinct values."],
  ["Certificate Authority (CA)", "A trusted third-party organization that issues digital certificates verifying the cryptographic identity of domain owners."],
  ["Citizen science", "Scientific research conducted with participation from members of the general public, often crowdsourcing data collection or distributed analysis."],
  ["Cleaning data", "The process of identifying and correcting errors, missing values, duplicates, or format inconsistencies in a raw dataset before processing."],
  ["Client-server model", "A distributed computing architecture where client machines request resources and central servers respond with data or services."],
  ["Cloud computing", "On-demand availability of computing resources (storage, servers, databases) delivered over the Internet on shared remote hardware."],
  ["Collaboration", "The intentional process of individuals working together to design, code, debug, and explain software, sharing responsibility and feedback."],
  ["Compression", "Reducing the total number of bits required to store or transmit a dataset."],
  ["Concatenation", "Joining two strings end to end to produce a longer string; distinct from arithmetic addition."],
  ["Correlation", "A statistical relationship in which two variables change together; correlation alone never establishes causation."],
  ["Crowdsourcing", "Obtaining information, funding, or labor from a large, distributed group of online participants."],
  ["Cybersecurity", "The practice of protecting networks, devices, programs, and data from attack, damage, unauthorized access, or exploitation."],
  ["Data abstraction", "Using named collections (such as lists) to manage collections of related data and reduce program complexity."],
  ["Decidable problem", "A decision problem for which an algorithm can be constructed that always halts in finite time with a correct yes-or-no answer."],
  ["Decompression", "Reconstructing original or approximate data from a compressed digital representation."],
  ["Digital divide", "The differing access to computing devices and the Internet across demographics and geographies, raising issues of equity."],
  ["Digital signature", "A cryptographic validation mechanism ensuring that an electronic document originated from a verified sender and was not modified in transit."],
  ["Distributed computing", "A computing model where multiple autonomous computers located on a network coordinate actions by passing messages."],
  ["Distributed Denial of Service (DDoS)", "A cyberattack where multiple compromised systems flood the bandwidth or resources of a targeted server with traffic."],
  ["Domain Name System (DNS)", "The hierarchical distributed naming system that translates human-friendly hostnames (e.g. collegeboard.org) into machine IP addresses."],
  ["Event", "An input such as a click, keypress, or message arrival that triggers a code segment in an event-driven program."],
  ["Fault tolerance", "The property that enables a system to continue operating properly in the event of the failure of one or more of its components, achieved via redundancy."],
  ["Floating-point representation", "A method of encoding real numbers (fractions) in binary using a sign, mantissa, and exponent; subject to roundoff errors."],
  ["Hand tracing", "Reviewing code on paper while recording every variable's value after each line, to predict or diagnose program behavior."],
  ["Heuristic", "A problem-solving approach or rule of thumb designed to find a satisfactory solution within reasonable time when exact algorithms are intractable."],
  ["HTTP / HTTPS", "Hypertext Transfer Protocol (and its encrypted variant over TLS/SSL) used for transmitting web resources across the Internet."],
  ["Index (1-based)", "A numerical position identifying an element in a list. The AP CSP exam uses 1 as the first index."],
  ["Inference", "A conclusion or insight drawn from data, context, and pattern analysis rather than direct observation."],
  ["Infinite loop", "A loop whose terminating condition can never become true, so its body executes forever."],
  ["Information", "Data that has been cleaned, structured, processed, and contextualized into meaningful knowledge."],
  ["Intellectual property", "Creations of the mind—such as code, literature, inventions, and art—protected by legal instruments like copyright, patents, and trademarks."],
  ["Internet", "The global network of interconnected computer networks utilizing standardized protocols (IP, TCP, UDP) to link billions of devices."],
  ["Internet Protocol (IP)", "The primary network layer protocol responsible for addressing packets and routing them across network boundaries."],
  ["IP address", "A unique numerical label assigned to every device connected to a computer network that uses the Internet Protocol (IPv4: 32 bits, IPv6: 128 bits)."],
  ["Iteration", "The repetitive execution of a sequence of programming statements using loops (REPEAT, REPEAT UNTIL, FOR EACH)."],
  ["Linear search", "A sequential search algorithm that checks every item in a list one by one until a match is found or the list ends. Works on unsorted lists."],
  ["List", "An ordered sequence of data elements accessible by index positions."],
  ["List traversal", "Visiting every element of a list in order, typically with FOR EACH, to sum, count, filter, or search its contents."],
  ["Logic error", "A bug where code compiles and executes without crashing, but generates incorrect, unintended behavior or calculation results."],
  ["Lossless compression", "Compression algorithms that allow the exact original data to be perfectly reconstructed without losing a single bit."],
  ["Lossy compression", "Compression algorithms that discard some data to achieve significantly smaller file sizes; original data cannot be reconstructed."],
  ["Machine learning bias", "Systematic, unfair discrimination embedded into automated algorithmic decisions due to unrepresentative or biased training data."],
  ["Metadata", "Structured data that describes other data (e.g. image dimensions, geotags, timestamps, author names)."],
  ["MOD operator", "Returns the integer remainder after division; n MOD 2 = 0 identifies even numbers, and a MOD b = 0 proves divisibility."],
  ["Modular design", "Dividing a software program into separate, independent subprograms or procedures, each handling one specific task."],
  ["Multifactor authentication (MFA)", "An authentication method requiring a user to present two or more separate evidence factors (password, hardware token, biometric scan)."],
  ["Off-by-one error", "A logic error in which a loop runs one iteration too many or too few, often from confusing < with ≤ or misjudging 1-based bounds."],
  ["Open access", "Research outputs and educational resources distributed online free of access charges and free of most copyright and licensing restrictions."],
  ["Open source", "Software with source code that anyone can inspect, modify, and enhance under open licensing terms."],
  ["Overflow error", "An error occurring when a computational result exceeds the maximum representable integer value for a given bit capacity."],
  ["Packet", "A formatted unit of data containing payload data and routing metadata (headers) routed through a packet-switched network."],
  ["Packet switching", "A network communication method in which data is broken into individual packets that travel independently across multiple paths to the destination."],
  ["Parallel computing", "A computational model where program instructions are split into parts and executed simultaneously across multiple processing cores on one device."],
  ["Parameter", "A named placeholder variable defined in a procedure header that receives data values during execution."],
  ["Personally Identifiable Information (PII)", "Information that can be used on its own or with other information to identify, contact, or locate an individual."],
  ["Phishing", "A deceptive technique using fraudulent emails or websites mimicking legitimate institutions to trick users into revealing confidential credentials."],
  ["Procedural abstraction", "Hiding the detailed algorithmic steps of a multi-step subprogram behind a named procedure with defined inputs and outputs."],
  ["Procedure", "A named reusable sequence of programming statements that performs a specific task and may accept parameters and return a value."],
  ["Protocol", "An agreed-upon, formalized set of rules and conventions defining how devices communicate across a network."],
  ["Pseudocode", "A language-independent notation designed to express algorithmic ideas without relying on the syntax of a specific programming language."],
  ["Public key encryption", "Asymmetric cryptography where the encryption key is public while the decryption key remains strictly private."],
  ["Redundancy", "The inclusion of duplicate components or backup network paths to ensure reliability and fault tolerance."],
  ["Return value", "The output data value passed back to the calling statement when a procedure finishes execution."],
  ["Rogue access point", "An unauthorized wireless access point installed on a network that can intercept sensitive user traffic."],
  ["Roundoff error", "A precision discrepancy that occurs when fractional real numbers cannot be exactly represented with finite binary floating-point bits."],
  ["Run-time error", "An error occurring during the execution of a program (e.g. dividing by zero or indexing an empty list), halting execution."],
  ["Sampling", "Measuring an analog signal at regular intervals so it can be stored digitally; higher sampling rates increase both fidelity and file size."],
  ["Selection", "The algorithmic construct that determines which statements execute based on whether a condition evaluates to true or false (IF/ELSE)."],
  ["Sequencing", "The fundamental programming construct where statements execute strictly in the sequential order they appear in the source code."],
  ["Simulation", "A simplified computational model of a real-world system used to safely, quickly, and inexpensively test hypotheses and observe outcomes."],
  ["Speedup", "Sequential execution time divided by parallel execution time for the same task; limited by dependencies and coordination overhead."],
  ["Stakeholder", "Any person, group, or organization that is directly or indirectly impacted by a technological system or software application."],
  ["Substring", "A contiguous segment of a string, extracted with substring(str, start, length) using 1-based positions."],
  ["Symmetric encryption", "A cryptographic method where the identical secret key is used to both encrypt and decrypt data."],
  ["Syntax error", "An error that violates the grammatical rules of a programming language, preventing the code from running."],
  ["Transmission Control Protocol (TCP)", "The transport-layer protocol providing reliable, ordered, error-checked delivery of a stream of packets across an IP network."],
  ["Undecidable problem", "A decision problem for which it is mathematically proven that no algorithm can be written to provide a correct yes-or-no answer for all inputs."],
  ["User Datagram Protocol (UDP)", "A lightweight transport-layer protocol that sends packets without connection handshakes or delivery guarantees, minimizing latency."],
  ["Variable", "A named storage location in computer memory that holds a data value that can change while the program runs."],
  ["World Wide Web (WWW)", "An Internet-based global information system of hyperlinked documents and multimedia resources accessed using URLs and web browsers."]
];

/* ==========================================================================
   CREATE PERFORMANCE TASK — official 2024+ submission structure
   ========================================================================== */

const createSections = [
  {
    number: "01",
    title: "Program Code",
    bulletText: "Develop an original program that takes user input, manages data with at least one list, and includes a student-developed procedure (with a parameter) containing sequencing, selection, and iteration. The program must run without errors and do something meaningful for a user.",
    text: "Submit your program code as a PDF in the AP Digital Portfolio. Comments may document code but must never contain written responses."
  },
  {
    number: "02",
    title: "Video",
    bulletText: "One continuous, unedited screen recording: maximum 1 minute, maximum 30 MB, no voice narration or captions. Show: (1) input into your program, (2) at least one functionality that uses the list, (3) output.",
    text: "Video means video only — demonstrate running code rather than explaining it."
  },
  {
    number: "03",
    title: "Personalized Project Reference (PPR)",
    bulletText: "Built in the AP Digital Portfolio from screenshots of YOUR code, containing only: the list used to manage complexity, the whole student-developed procedure, and where the list's data is added or removed. Code only — no explanations, no comments with written responses.",
    text: "You bring the PPR into the end-of-course exam and use it to answer the written responses about your own program."
  },
  {
    number: "04",
    title: "End-of-Course Written Responses",
    bulletText: "On exam day: two written-response questions containing four prompts — WR1 Program Design, Function, and Purpose; WR2(a) Algorithm Development; WR2(b) Errors and Testing; WR2(c) Data and Procedural Abstraction. 60 minutes, with your PPR available.",
    text: "30% of your total AP score comes from this section; prepare the answer formulas below."
  }
];

const allTopics = curriculum.flatMap((module) => module.topics.map((topic) => ({ ...topic, module })));

const storage = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Private mode or disabled storage. */ }
  }
};

let state = {
  theme: storage.get("csp-theme", "void"),
  saved: storage.get("csp-saved", []),
  practiceAnswers: storage.get("csp-practice", {}),
  selectedSearch: 0
};

const main = document.querySelector("main");
const dialog = document.querySelector("[data-search-dialog]");
const searchInput = document.querySelector("[data-guide-search]");
const searchResults = document.querySelector("[data-search-results]");
const toastRegion = document.querySelector("[data-toast-region]");

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function rich(value = "") {
  return escapeHTML(value)
    .replaceAll("&lt;strong&gt;", "<strong>")
    .replaceAll("&lt;/strong&gt;", "</strong>")
    .replaceAll("&lt;em&gt;", "<em>")
    .replaceAll("&lt;/em&gt;", "</em>")
    .replaceAll("&lt;code&gt;", "<code>")
    .replaceAll("&lt;/code&gt;", "</code>");
}

function topicLabel(id) {
  const item = allTopics.find((topic) => topic.id === id);
  return item ? item.title : id;
}

function moduleById(id) {
  return curriculum.find((module) => module.id === id);
}

function topicById(id) {
  return allTopics.find((topic) => topic.id === id);
}

function parseRoute() {
  const raw = location.hash.replace(/^#/, "") || "home";
  const [pageWithTarget] = raw.split("?");
  const [page, target] = pageWithTarget.split("/");
  const validPages = ["home", "study", "create", "reference", "review", "practice"];
  return { page: validPages.includes(page) ? page : "home", target: target || null };
}

function setRoute(page, target = null) {
  const hash = target ? `#${page}/${target}` : `#${page}`;
  if (location.hash === hash) render();
  else location.hash = hash;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 2600);
}

function applyTheme(theme = state.theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  storage.set("csp-theme", theme);
  const status = document.querySelector("[data-theme-status]");
  if (status) status.textContent = `${theme} theme active`;
}

function cycleTheme() {
  const themes = ["void", "amber", "phosphor", "paper"];
  const next = themes[(themes.indexOf(state.theme) + 1) % themes.length];
  applyTheme(next);
  showToast(`THEME: ${next.toUpperCase()}`);
}

function saveTopic(id) {
  const saved = new Set(state.saved);
  const nowSaved = !saved.has(id);
  if (nowSaved) saved.add(id); else saved.delete(id);
  state.saved = [...saved];
  storage.set("csp-saved", state.saved);
  render();
  showToast(nowSaved ? "SAVED TO SHELF" : "REMOVED FROM SHELF");
}

/* ==========================================================================
   PAGE RENDERERS
   ========================================================================== */

function renderHome() {
  return `
    <section class="home-hero page-transition" aria-labelledby="home-title">
      <div class="hero-copy">
        <span class="eyebrow">AP Computer Science Principles // Field Guide</span>
        <h1 id="home-title" class="hero-title">Everything connected.<br /><span class="accent">Built to read.</span></h1>
        <p>A comprehensive study guide covering the complete official AP Computer Science Principles course framework: all five Big Ideas and every numbered topic in the College Board's Course and Exam Description, in clean, continuous prose.</p>
        <div class="hero-actions">
          <a class="button" href="#study">Open Study Guide <span aria-hidden="true">→</span></a>
          <a class="button secondary" href="#reference">Course Reference</a>
        </div>
      </div>
      <aside class="hero-signal" aria-label="Guide overview">
        <div class="signal-line"><span>curriculum.scope</span><span>05 Big Ideas · 35 Topics</span></div>
        <div class="signal-line"><span>chapters.total</span><span>${allTopics.length} Official CED Topics</span></div>
        <div class="signal-line"><span>reference.terms</span><span>${glossary.length} Exam Definitions</span></div>
        <div class="signal-line"><span>practice.bank</span><span>${allTopics.length * 3} Exam-Style MCQs</span></div>
        <div class="signal-line"><span>delivery.mode</span><span>Calm Static Reader</span></div>
      </aside>
    </section>

    <section class="section-block page-transition" aria-labelledby="map-title">
      <div class="section-heading">
        <div>
          <span class="terminal-label">Course Map</span>
          <h2 id="map-title">Five big ideas. One connected field.</h2>
        </div>
        <p>Explore concepts in structural sequence. Each chapter provides thorough conceptual explanations, concrete examples, and key multiple-choice distinctions.</p>
      </div>
      <div class="map-grid">
        ${curriculum.map((module) => `
          <a class="map-card" href="#study/module-${module.id}">
            <span class="module-number">${module.number}</span>
            <h3>${escapeHTML(module.title)}</h3>
            <p>${escapeHTML(module.summary)}</p>
            <span class="arrow" aria-hidden="true">→</span>
          </a>
        `).join("")}
      </div>
    </section>

    <section class="section-block page-transition" aria-labelledby="exam-title">
      <div class="section-heading">
        <div>
          <span class="terminal-label">Official Exam Blueprint</span>
          <h2 id="exam-title">One through-course task. One end-of-course exam.</h2>
        </div>
        <p>The AP score combines a classroom performance task with a fully digital end-of-course exam administered in the Bluebook app.</p>
      </div>
      <div class="exam-blueprint">
        <article class="blueprint-card">
          <span class="mini-label">Section I // End-of-Course Multiple Choice</span>
          <h3>70 questions · 120 minutes · 70% of score</h3>
          <ul class="reading-list">
            <li><strong>57 single-select</strong> questions: choose one answer from four options.</li>
            <li><strong>5 single-select</strong> questions preceded by a reading passage about a computing innovation.</li>
            <li><strong>8 multiple-select</strong> questions: choose two answers from four options.</li>
          </ul>
        </article>
        <article class="blueprint-card">
          <span class="mini-label">Section II // Create Performance Task + Written Response</span>
          <h3>30% of score</h3>
          <ul class="reading-list">
            <li><strong>Create performance task:</strong> program code, video, and Personalized Project Reference, completed with 9 hours of in-class time and submitted before exam day.</li>
            <li><strong>2 written-response questions, 60 minutes</strong> on exam day, answered about your own program using your Personalized Project Reference.</li>
            <li><strong>Four prompt categories:</strong> program design, function, and purpose · algorithm development · errors and testing · data and procedural abstraction.</li>
          </ul>
        </article>
      </div>
      <p class="blueprint-foot">Multiple-choice weighting by Big Idea — Creative Development 10–13% · Data 17–22% · Algorithms and Programming 30–35% · Computer Systems and Networks 11–15% · Impact of Computing 21–26%.</p>
    </section>

    <section class="section-block page-transition" aria-labelledby="entry-title">
      <div class="section-heading">
        <div>
          <span class="terminal-label">System Principles</span>
          <h2 id="entry-title">Constructed for disciplined comprehension.</h2>
        </div>
      </div>
      <div class="principles-grid">
        <article class="principle"><span class="mini-label">01 // Deep Reading</span><h3>Uncluttered, continuous study</h3><p>Readable prose with generous typography and high contrast. Learn systems through structured explanations rather than fragmented flashcards.</p></article>
        <article class="principle"><span class="mini-label">02 // Interconnected</span><h3>Context across Big Ideas</h3><p>Every chapter connects directly to related mechanisms: binary encoding links to network packets, lists link to procedural abstraction, and crowdsourcing links to bias.</p></article>
        <article class="principle"><span class="mini-label">03 // Private Review Shelf</span><h3>Quiet, local bookmarking</h3><p>Save concepts locally in your browser for a second pass before exam day. Zero percentages, zero diagnostic streaks, zero distractions.</p></article>
      </div>
    </section>
  `;
}

function renderSidebar(selectedId) {
  const selected = topicById(selectedId);
  const activeModuleId = selected?.module.id || (selectedId?.startsWith("module-") ? selectedId.replace("module-", "") : curriculum[0].id);
  return `
    <aside class="guide-sidebar" aria-label="Course map">
      <div class="sidebar-heading">
        <span>Curriculum Map</span>
        <span class="sidebar-count">${allTopics.length} Chapters</span>
      </div>
      <div class="module-nav">
        ${curriculum.map((module) => `
          <section class="module-nav-group ${activeModuleId === module.id ? "is-active" : ""}">
            <button class="module-nav-title" type="button" data-module-open="${module.id}">
              <span>${module.number}</span>// ${escapeHTML(module.title)}
            </button>
            <div class="topic-nav-list">
              ${module.topics.map((topic) => `
                <button type="button" data-topic-open="${topic.id}" aria-current="${topic.id === selectedId ? "true" : "false"}">
                  <span class="topic-code">${topic.code}</span>${escapeHTML(topic.title)}
                </button>
              `).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    </aside>
  `;
}

function renderModuleOverview(module) {
  return `
    <header class="article-header">
      <div class="article-module">
        <b>Big Idea ${module.number}</b>
        <span>Official CED topics ${module.topics[0].code}–${module.topics[module.topics.length - 1].code}</span>
        <span>//</span>
        <span>${module.weight}</span>
      </div>
      <h1 class="article-title">${escapeHTML(module.title)}</h1>
      <p class="article-deck">${escapeHTML(module.summary)}</p>
      <div class="article-tools">
        <span class="topic-position">${module.topics.length} core chapters in this unit</span>
      </div>
    </header>
    <div class="article-body">
      <div class="article-prose">
        <div class="article-section">
          <h2>Unit Focus & Essential Knowledge</h2>
          <p>${escapeHTML(module.summary)} In the official course framework, this Big Idea accounts for <strong>${module.weight}</strong> of the end-of-course multiple-choice section. ${escapeHTML(module.examNote || "")} Select any topic below to begin reading.</p>
          <ul class="reading-list">
            ${module.topics.map((topic) => `
              <li>
                <strong><a href="#study/${topic.id}">${topic.code} — ${escapeHTML(topic.title)}</a>:</strong>
                ${escapeHTML(topic.summary)}
              </li>
            `).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;
}

function renderTopic(topic) {
  const index = allTopics.findIndex((item) => item.id === topic.id);
  const previous = allTopics[index - 1];
  const next = allTopics[index + 1];
  const saved = state.saved.includes(topic.id);

  // Render flowing, continuous reading prose without artificial kicker clutter
  const contentHTML = topic.sections.map((section) => {
    let html = '<div class="article-section">';
    if (section.heading) {
      html += `<h2>${escapeHTML(section.heading)}</h2>`;
    }
    if (section.text) {
      html += `<p>${escapeHTML(section.text)}</p>`;
    }
    if (section.bullets && section.bullets.length > 0) {
      html += `<ul class="reading-list">${section.bullets.map((b) => `<li>${rich(b)}</li>`).join("")}</ul>`;
    }
    if (section.code) {
      html += `
        <div class="code-window">
          <div class="code-topbar">
            <div class="code-topbar-left">
              <div class="code-topbar-dots"><i></i><i></i><i></i></div>
              <span>${escapeHTML(section.codeLabel || "pseudocode.trace")}</span>
            </div>
            <button class="code-copy-btn" type="button" data-copy-code title="Copy code">[ COPY ]</button>
          </div>
          <pre><code>${escapeHTML(section.code)}</code></pre>
        </div>
      `;
    }
    html += '</div>';
    return html;
  }).join("");

  return `
    <header class="article-header">
      <div class="article-module">
        <b>Topic ${topic.code}</b>
        <span>Big Idea ${topic.module.number}: ${escapeHTML(topic.module.title)}</span>
        <span>//</span>
        <span>${topic.module.weight}</span>
      </div>
      <h1 class="article-title">${escapeHTML(topic.title)}</h1>
      <p class="article-deck">${escapeHTML(topic.summary)}</p>
      <div class="article-tools">
        <span class="topic-position">Topic ${String(index + 1).padStart(2, "0")} of ${allTopics.length} · Official CED Topic ${topic.code}</span>
        <button class="save-button ${saved ? "is-saved" : ""}" type="button" data-save-topic="${topic.id}" aria-pressed="${saved}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.75h12v16.5l-6-3.6-6 3.6V3.75Z"/></svg>
          ${saved ? "Saved to shelf" : "Save for review"}
        </button>
      </div>
    </header>

    <div class="article-body">
      <div class="article-prose">
        ${contentHTML}
      </div>

      <div class="exam-summary-card">
        <h3>Exam Essentials & Key Distinction</h3>
        <ul class="exam-takeaways">
          ${topic.memory.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
        <div class="exam-contrast-box">
          <div class="contrast-col left">
            <strong>${escapeHTML(topic.confusion.leftTitle)}</strong>
            <p>${escapeHTML(topic.confusion.left)}</p>
          </div>
          <div class="contrast-col right">
            <strong>${escapeHTML(topic.confusion.rightTitle)}</strong>
            <p>${escapeHTML(topic.confusion.right)}</p>
          </div>
        </div>
        <div class="article-connections">
          <span>Connected Topics:</span>
          ${topic.related.map((id) => `<button class="connection-chip" type="button" data-topic-open="${id}">${escapeHTML(topicLabel(id))}</button>`).join("")}
        </div>
      </div>

      ${renderPracticeCard(topic.id)}

      <nav class="article-pagination" aria-label="Concept navigation">
        ${previous ? `<a class="page-link" href="#study/${previous.id}"><span>← Previous Topic</span><strong>${escapeHTML(previous.title)}</strong></a>` : "<div></div>"}
        ${next ? `<a class="page-link next" href="#study/${next.id}"><span>Next Topic →</span><strong>${escapeHTML(next.title)}</strong></a>` : "<div></div>"}
      </nav>
    </div>
  `;
}

function renderStudy(target) {
  const validTopic = topicById(target);
  const moduleTarget = target?.startsWith("module-") ? moduleById(target.replace("module-", "")) : null;
  const selectedId = validTopic?.id || (moduleTarget ? target : "collaboration");
  const content = moduleTarget ? renderModuleOverview(moduleTarget) : renderTopic(validTopic || topicById("collaboration"));
  
  // Clean 2-column layout: Sidebar on the left, comfortable reading canvas on the right
  return `
    <div class="guide-layout page-transition">
      ${renderSidebar(selectedId)}
      <article class="guide-article">${content}</article>
    </div>
  `;
}

function renderCreate() {
  return `
    <section class="page-head page-transition" aria-labelledby="create-title">
      <span class="eyebrow">Create Task Companion // Written Response Guide</span>
      <h1 id="create-title" class="page-title">Make something you can explain.</h1>
      <p class="page-intro">A definitive technical manual for the AP CSP Create Performance Task and the exam-day Written Response prompts. Master the exact distinction between purpose and function, the formula for list complexity, procedure parameters, and test execution paths.</p>
    </section>

    <section class="create-grid page-transition" aria-label="Create task components">
      <article class="artifact-card" data-index="01">
        <span class="mini-label">Component 01</span>
        <h2>Program Code</h2>
        <p>An original program with user input, a list managing complexity, and a student-developed procedure (with a parameter) containing sequencing, selection, and iteration. Submitted as a PDF in the AP Digital Portfolio.</p>
      </article>
      <article class="artifact-card" data-index="02">
        <span class="mini-label">Component 02</span>
        <h2>Video</h2>
        <p>One continuous, unedited screen recording — maximum 1 minute, maximum 30 MB, no voice narration — showing input, at least one functionality that uses the list, and output.</p>
      </article>
      <article class="artifact-card" data-index="03">
        <span class="mini-label">Component 03</span>
        <h2>Personalized Project Reference</h2>
        <p>Screenshots of only your list, your full student-developed procedure, and where the list is modified — code only, built in the AP Digital Portfolio and used on exam day to answer the written responses.</p>
      </article>
      <article class="artifact-card" data-index="04">
        <span class="mini-label">Component 04</span>
        <h2>Written Responses</h2>
        <p>Two exam-day questions (60 minutes) with four prompts about your own program: design/function/purpose, algorithm development, errors and testing, and data & procedural abstraction. Worth 30% of the AP score together with the task.</p>
      </article>
    </section>

    <section class="create-layout page-transition">
      <div class="create-content">
        <span class="terminal-label">Submission Structure</span>
        <h2 class="page-title" style="font-size:clamp(1.9rem, 3.8vw, 3.2rem); margin-top:10px">Build for clarity, then extract the evidence.</h2>
        <div class="process">
          ${createSections.map((section) => `
            <article class="process-step">
              <span>${section.number}</span>
              <div>
                <h3>${escapeHTML(section.title)}</h3>
                <p>${escapeHTML(section.bulletText || section.text)}${section.text && section.bulletText ? "</p><p>" + escapeHTML(section.text) : ""}</p>
              </div>
            </article>
          `).join("")}
        </div>

        <div class="article-section" style="margin-top:56px">
          <h2>Written Response 1: Program Design, Function, and Purpose</h2>
          <p>Assesses CRD-2.A–CRD-2.G: describe your program's <em>purpose</em> (the problem it solves or the creative intent — the why), explain how its <em>functionality</em> behaves (the what), identify inputs and outputs, and describe the development process and user-interface design decisions you made.</p>
          <div class="exam-contrast-box" style="margin-top:16px;">
            <div class="contrast-col left">
              <strong>Purpose (The Why)</strong>
              <p>"The purpose is to help high school gardeners track daily soil moisture so they do not overwater their plants." — a problem and an audience, no mechanics.</p>
            </div>
            <div class="contrast-col right">
              <strong>Functionality (The What)</strong>
              <p>"The program takes a moisture reading as input, appends it to a list, compares it to a threshold, and displays a watering alert." — observable code behavior.</p>
            </div>
          </div>
        </div>

        <div class="article-section" style="margin-top:40px">
          <h2>Written Response 2(a): Algorithm Development</h2>
          <p>Assesses CRD-2.B plus the AAP-2 expression, conditional, and iteration objectives: copy your student-developed procedure from the PPR and explain in detail <strong>how it works</strong>, naming what each parameter receives and every decision made inside the algorithm.</p>
          <ul class="reading-list">
            <li><strong>Walk the code in order:</strong> what is initialized first (sequencing), which conditions are tested (selection), what repeats (iteration: REPEAT n TIMES, REPEAT UNTIL, or FOR EACH).</li>
            <li><strong>Evaluate as you go:</strong> state what relational and logical expressions evaluate to on a concrete example.</li>
            <li><strong>Explain the outcome:</strong> what the algorithm returns or displays, and how other parts of the program call it.</li>
          </ul>
        </div>

        <div class="article-section" style="margin-top:40px">
          <h2>Written Response 2(b): Errors and Testing</h2>
          <p>Assesses CRD-2.I and CRD-2.J: identify and correct a specific error, and describe testing with defined inputs and expected outputs.</p>
          <ul class="reading-list">
            <li><strong>The error:</strong> name a real error you encountered (syntax, run-time, or logic), what caused it, and the exact edit that fixed it.</li>
            <li><strong>The tests:</strong> describe two calls with different arguments that take different paths — state the argument, the condition evaluated, the expected output, and the actual output. Example: <code>checkWater(15)</code> → <code>15 &lt; 20</code> is true → warning banner displayed; <code>checkWater(45)</code> → <code>45 &lt; 20</code> is false → healthy status displayed.</li>
          </ul>
        </div>

        <div class="article-section" style="margin-top:40px">
          <h2>Written Response 2(c): Data and Procedural Abstraction</h2>
          <p>Assesses AAP-1.D, AAP-2.O, and AAP-3.B: name your list, state what data it stores, and explain how the program would be written <strong>without</strong> it — then explain how your procedure (procedural abstraction) manages complexity.</p>
          <div class="exam-summary-card" style="margin-top:16px;">
            <h3>The Essential "Without The List" Answer Formula</h3>
            <p style="color:var(--ink-soft); font-size:14.5px; line-height:1.75;">
              <strong>Never say:</strong> <em>"Without the list the program wouldn't work."</em> (Earns no credit.)<br />
              <strong>Always explain:</strong> <em>"Without the list <code>plantNames</code>, I would have had to declare 50 individual variables (<code>plant1</code>, <code>plant2</code>, ..., <code>plant50</code>). I could not use a <code>FOR EACH</code> loop to traverse them, and each new plant would require duplicating code instead of appending one element."</em>
            </p>
          </div>
          <p style="margin-top:14px;">For the procedural half: identify the procedure by name and explain how its interface (name, parameters, return value) lets other code call it without knowing its internal steps — reducing duplication and easing maintenance.</p>
        </div>
      </div>

      <aside class="create-aside" aria-label="Submission checklist">
        <span class="terminal-label">Submission Checklist</span>
        <h2>Final Verification</h2>
        <ul class="checklist">
          <li>Program runs end-to-end without errors; every submitted line is your own or attributed.</li>
          <li>At least one list manages program complexity and stores multiple elements.</li>
          <li>Student-developed procedure takes at least one parameter.</li>
          <li>Procedure contains sequencing, selection, and iteration.</li>
          <li>Video: single continuous take, under 1 minute, under 30 MB, no narration.</li>
          <li>Video shows input, list-based functionality, and output.</li>
          <li>PPR contains code only — no written explanations anywhere.</li>
          <li>PPR includes the list, the full procedure, and list add/remove locations.</li>
        </ul>
      </aside>
    </section>
  `;
}

function renderReference() {
  return `
    <section class="page-head page-transition" aria-labelledby="ref-title">
      <span class="eyebrow">Technical Reference Desk</span>
      <h1 id="ref-title" class="page-title">Authoritative course specifications.</h1>
      <p class="page-intro">Exam-day reference material: the robot grid commands, the official exam pseudocode, the Internet protocol stack, binary capacity limits, and the full course glossary.</p>
    </section>

    <div class="reference-layout page-transition">
      <nav class="reference-nav" aria-label="Reference sections">
        <a href="#exam-day">Exam-Day Facts</a>
        <a href="#robot-grid">Robot Grid Spec</a>
        <a href="#pseudocode">Exam Pseudocode</a>
        <a href="#network-stack">Network Protocols</a>
        <a href="#binary">Binary Signals</a>
        <a href="#glossary">Glossary Index</a>
      </nav>

      <div class="reference-content">
        <section class="reference-section" id="exam-day">
          <span class="terminal-label">Reference Sheet 00</span>
          <h2>Exam-Day Facts</h2>
          <p>The assessment combines a through-course performance task with a fully digital end-of-course exam in the Bluebook app.</p>
          <div class="exam-blueprint" style="margin-top:18px;">
            <article class="blueprint-card">
              <span class="mini-label">Section I // Multiple Choice</span>
              <h3>70 questions · 120 minutes · 70% of score</h3>
              <ul class="reading-list">
                <li>57 single-select questions (one answer of four).</li>
                <li>5 single-select questions tied to a reading passage about a computing innovation.</li>
                <li>8 multiple-select questions (two answers of four).</li>
              </ul>
            </article>
            <article class="blueprint-card">
              <span class="mini-label">Section II // Create Task + Written Response</span>
              <h3>30% of score</h3>
              <ul class="reading-list">
                <li>Create performance task: code, video, and PPR — 9 hours in class, submitted before exam day.</li>
                <li>Two written-response questions, 60 minutes on exam day, answered with your PPR in hand.</li>
                <li>Four prompt categories: design/function/purpose · algorithm development · errors and testing · data and procedural abstraction.</li>
              </ul>
            </article>
          </div>
        </section>

        <section class="reference-section" id="robot-grid">
          <span class="terminal-label">Reference Sheet 01</span>
          <h2>AP CSP Robot Grid Reference</h2>
          <p>The College Board exam frequently tests algorithmic spatial tracing with a robot situated on an $n \times n$ grid. The robot faces a direction (indicated by an arrow $\blacktriangle, \blacktriangleright, \blacktriangledown, \blacktriangleleft$) and moves one square at a time.</p>
          
          <div class="robot-grid-spec">
            <article class="robot-grid-card">
              <h4>MOVE_FORWARD()</h4>
              <p>Moves the robot one square forward in the direction it is currently facing. If movement would cause the robot to leave the grid or hit a black obstacle square, the robot halts with a run-time error.</p>
              <div class="robot-grid-visual">Facing ▲: (x, y) → (x, y-1)\nFacing ▶: (x, y) → (x+1, y)\nFacing ▼: (x, y) → (x, y+1)\nFacing ◀: (x, y) → (x-1, y)</div>
            </article>
            <article class="robot-grid-card">
              <h4>ROTATE_RIGHT() & ROTATE_LEFT()</h4>
              <p>Rotates the robot 90 degrees in place without changing its grid square position. Rotating right 4 times returns the robot to its original orientation.</p>
              <div class="robot-grid-visual">ROTATE_RIGHT(): ▲ → ▶ → ▼ → ◀ → ▲\nROTATE_LEFT():  ▲ → ◀ → ▼ → ▶ → ▲</div>
            </article>
            <article class="robot-grid-card">
              <h4>CAN_MOVE(direction)</h4>
              <p>Evaluates to true if there is an open, unblocked square immediately adjacent to the robot in the specified relative direction (<code>forward</code>, <code>left</code>, <code>right</code>, or <code>backward</code>).</p>
              <div class="robot-grid-visual">IF (CAN_MOVE(forward)) {\n    MOVE_FORWARD()\n} ELSE {\n    ROTATE_RIGHT()\n}</div>
            </article>
            <article class="robot-grid-card">
              <h4>Standard Boundary-Check Loop</h4>
              <p>A universal algorithm pattern used to traverse a corridor until hitting a wall.</p>
              <div class="robot-grid-visual">REPEAT UNTIL (NOT CAN_MOVE(forward)) {\n    MOVE_FORWARD()\n}</div>
            </article>
          </div>
        </section>

        <section class="reference-section" id="pseudocode">
          <span class="terminal-label">Reference Sheet 02</span>
          <h2>Official AP CSP Exam Pseudocode Notation</h2>
          <p>The AP Exam uses language-independent reference pseudocode. Key operators and built-in procedures include:</p>
          
          <div class="reference-cards">
            <article class="reference-card">
              <h3>Variable Assignment & Display</h3>
              <p>Stores values in variables and outputs results to the screen.</p>
              <div class="code-window">
                <pre><code>a ← expression      // Evaluate expression, store into a\nDISPLAY(expression) // Outputs value followed by space</code></pre>
              </div>
            </article>
            <article class="reference-card">
              <h3>Arithmetic & Remainder</h3>
              <p>Standard math operations plus integer remainder modulo.</p>
              <div class="code-window">
                <pre><code>+ , - , * , /       // Basic arithmetic\na MOD b             // Remainder after integer division</code></pre>
              </div>
            </article>
            <article class="reference-card">
              <h3>Relational & Boolean Logic</h3>
              <p>Comparisons and compound logical conditions.</p>
              <div class="code-window">
                <pre><code>= , ≠ , > , < , ≥ , ≤ // Relational comparisons\nNOT , AND , OR        // Boolean logical operators</code></pre>
              </div>
            </article>
            <article class="reference-card">
              <h3>List Primitives (1-Based)</h3>
              <p>Dynamic ordered collections with 1-based indexing.</p>
              <div class="code-window">
                <pre><code>aList[i]                  // Access element at index i\nINSERT(aList, i, value)   // Insert value at index i\nAPPEND(aList, value)      // Append value at end\nREMOVE(aList, i)          // Remove item at index i\nLENGTH(aList)             // Return total item count</code></pre>
              </div>
            </article>
            <article class="reference-card">
              <h3>String Procedures</h3>
              <p>Text handling with 1-based character positions.</p>
              <div class="code-window">
                <pre><code>len(str)                   // Character count, spaces included\nconcat(str1, str2)         // Join two strings end to end\nsubstring(str, start, len) // Segment from start, length chars</code></pre>
              </div>
            </article>
            <article class="reference-card">
              <h3>Procedures & Randomness</h3>
              <p>Defining, calling, and generating random integers.</p>
              <div class="code-window">
                <pre><code>PROCEDURE name(param1, param2) {
    RETURN expression     // optional
}
name(arg1, arg2)          // call; value replaces the call
RANDOM(a, b)              // integer a to b, INCLUSIVE</code></pre>
              </div>
            </article>
          </div>
        </section>

        <section class="reference-section" id="network-stack">
          <span class="terminal-label">Reference Sheet 03</span>
          <h2>The 4-Layer Network Protocol Stack</h2>
          <p>The Internet relies on standard protocol layers, with higher layers providing abstractions for user applications and lower layers transmitting physical bits.</p>
          
          <div class="terminal-stack">
            <div class="stack-layer">
              <span class="stack-layer-label">Layer 4: Application</span>
              <div class="stack-layer-body">
                <strong>HTTP, HTTPS, DNS, SMTP</strong>
                <p>Formats user requests into web data, domain name resolutions, and encrypted TLS envelopes. Operates purely at the software application level.</p>
              </div>
            </div>
            <div class="stack-layer">
              <span class="stack-layer-label">Layer 3: Transport</span>
              <div class="stack-layer-body">
                <strong>TCP (Transmission Control Protocol) vs UDP (User Datagram Protocol)</strong>
                <p>TCP guarantees reliable, ordered packet delivery with error-checking retransmissions. UDP prioritizes low latency speed without connection handshakes for real-time video/gaming.</p>
              </div>
            </div>
            <div class="stack-layer">
              <span class="stack-layer-label">Layer 2: Internet</span>
              <div class="stack-layer-body">
                <strong>IP (Internet Protocol: IPv4 & IPv6)</strong>
                <p>Assigns logical addresses and encapsulates packets with source and destination IP addresses so routers can forward packets across networks.</p>
              </div>
            </div>
            <div class="stack-layer">
              <span class="stack-layer-label">Layer 1: Network Access</span>
              <div class="stack-layer-body">
                <strong>Ethernet, Wi-Fi (802.11), Fiber Optic Cables, Radio</strong>
                <p>Transmits raw electrical voltages, light pulses, or radio waves across physical transmission media between adjacent hardware devices.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="reference-section" id="binary">
          <span class="terminal-label">Reference Sheet 04</span>
          <h2>Binary Capacity & Data Limits</h2>
          <p>Key powers of two and hardware boundary limits tested on the exam.</p>
          
          <div class="binary-signals">
            <article class="binary-signal-card">
              <div class="signal-head"><span>1 Byte (8 Bits)</span><span>2⁸ = 256 Permutations</span></div>
              <p>Stores values from 0 to 255 unsigned (or -128 to +127 in two's complement signed notation). Standard unit for ASCII characters.</p>
            </article>
            <article class="binary-signal-card">
              <div class="signal-head"><span>16 Bits (2 Bytes)</span><span>2¹⁶ = 65,536 Permutations</span></div>
              <p>Stores values from 0 to 65,535. Standard range for TCP and UDP network port numbers (ports 0 to 65,535).</p>
            </article>
            <article class="binary-signal-card">
              <div class="signal-head"><span>32 Bits (4 Bytes)</span><span>2³² ≈ 4.29 Billion</span></div>
              <p>Total address space of IPv4 (4,294,967,296 addresses). Exhausted due to global internet growth.</p>
            </article>
            <article class="binary-signal-card">
              <div class="signal-head"><span>128 Bits (16 Bytes)</span><span>2¹²⁸ ≈ 3.4 × 10³⁸</span></div>
              <p>Total address space of IPv6. An astronomically vast pool of unique addresses preventing address exhaustion.</p>
            </article>
          </div>
        </section>

        <section class="reference-section" id="glossary">
          <span class="terminal-label">Reference Sheet 05</span>
          <h2>AP CSP Glossary Index (${glossary.length} Terms)</h2>
          <p>Authoritative College Board definitions for key terms across all five Big Ideas.</p>
          
          <input class="glossary-search" type="search" placeholder="Type to filter terms (e.g. 'protocol', 'binary', 'lossless')..." data-glossary-filter />
          
          <dl class="glossary-list" data-glossary-list>
            ${glossary.map(([term, def]) => `
              <div class="glossary-item" data-term="${escapeHTML(term.toLowerCase())}">
                <dt>${escapeHTML(term)}</dt>
                <dd>${escapeHTML(def)}</dd>
              </div>
            `).join("")}
          </dl>
        </section>
      </div>
    </div>
  `;
}

function renderReview() {
  const savedTopics = allTopics.filter((topic) => state.saved.includes(topic.id));
  return `
    <section class="page-head page-transition" aria-labelledby="review-title">
      <span class="eyebrow">Personal Study Shelf</span>
      <h1 id="review-title" class="page-title">Quiet review shelf.</h1>
      <p class="page-intro">Chapters you have bookmarked for a second pass before the AP exam. No percentage scores, no countdown timers, no pressure—just an unadorned reading list.</p>
    </section>

    <div class="review-layout page-transition">
      <div class="review-content">
        <h2>Your Saved Chapters (${savedTopics.length})</h2>
        ${savedTopics.length === 0 ? `
          <p style="margin-top:20px; color:var(--ink-soft);">You have not saved any chapters to your shelf yet. Click <strong>“Save for review”</strong> at the top of any study guide chapter to bookmark it here.</p>
          <div style="margin-top:24px;">
            <a class="button" href="#study">Browse Study Guide</a>
          </div>
        ` : `
          <div class="article-prose" style="margin-top:24px;">
            <ul class="reading-list">
              ${savedTopics.map((topic) => `
                <li>
                  <strong><a href="#study/${topic.id}">${escapeHTML(topic.title)}</a></strong> (Big Idea ${topic.module.number}: ${escapeHTML(topic.module.title)})<br />
                  <span style="color:var(--ink-soft); font-size:14.5px;">${escapeHTML(topic.summary)}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        `}
      </div>

      <aside class="review-rail" aria-label="Study rhythm recommendations">
        <div class="saved-panel">
          <span class="terminal-label">Study Rhythm</span>
          <h2>Exam Prep Strategy</h2>
          <div class="review-rhythm">
            <div class="rhythm-card">
              <span>Phase 1</span>
              <div>
                <h3>Master Algorithms</h3>
                <p>Big Idea 3 accounts for 30–35% of the exam. Trace lists, loops, and boolean logic by hand.</p>
              </div>
            </div>
            <div class="rhythm-card">
              <span>Phase 2</span>
              <div>
                <h3>Check Network Protocols</h3>
                <p>Review packet switching, TCP vs UDP, IP routing, and asymmetric encryption.</p>
              </div>
            </div>
            <div class="rhythm-card">
              <span>Phase 3</span>
              <div>
                <h3>Audit Create Task</h3>
                <p>Verify your list complexity explanation ("without the list") and procedure parameter tracing.</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  `;
}

/* ==========================================================================
   PRACTICE QUESTION ENGINE — 3 exam-style MCQs per topic (105 total)
   Single-select: one correct answer of four. Multiple-select: exactly two
   of four, matching the exam's multiple-select format. Answers lock in and
   reveal a teaching explanation; selections persist in localStorage.
   ========================================================================== */

// `questions` is populated by questions-a.js … questions-d.js, loaded before app.js.
if (typeof questions === "undefined") {
  window.questions = [];
}

function questionsForTopic(topicId) {
  return questions.filter((q) => q.topic === topicId);
}

function renderPracticeCard(topicId) {
  const items = questionsForTopic(topicId);
  if (items.length === 0) return "";
  const answerKey = state.practiceAnswers[topicId] || {};
  const answered = items.filter((_, i) => {
    const pick = answerKey[i];
    return Array.isArray(pick) && pick.length >= (items[i].multiSelect ? 2 : 1);
  }).length;
  const correctCount = items.filter((q, i) => {
    const pick = answerKey[i];
    return Array.isArray(pick) && pick.length >= (q.multiSelect ? 2 : 1) && q.correct.join(",") === [...pick].sort().join(",");
  }).length;

  const scoreLine = answered === 0
    ? "Three exam-style questions. Choose an answer to reveal the reasoning — selections are saved on this device."
    : `<span class=\"practice-score-correct\">${correctCount} correct</span> · <span class=\"practice-score-wrong\">${answered - correctCount} incorrect</span> — reset to retry.`;

  const cardsHTML = items.map((q, qi) => {
    const needed = q.multiSelect ? 2 : 1;
    const pick = answerKey[qi];
    const revealed = Array.isArray(pick) && pick.length >= needed;
    const choiceBtns = q.choices.map((choice, ci) => {
      let classes = "practice-choice";
      let marker = "○";
      if (revealed) {
        if (q.correct.includes(ci)) { classes += " is-correct"; marker = "✓"; }
        else if (pick.includes(ci)) { classes += " is-wrong"; marker = "✗"; }
        else { classes += " is-dim"; }
      } else if (Array.isArray(pick) && pick.includes(ci)) {
        classes += " is-picked";
        marker = "●";
      }
      return `<button type="button" class="${classes}" data-practice-choice="${topicId}|${qi}|${ci}" ${revealed ? "disabled" : ""}>
        <span class="choice-marker" aria-hidden="true">${marker}</span>
        <span class="choice-label">${escapeHTML(choice)}</span>
      </button>`;
    }).join("");

    const isCorrect = revealed && q.correct.join(",") === [...pick].sort().join(",");
    const feedback = revealed ? `
      <div class="practice-feedback ${isCorrect ? "is-correct" : "is-wrong"}" data-practice-focus="${topicId}|${qi}">
        <strong>${isCorrect ? "CORRECT" : (q.multiSelect ? "INCORRECT — OR INCOMPLETE SELECTION" : "INCORRECT")}</strong>
        <p>${escapeHTML(q.explanation)}</p>
      </div>` : "";

    return `
      <div class="practice-card${revealed ? (isCorrect ? " is-answered is-pass" : " is-answered is-fail") : ""}">
        <div class="practice-card-head">
          <span class="practice-qnum">Q${qi + 1} / ${items.length}</span>
          <span class="practice-format">${q.multiSelect ? "MULTIPLE SELECT — CHOOSE TWO" : "SINGLE SELECT — CHOOSE ONE"}</span>
        </div>
        <p class="practice-prompt">${escapeHTML(q.prompt)}</p>
        <div class="practice-choices">${choiceBtns}</div>
        ${feedback}
      </div>`;
  }).join("");

  return `
    <section class="practice-section" aria-label="Practice questions for this topic">
      <div class="practice-head">
        <div>
          <h2>Exam-Style Practice // 3 Questions</h2>
          <p>${scoreLine}</p>
        </div>
        <button class="practice-reset" type="button" data-practice-reset="${topicId}">[ RESET ]</button>
      </div>
      ${cardsHTML}
    </section>`;
}

// Repaint just the practice section of a topic page in place. Avoids the global
// render() (which scrolls to top) so answering a question never moves the page.
function refreshPracticeSection(topicId) {
  const section = document.querySelector(".practice-section");
  if (!section) return;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = renderPracticeCard(topicId).trim();
  const next = wrapper.firstElementChild;
  if (!next) return;
  section.replaceWith(next);
  bindPracticeEvents();
}

function bindPracticeEvents() {
  document.querySelectorAll("[data-practice-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [topicId, qiRaw, ciRaw] = btn.dataset.practiceChoice.split("|");
      const qi = Number(qiRaw);
      const q = questionsForTopic(topicId)[qi];
      if (!q) return;
      if (!state.practiceAnswers[topicId]) state.practiceAnswers[topicId] = {};
      const key = state.practiceAnswers[topicId];
      const current = key[qi] || [];
      const needed = q.multiSelect ? 2 : 1;
      if (current.length >= needed || current.includes(Number(ciRaw))) return;
      const next = [...current, Number(ciRaw)];
      if (next.length < needed) {
        key[qi] = next; // first pick of a multiple-select: wait for the second
        btn.classList.add("is-picked");
        return;
      }
      key[qi] = next;
      storage.set("csp-practice", state.practiceAnswers);
      // Repaint only the practice section in place — no global render(), so the
      // page never jumps to top and the reader's scroll position is preserved.
      refreshPracticeSection(topicId);
      requestAnimationFrame(() => {
        const focus = document.querySelector(`[data-practice-focus="${topicId}|${qi}"]`);
        if (!focus) return;
        const rect = focus.getBoundingClientRect();
        const visible = rect.top >= 0 && rect.bottom <= window.innerHeight;
        if (!visible) focus.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    });
  });

  document.querySelectorAll("[data-practice-reset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topicId = btn.dataset.practiceReset;
      delete state.practiceAnswers[topicId];
      storage.set("csp-practice", state.practiceAnswers);
      refreshPracticeSection(topicId);
    });
  });
}

function renderPracticePage() {
  const counts = allTopics.map((t) => ({
    topic: t,
    answered: (state.practiceAnswers[t.id] || {}) ? Object.values(state.practiceAnswers[t.id] || {}).filter((p) => Array.isArray(p) && p.length > 0).length : 0
  }));
  const totalQuestions = allTopics.length * 3;
  const totalAnswered = counts.reduce((sum, c) => sum + c.answered, 0);

  const modulesHTML = curriculum.map((module) => {
    const topics = allTopics.filter((t) => t.module.id === module.id);
    return `
      <div class="practice-module">
        <div class="practice-module-head">
          <h3><span class="topic-code">BI ${module.number}</span>${escapeHTML(module.title)}</h3>
        </div>
        <div class="practice-module-topics">
          ${topics.map((t) => {
            const done = Object.values(state.practiceAnswers[t.id] || {}).filter((p) => Array.isArray(p) && p.length > 0).length;
            return `<button type="button" class="practice-topic-row" data-topic-open="${t.id}">
              <span class="topic-code">${t.code}</span>
              <span class="practice-topic-name">${escapeHTML(t.title)}</span>
              <span class="practice-topic-progress ${done === 3 ? "is-done" : done > 0 ? "is-started" : ""}">${done}/3</span>
            </button>`;
          }).join("")}
        </div>
      </div>`;
  }).join("");

  return `
    <section class="page-head page-transition" aria-labelledby="practice-title">
      <span class="eyebrow">Retrieval Practice // Question Bank</span>
      <h1 id="practice-title" class="page-title">Drill the exam, topic by topic.</h1>
      <p class="page-intro">Three exam-style questions for every official CED topic — ${totalQuestions} total, including multiple-select items in the exact format of the end-of-course exam. Choose an answer and the explanation teaches the reasoning; wrong answers are the ones that raise your score.</p>
      <div class="practice-scorebar" aria-label="Overall practice progress">
        <div class="scorebar-track"><div class="scorebar-fill" style="width:${Math.round((totalAnswered / totalQuestions) * 100)}%"></div></div>
        <span>${totalAnswered} / ${totalQuestions} questions attempted</span>
      </div>
    </section>
    <section class="practice-directory page-transition" aria-label="Practice topics by Big Idea">
      ${modulesHTML}
    </section>`;
}

/* ==========================================================================
   ROUTING & APPLICATION CONTROLLER
   ========================================================================== */

function render() {
  const { page, target } = parseRoute();
  
  if (page === "home") main.innerHTML = renderHome();
  else if (page === "study") main.innerHTML = renderStudy(target);
  else if (page === "create") main.innerHTML = renderCreate();
  else if (page === "reference") main.innerHTML = renderReference();
  else if (page === "review") main.innerHTML = renderReview();
  else if (page === "practice") main.innerHTML = renderPracticePage();

  // Update TTY ribbon path indicator with a typewriter effect
  const ttyPath = document.querySelector("[data-tty-path]");
  if (ttyPath) {
    if (page === "home") ttyPath.textContent = "ap-csp:~$ cat /root/FIELD_GUIDE.md";
    else if (page === "study") ttyPath.textContent = target ? `ap-csp:~$ cat /curriculum/${target}.md` : "ap-csp:~$ ls -la /curriculum/";
    else if (page === "create") ttyPath.textContent = "ap-csp:~$ man create-performance-task";
    else if (page === "reference") ttyPath.textContent = "ap-csp:~$ cat /etc/ap-csp-reference.conf";
    else if (page === "review") ttyPath.textContent = "ap-csp:~$ cat ~/.review_shelf.txt";
    else if (page === "practice") ttyPath.textContent = "ap-csp:~$ drill --all --explain";
  }

  // Update nav link active state
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active = link.dataset.nav === page;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  attachPageEvents();
  requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
}

function attachPageEvents() {
  // Smooth scroll for in-page anchors without resetting the route hash
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (href.startsWith("#") && !href.includes("/") && href.length > 1) {
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  });

  // Code window copy buttons
  document.querySelectorAll("[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const codeBlock = btn.closest(".code-window")?.querySelector("code");
      if (codeBlock) {
        try {
          await navigator.clipboard.writeText(codeBlock.innerText);
          btn.textContent = "[ COPIED! ]";
          showToast("CODE COPIED TO CLIPBOARD");
          setTimeout(() => { btn.textContent = "[ COPY ]"; }, 2000);
        } catch (err) {
          showToast("COPY FAILED");
        }
      }
    });
  });

  // Module sidebar toggles
  document.querySelectorAll("[data-module-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const moduleId = btn.dataset.moduleOpen;
      setRoute("study", `module-${moduleId}`);
    });
  });

  // Topic open buttons
  document.querySelectorAll("[data-topic-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topicId = btn.dataset.topicOpen;
      setRoute("study", topicId);
    });
  });

  // Save topic buttons
  document.querySelectorAll("[data-save-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      saveTopic(btn.dataset.saveTopic);
    });
  });

  bindPracticeEvents();

  // Glossary real-time search filter
  const glossaryFilter = document.querySelector("[data-glossary-filter]");
  if (glossaryFilter) {
    glossaryFilter.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll(".glossary-item").forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(q) ? "" : "none";
      });
    });
  }
}

/* ==========================================================================
   GLOBAL SEARCH DIALOG & KEYBOARD SHORTCUTS
   ========================================================================== */

function openSearch() {
  if (!dialog) return;
  dialog.showModal();
  searchInput.value = "";
  updateSearch("");
  setTimeout(() => searchInput.focus(), 50);
}

function updateSearch(query = "") {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.innerHTML = `<div class="empty-search">Type keywords like <em>“lists”</em>, <em>“binary”</em>, <em>“tcp”</em>, or <em>“privacy”</em></div>`;
    return;
  }

  const topicMatches = allTopics.filter((t) =>
    t.title.toLowerCase().includes(q) ||
    t.summary.toLowerCase().includes(q) ||
    t.sections.some((s) => s.text?.toLowerCase().includes(q) || s.heading?.toLowerCase().includes(q))
  ).slice(0, 6).map((t) => ({
    title: t.title,
    subtitle: `Big Idea ${t.module.number}: ${t.module.title}`,
    action: () => { dialog.close(); setRoute("study", t.id); }
  }));

  const glossaryMatches = glossary.filter(([term, def]) =>
    term.toLowerCase().includes(q) || def.toLowerCase().includes(q)
  ).slice(0, 4).map(([term, def]) => ({
    title: `Glossary: ${term}`,
    subtitle: def,
    action: () => { dialog.close(); setRoute("reference"); }
  }));

  const matches = [...topicMatches, ...glossaryMatches];
  if (matches.length === 0) {
    searchResults.innerHTML = `<div class="empty-search">No results found for “${escapeHTML(query)}”.</div>`;
    return;
  }

  state.selectedSearch = 0;
  searchResults.innerHTML = matches.map((m, idx) => `
    <div class="search-result" data-search-index="${idx}" aria-selected="${idx === 0}">
      <strong>${escapeHTML(m.title)}</strong>
      <p>${escapeHTML(m.subtitle)}</p>
    </div>
  `).join("");

  document.querySelectorAll(".search-result").forEach((el, idx) => {
    el.addEventListener("click", () => matches[idx].action());
  });
}

function setSelectedSearch(idx) {
  const items = document.querySelectorAll(".search-result");
  if (!items.length) return;
  state.selectedSearch = (idx + items.length) % items.length;
  items.forEach((item, i) => {
    item.setAttribute("aria-selected", i === state.selectedSearch);
    if (i === state.selectedSearch) item.scrollIntoView({ block: "nearest" });
  });
}

function chooseSearch(idx) {
  const items = document.querySelectorAll(".search-result");
  if (items[idx]) items[idx].click();
}

// Event Listeners
document.querySelectorAll("[data-open-search]").forEach((btn) => btn.addEventListener("click", openSearch));
document.querySelectorAll("[data-close-search]").forEach((btn) => btn.addEventListener("click", () => dialog.close()));
document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.addEventListener("click", cycleTheme));

document.querySelector("[data-mobile-menu]")?.addEventListener("click", (event) => {
  const nav = document.querySelector(".primary-nav");
  const open = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", open);
  event.currentTarget.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".primary-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".primary-nav").classList.remove("is-open");
  const button = document.querySelector("[data-mobile-menu]");
  if (button) {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open navigation");
  }
}));

searchInput?.addEventListener("input", () => updateSearch(searchInput.value));
searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") { event.preventDefault(); setSelectedSearch(state.selectedSearch + 1); }
  if (event.key === "ArrowUp") { event.preventDefault(); setSelectedSearch(state.selectedSearch - 1); }
  if (event.key === "Enter") { event.preventDefault(); chooseSearch(state.selectedSearch); }
});

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement?.tagName;
  if (event.key === "/" && !dialog?.open && tag !== "INPUT" && tag !== "TEXTAREA") {
    event.preventDefault();
    openSearch();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }
});

dialog?.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
window.addEventListener("hashchange", render);

// Initialization
applyTheme(state.theme);
if (!location.hash) location.hash = "#home";
render();
