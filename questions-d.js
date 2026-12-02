window.questions = window.questions || [];

/* ==========================================================================
   AP CSP FIELD GUIDE — PRACTICE QUESTION BANK (PART 4)
   Big Ideas 4–5: topics 4.1–4.3 and 5.1–5.6. Three AP-style items per topic.
   ========================================================================== */

questions.push(
  {
    topic: "internet",
    prompt: "A photo is sent across the Internet. How does the network transmit it?",
    choices: [
      "As one continuous stream reserved end-to-end for the transfer",
      "As a single large packet that travels one fixed route",
      "As many packets, each carrying payload and header information, that may travel different routes and are reassembled on arrival",
      "As a copy of the file delivered simultaneously over every route on the Internet"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Packet switching splits data into packets — payload plus header (addressing, sequencing). Packets travel independently across possibly different routes via routers, and the destination reassembles them. No dedicated circuit exists."
  },
  {
    topic: "internet",
    prompt: "A video-calling app tolerates an occasional glitchy frame but needs low delay. A file-transfer app cannot tolerate any missing data but can wait. Which protocol fits each?",
    choices: [
      "Video: TCP; File transfer: UDP",
      "Video: UDP; File transfer: TCP",
      "Both: TCP, because TCP is always the correct choice",
      "Both: UDP, because UDP is always faster"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "TCP guarantees ordered, complete delivery (retransmits losses) — right for files. UDP sends without handshakes or retransmission, favoring speed and tolerating small losses — right for live video."
  },
  {
    topic: "internet",
    prompt: "Which TWO statements about the layers of Internet protocols are correct?",
    choices: [
      "The transport layer includes TCP and UDP, which manage end-to-end delivery of packets",
      "The application layer physically transmits electrical signals over cables",
      "The Internet layer (IP) handles logical addressing so packets can be routed between networks",
      "Each layer exists in isolation and provides no services to other layers"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Layers form a stack, each serving the layer above: application (HTTP, DNS) → transport (TCP/UDP) → internet (IP addressing/routing) → network access (physical transmission). Physical signaling belongs to the bottom layer, not the application layer."
  },
  {
    topic: "fault-tolerance",
    prompt: "In the diagram, nodes A and D communicate only through the links shown. When does this network FAIL to deliver a message from A to D?\n\nA —— B —— D\n|          |\n+—— C ——+\n\n(A connects to B and C; B connects to A and D; C connects to A and D; D connects to B and C.)",
    choices: [
      "Only when both B and C fail simultaneously",
      "When either B or C alone fails",
      "When any single router fails, including A or D",
      "The network can never fail, because it contains redundancy"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Two independent paths exist: A–B–D and A–C–D. If B fails, traffic reroutes through C, and vice versa. Only the simultaneous failure of both B and C disconnects A from D. (If A or D itself fails, no network can help — the endpoint is down.)"
  },
  {
    topic: "fault-tolerance",
    prompt: "A network currently has a single path: A — C — B. Which addition best increases fault tolerance between A and B?",
    choices: [
      "Adding a second, faster link along the same A — C — B path",
      "Adding a direct link between A and B that does not pass through C",
      "Replacing the existing link between A and C with a newer cable",
      "Increasing the bandwidth of the link between C and B"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Fault tolerance requires REDUNDANT, independent paths. As long as every route passes through C, node C remains a single point of failure. Only a C-bypassing route removes it. Speed and bandwidth improvements do not add redundancy."
  },
  {
    topic: "fault-tolerance",
    prompt: "Which TWO claims about fault tolerance on the Internet are accurate?",
    choices: [
      "Redundant pathways allow traffic to be rerouted around failed components",
      "Fault tolerance guarantees the Internet can never experience any outage",
      "Dynamic routing protocols can redirect packets without human intervention",
      "Redundancy is free: adding backup paths has no associated cost"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Redundancy plus automatic rerouting is exactly how the Internet tolerates component failures. But redundancy reduces rather than eliminates risk (large-scale outages still occur), and extra paths cost money and complexity."
  },
  {
    topic: "parallel-distributed",
    prompt: "A sequential program finishes in 60 seconds. A parallel version using 4 processors finishes in 20 seconds. What is the speedup?",
    choices: [
      "2",
      "3",
      "4",
      "20"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Speedup = sequential time ÷ parallel time = 60 ÷ 20 = 3. (Efficiency would be 3 ÷ 4 processors = 75% — less than perfect because of dependencies and coordination overhead.)"
  },
  {
    topic: "parallel-distributed",
    prompt: "Which TWO statements correctly distinguish parallel from distributed computing?",
    choices: [
      "Parallel computing uses multiple processors within one computer",
      "Distributed computing requires all computers to share the same physical memory",
      "Distributed computing coordinates separate networked computers by passing messages",
      "Parallel computing cannot execute more than one task at a time"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Parallel = many cores, one machine, shared memory. Distributed = many autonomous machines connected by a network, coordinating via messages (which also grants fault tolerance — work can shift when a machine fails). Parallel computing is defined by simultaneous execution, the opposite of choice D."
  },
  {
    topic: "parallel-distributed",
    prompt: "A task has three independent parts (10 s each) and one final part (5 s) that needs all three finished first. On a 3-processor parallel machine, what is the minimum completion time?",
    choices: [
      "10 seconds",
      "15 seconds",
      "30 seconds",
      "35 seconds"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The three 10-second parts run simultaneously on three cores (10 s total); the dependent 5-second part must wait, then runs: 10 + 5 = 15 s. Dependencies — not processor count — bound the speedup here."
  },
  {
    topic: "beneficial-harmful-effects",
    prompt: "A navigation app reroutes drivers around congestion, and traffic on quiet residential streets increases sharply. Which analysis is most complete?",
    choices: [
      "The app is harmful and should be removed",
      "The app's effect is purely beneficial for everyone",
      "The app has a benefit (faster main routes) and an unintended harm (cut-through traffic affecting residents) — effects that differ across groups",
      "The harm shows the app contains a logic error"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Computing innovations have both beneficial and harmful effects, and effects differ across stakeholders: commuters gain, residents bear costs. Naming both sides — and who experiences each — is the framework's analytical structure."
  },
  {
    topic: "beneficial-harmful-effects",
    prompt: "A smart speaker helps users with limited mobility control their home. It also continuously listens for its wake word. Which TWO points form a balanced impact analysis?",
    choices: [
      "Benefit: accessibility for users who cannot use touch screens or switches",
      "Harm: an always-on microphone raises privacy concerns for everyone in the home",
      "Harm: the speaker consumes too much electricity to be ethical",
      "Benefit: the microphone proves the device is functioning correctly"
    ],
    correct: [0, 1],
    multiSelect: true,
    explanation: "The same feature (always-listening) creates the benefit (accessibility) and the harm (privacy) for different people and contexts. The other options are invented harms and non-arguments."
  },
  {
    topic: "beneficial-harmful-effects",
    prompt: "A school adopts an algorithm that schedules students into classes automatically. Which question BEST probes for unintended harm before deployment?",
    choices: [
      "How much electricity does the scheduling server use?",
      "Which groups of students might the algorithm systematically disadvantage, and who was consulted about those effects?",
      "What programming language is the scheduler written in?",
      "How many lines of code does the scheduler contain?"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Stakeholder analysis asks who benefits, who bears costs, and who was left out of the design conversation — the framework's tool for anticipating unintended consequences before they land on real people."
  },
  {
    topic: "digital-divide",
    prompt: "A rural county has no broadband infrastructure, so residents cannot use telehealth services at all. Which issue does this scenario most directly describe?",
    choices: [
      "An accessibility barrier caused by poor interface design",
      "The digital divide: unequal access to computing and the Internet across geography",
      "An algorithmic bias problem in telehealth software",
      "A failure of fault tolerance in the telehealth platform"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The digital divide is about unequal ACCESS — here, missing infrastructure by geography. Accessibility concerns people who have access but cannot use a poorly designed interface; bias concerns unfair algorithmic outcomes."
  },
  {
    topic: "digital-divide",
    prompt: "Which TWO approaches could reasonably help narrow the digital divide?",
    choices: [
      "Providing public Internet access at libraries and community centers",
      "Requiring every resident to purchase a premium computer before receiving any service",
      "Designing services that work on lower-cost devices and slower connections",
      "Moving all government services exclusively to apps that require the newest phones"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Mitigations expand access and lower barriers: public access points, affordable design, subsidies, community networks. Options B and D raise barriers — exactly the opposite."
  },
  {
    topic: "digital-divide",
    prompt: "A household has fast Internet, but a blind member cannot navigate the government benefits site because it lacks screen-reader support. How should this be classified?",
    choices: [
      "The digital divide, because access is unequal",
      "An accessibility barrier: the person has access but the interface cannot be used with assistive technology",
      "An algorithmic bias issue in the benefits calculation",
      "A phishing attack on the benefits site"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "This is the divide-vs-accessibility distinction: access exists, usability fails. Screen-reader compatibility is an accessibility-engineering obligation, distinct from the infrastructure/cost/literacy issues of the digital divide."
  },
  {
    topic: "computing-bias",
    prompt: "A résumé-screening model trained on ten years of past hiring data systematically rejects candidates from certain colleges. What is the most likely source of the bias?",
    choices: [
      "The model learned discriminatory patterns present in the historical hiring data",
      "Résumés cannot be processed by algorithms",
      "The model has a run-time error that crashes occasionally",
      "The model is biased only when run on slow computers"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Models trained on historical decisions absorb the patterns in that data — including past discrimination — and reproduce them at scale. This is biased training data, the classic mechanism the framework names."
  },
  {
    topic: "computing-bias",
    prompt: "Which TWO practices most directly reduce algorithmic bias before a system is deployed?",
    choices: [
      "Auditing training data for representativeness across the affected populations",
      "Removing the fairness audit to speed up the release schedule",
      "Testing error rates separately for each demographic group the system will judge",
      "Keeping the development team small and demographically uniform to avoid disagreements"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Mitigation is procedural: representative data audits, demographic-specific error testing, diverse development teams, and post-release monitoring. A uniform team (choice D) widens blind spots — a documented source of bias."
  },
  {
    topic: "computing-bias",
    prompt: "A loan model never uses race as an input, yet disproportionately rejects applicants from certain zip codes. What does this illustrate?",
    choices: [
      "The model cannot be biased, because race is not an input",
      "Proxy variables correlated with a protected attribute can reintroduce discrimination even when the attribute itself is excluded",
      "The zip code field contains a syntax error",
      "The model is showing a roundoff error in its arithmetic"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Removing a protected attribute does not remove bias: correlated features (zip code, purchase history) act as proxies that restore the discriminatory pattern. Bias is a property of data and design, not of any single input field."
  },
  {
    topic: "crowdsourcing",
    prompt: "Thousands of volunteers photograph and identify birds in their neighborhoods, submitting observations to a research database. What is this an example of?",
    choices: [
      "Distributed computing, because many laptops are involved",
      "Citizen science — crowdsourcing scientific data collection from the public",
      "Parallel computing, because observations happen simultaneously",
      "Data compression, because observations are summarized"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Crowdsourcing organizes PEOPLE contributing data or effort at scale; citizen science is its research application. Distributed computing organizes MACHINES. Simultaneity and summarization are irrelevant to the classification."
  },
  {
    topic: "crowdsourcing",
    prompt: "Which TWO are benefits of obtaining work or data through crowdsourcing?",
    choices: [
      "Access to contributions at a scale no single organization could produce alone",
      "A guarantee that every contribution is accurate without any review",
      "Diverse local knowledge gathered from contributors in many places",
      "Elimination of the need to verify or moderate submissions"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Crowdsourcing's power is scale and geographic spread (eBird, Wikipedia, OpenStreetMap). Contributions still require verification — community moderation is what keeps crowdsourced data usable; accuracy is not automatic."
  },
  {
    topic: "crowdsourcing",
    prompt: "A startup raises $200,000 from 4,000 small online donations, and a research lab borrows idle processor time from 4,000 volunteer computers. Which classification is correct?",
    choices: [
      "Both are crowdsourcing",
      "Both are distributed computing",
      "The donations are crowdsourcing; the processor time is distributed computing",
      "The donations are distributed computing; the processor time is crowdsourcing"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Crowdsourcing = human contributions (money, data, labor). Distributed computing = machines contributing processing power coordinated over a network. The exam tests exactly this boundary."
  },
  {
    topic: "legal-ethical-concerns",
    prompt: "A photographer publishes photos online. Which statement about copyright is correct?",
    choices: [
      "The photos are protected automatically — no registration or © symbol is required",
      "The photos are protected only if the photographer registers them with the government",
      "Online publication places photos in the public domain",
      "Copyright applies only to written text, not images"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Copyright attaches automatically to original works the moment they are created — code, music, text, or images. Public domain requires expiry or explicit waiver; posting online does neither."
  },
  {
    topic: "legal-ethical-concerns",
    prompt: "Which TWO descriptions correctly match a licensing concept?",
    choices: [
      "Open source: source code available for inspection, modification, and redistribution under license terms",
      "Creative Commons: standardized licenses letting creators grant specific reuse permissions, such as attribution or non-commercial use",
      "Public domain: works whose owners reserve all rights and forbid any reuse",
      "Open access: research published only behind a paywall"
    ],
    correct: [0, 1],
    multiSelect: true,
    explanation: "Open source and Creative Commons both grant conditional permissions (licenses can still bind you). Public domain is the opposite of choice C — no rights reserved — and open access is the opposite of choice D: free of charge and most restrictions."
  },
  {
    topic: "legal-ethical-concerns",
    prompt: "A student finds a free stock photo and uses it in a program submitted for the Create performance task. What is the appropriate handling?",
    choices: [
      "No action is needed, because the photo was free",
      "The student should verify the license permits the use and attribute the source in the program's documentation",
      "The student should crop the photo so its origin cannot be identified",
      "Attribution is optional unless the photo is sold"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Even free content carries license terms, and attribution is both a legal condition of most licenses and an integrity requirement of the Create task. Obscuring origin or skipping attribution is the opposite of responsible practice."
  },
  {
    topic: "safe-computing",
    prompt: "Which TWO items are personally identifiable information (PII) that a user should be most careful about sharing?",
    choices: [
      "A home address combined with a birth date",
      "The current temperature displayed by a weather site",
      "A Social Security number",
      "The number of results a search engine returned"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "PII is any data that identifies a person directly or in combination — SSNs, addresses, birth dates, phone numbers, and even search histories when aggregated. Ambient facts like temperature or result counts identify no one."
  },
  {
    topic: "safe-computing",
    prompt: "An email that appears to be from a user's bank asks them to \"verify your password now\" via a link to a convincing fake site. Which type of attack is this, and what is the best defense?",
    choices: [
      "Keylogging; install a better firewall",
      "Phishing; verify the sender independently and never enter credentials through emailed links",
      "A DDoS attack; restart the router",
      "A rogue access point; stop using Wi-Fi at home"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Phishing deceives the USER (not the machine) into revealing credentials. The defense is skepticism and independent verification — banks do not request passwords by email. Keylogging captures keystrokes invisibly; DDoS floods servers; rogue access points intercept wireless traffic."
  },
  {
    topic: "safe-computing",
    prompt: "A stolen password alone is no longer enough to access an account that uses multi-factor authentication (MFA). Why?",
    choices: [
      "MFA encrypts the password with a public key before storing it",
      "MFA requires evidence from at least two separate categories — something you know, have, or are — so a stolen password is insufficient by itself",
      "MFA makes the account invisible to attackers",
      "MFA automatically changes the password every hour"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "MFA layers independent factors: knowledge (password), possession (phone or token), inherence (biometric). An attacker with only the password still lacks the second factor. Encryption protects stored data — a different mechanism entirely."
  }
);
