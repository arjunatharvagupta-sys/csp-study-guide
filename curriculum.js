/* ==========================================================================
   AP CSP FIELD GUIDE — COURSE KNOWLEDGE BASE
   Structure mirrors the official College Board Course and Exam Description:
   5 Big Ideas, 35 numbered topics (1.1 – 5.6), official exam weightings.
   ========================================================================== */

const curriculum = [
  {
    id: "creative-development",
    number: "01",
    title: "Creative Development",
    weight: "10–13% of multiple-choice · assessed chiefly through the Create performance task",
    examNote: "Big Idea 1 concepts surface constantly in the Create performance task written responses: you must describe your program's purpose and functionality (Written Response 1), the development process you used, and how you identified and corrected errors (Written Response 2b).",
    summary: "How computing innovations are designed collaboratively, developed through iterative processes, and debugged with disciplined error analysis. This Big Idea is the backbone of the Create performance task.",
    topics: [
      {
        id: "collaboration",
        code: "1.1",
        title: "Collaboration",
        summary: "Computing innovations are built by teams with diverse perspectives; effective collaboration, pair programming, and clear attribution improve the quality and inclusiveness of programs.",
        sections: [
          {
            heading: "Why Collaboration Improves Computing Innovations",
            text: "The College Board framework treats collaboration as a technical skill, not a soft skill. Effective collaboration draws on the diverse perspectives, talents, and experiences of team members to reduce bias in the final product, eliminate each individual's blind spots, and produce innovations that serve a broader range of users. Modern software systems are too large and multifaceted for any single developer to hold every requirement, constraint, and failure state in mind at once.",
            bullets: [
              "<strong>Consultation and communication:</strong> Programmers should consult with stakeholders and work with other programmers to better understand the problem a program is intended to solve and the context in which it will run.",
              "<strong>Pair programming:</strong> Two programmers share one workstation. The driver writes code while the navigator reviews each line in real time, tracks edge cases, and plans the next algorithmic step. Roles switch frequently.",
              "<strong>Online collaboration tools:</strong> Shared repositories, version control, and collaborative editors let distributed teams work on the same program, review each other's changes, and preserve a complete history of decisions.",
              "<strong>Agreement on interfaces:</strong> Teams agree in advance on procedure names, parameters, and expected outputs so independent work integrates cleanly."
            ]
          },
          {
            heading: "Attribution and Academic Integrity",
            text: "In both professional software engineering and the AP CSP Create performance task, programmers must acknowledge the code, algorithms, and media created by others. Citing resources you used is expected practice, not a weakness.",
            bullets: [
              "<strong>Identify borrowed work:</strong> Note which segments of a program were written by other people or generated from open-source libraries, and name their creators.",
              "<strong>Cite media and libraries:</strong> Images, sound clips, datasets, and imported libraries must be attributed to their sources in program comments or documentation.",
              "<strong>Integrity in the Create task:</strong> Presenting someone else's code as your own is a violation of the AP policy on plagiarism. Describing what you borrowed and how you used it keeps your submission authentic."
            ]
          },
          {
            heading: "Contributing to an Inclusive Computing Culture",
            text: "The profession itself improves when participation broadens. Computing innovations are stronger when the people building them reflect the diversity of the people using them: different cultural backgrounds, abilities, and lived experiences surface different requirements, catch different failure modes, and imagine different uses. This is the official rationale the course gives for why collaboration is listed first among all topics."
          }
        ],
        memory: [
          "Collaboration reduces bias and blind spots because diverse perspectives examine the design from more angles.",
          "Consult stakeholders and teammates about the problem before and during development.",
          "Always attribute outside code, media, and libraries; in the Create task this is a requirement, not a courtesy.",
          "Agree on procedure names, parameters, and outputs early so independently written code integrates."
        ],
        confusion: {
          leftTitle: "Collaboration (CRD-1)",
          left: "Actively communicating, sharing design decisions, reviewing each other's code, and explaining how components fit together.",
          rightTitle: "Parallel Isolation",
          right: "Dividing work so no one understands the whole, producing conflicting interfaces and unexplainable code."
        },
        related: ["program-function-purpose", "program-design-development", "identifying-correcting-errors"]
      },
      {
        id: "program-function-purpose",
        code: "1.2",
        title: "Program Function and Purpose",
        summary: "Programs are created by developers using a defined development process: they investigate a problem, define inputs and outputs, and describe purpose and function through documentation.",
        sections: [
          {
            heading: "The Purpose of a Program: The Why",
            text: "Every program exists to accomplish a purpose: to solve a problem, fulfill a user need, or enable a creative expression. Being able to state that purpose in one clear sentence is a scored skill on the AP Exam (Learning Objective CRD-2.A). A purpose statement answers <em>why</em> the innovation exists for someone — never <em>how</em> it works internally.",
            bullets: [
              "<strong>Purpose statement pattern:</strong> 'The purpose of this program is to help [specific user] do [goal] in [situation].' Example: <em>The purpose is to help high school gardeners track soil moisture so they do not overwater their plants.</em>",
              "<strong>Function statement pattern:</strong> 'The program takes [input], then [processing actions], and produces [output].' Example: <em>The program takes a moisture reading as input, compares it to a threshold, and displays a watering alert.</em>",
              "<strong>Why this distinction is tested:</strong> Conflating purpose with functionality is one of the most common point-losing errors in the Create performance task written responses."
            ]
          },
          {
            heading: "Inputs and Outputs (CRD-2.C, CRD-2.D)",
            text: "A program receives input — data sent to a computer for processing — and produces output that is returned to the user or another program. Identifying them precisely is a scored skill.",
            bullets: [
              "<strong>Input forms:</strong> typed text, clicks and taps, sensor readings (temperature, light, GPS), files loaded from storage, data fetched from another program over a network.",
              "<strong>Output forms:</strong> displayed text and graphics, sounds, printed documents, saved files, data sent to another program.",
              "<strong>Event-driven programs:</strong> Many programs react to events — a button press, a keystroke, a timer firing. Each event is itself an input that triggers a code segment."
            ]
          },
          {
            heading: "Documenting a Program: Comments and Descriptions",
            text: "A program's purpose and function should be described in documentation so that other programmers (and you, months later) can understand and maintain it (CRD-2.G).",
            bullets: [
              "<strong>Comments:</strong> Notes in the source code, ignored by the machine, that explain what a segment does, why an approach was chosen, and what its inputs and outputs are.",
              "<strong>Program description:</strong> A short prose description of the program's overall purpose, the inputs it expects, and the outputs it produces.",
              "<strong>Crucial Create-task rule:</strong> Comments describe code; they must never contain your written responses. The Personalized Project Reference must contain code only."
            ]
          }
        ],
        memory: [
          "Purpose = the why (problem solved, need fulfilled); functionality = the what (inputs, processing, outputs).",
          "Inputs arrive as typed data, events, sensor readings, or data from other programs; outputs are displayed, played, saved, or sent.",
          "Describe purpose and function in comments and a program description (CRD-2.G).",
          "A program description should include inputs and expected outputs — this is also how you plan tests in 1.4."
        ],
        confusion: {
          leftTitle: "Program Purpose",
          left: "The human goal: 'let students coordinate carpools to reduce parking demand and emissions.'",
          rightTitle: "Program Functionality",
          right: "The mechanics: 'takes two addresses as input, computes distance, filters a list of drivers, displays a sorted map list.'"
        },
        related: ["collaboration", "program-design-development", "identifying-correcting-errors", "data-abstraction"]
      },
      {
        id: "program-design-development",
        code: "1.3",
        title: "Program Design and Development",
        summary: "Programs are developed through iterative processes of investigating, designing, prototyping, testing, and refining; small, frequent increments catch errors early and keep the program running.",
        sections: [
          {
            heading: "The Development Process (CRD-2.E)",
            text: "Developing a program is iterative: developers plan, build a small piece, observe its behavior, and revise. There is no single mandated process — waterfall, agile, and rapid prototyping all qualify — but every effective process repeats an investigate → design → build → test → revise cycle. On the exam you must be able to describe the development process used to create a program.",
            bullets: [
              "<strong>Investigate the problem:</strong> Determine requirements: what inputs exist, what outputs are needed, what constraints apply, and what the users actually do.",
              "<strong>Design before coding:</strong> Sketch the user interface, choose data structures, and break the problem into procedures. Design decisions should reflect the program's purpose.",
              "<strong>Use constant time and reflect:</strong> Development takes time; plans change as you learn. Documenting why you revised a design is part of describing the process.",
              "<strong>Incremental building:</strong> Add and test small pieces of code frequently so that when something breaks, the fault is almost certainly in the newest lines."
            ]
          },
          {
            heading: "Why Incremental Development Beats Big-Bang Writing",
            text: "Attempting to write an entire program in one uninterrupted attempt dramatically increases debugging time: when the finished program misbehaves, the cause could be anywhere across thousands of new lines. Incremental development keeps a working baseline at all times, so each new increment is tested against known-good behavior before the next is added.",
            codeLabel: "the iterative development cycle",
            code: "Investigate requirements\n   └──> Design data + interface\n          └──> Build a small increment\n                 └──> Test the increment (expected vs actual)\n                        └──> Observe, gather user feedback\n                               └──> Revise design or code ──┐\n                                     [repeat for next increment] <──┘"
          },
          {
            heading: "Design Documents and User Interfaces",
            text: "Larger projects benefit from written artifacts. A design document records the program's purpose, its inputs and outputs, the list structures and procedures planned, and testing strategy. Designing the user interface (CRD-2.F) means deciding how users will provide input (buttons, forms, prompts) and how the program will communicate results (screens, alerts, sounds), with attention to accessibility, clarity, and the user's context."
          }
        ],
        memory: [
          "Development is iterative: investigate, design, build, test, revise — and repeat.",
          "Incremental development localizes errors: test each small addition immediately.",
          "Be able to describe the process used to develop a program (CRD-2.E), including revisions and why they were made.",
          "Design the user interface deliberately: how input is received and how output is communicated."
        ],
        confusion: {
          leftTitle: "Iterative Refinement",
          left: "Revising code in response to specific test results, user observations, or measured behavior.",
          rightTitle: "Random Churn",
          right: "Changing variables and loops arbitrarily without identifying the cause of unexpected behavior."
        },
        related: ["program-function-purpose", "identifying-correcting-errors", "collaboration"]
      },
      {
        id: "identifying-correcting-errors",
        code: "1.4",
        title: "Identifying and Correcting Errors",
        summary: "Debugging is a systematic skill: classify the error (syntax, run-time, or logic), trace code by hand, and test with well-chosen inputs whose expected outputs are known in advance.",
        sections: [
          {
            heading: "The Three Categories of Errors (CRD-2.I)",
            text: "The AP Exam expects you to classify any unexpected behavior into one of three categories — and to describe how you would correct it:",
            bullets: [
              "<strong>Syntax error:</strong> A violation of the language's grammar — a missing parenthesis, an unbalanced bracket, a misspelled keyword. The program will not run at all. Correction: fix the code so it parses.",
              "<strong>Run-time error:</strong> The program starts but attempts an impossible operation while executing — dividing by zero, indexing past the end of a list, or an integer overflow. Execution halts unexpectedly. Correction: change the code to prevent the impossible operation.",
              "<strong>Logic error (also called a semantic error):</strong> The program runs to completion without crashing but produces wrong results — an inverted comparison, a wrong initial value, an off-by-one loop bound. The hardest category to find, because nothing 'fails'. Correction: trace the algorithm and fix the flawed logic."
            ]
          },
          {
            heading: "Hand Tracing and Debugging Technique",
            text: "Hand tracing — tracking the values of variables line by line on paper — is the primary exam skill and a real debugging tool. Combine it with a disciplined debugging loop.",
            codeLabel: "the debugging loop",
            code: "1. Reproduce the error with the smallest possible input\n2. Hand trace the code, recording every variable's value after each line\n3. Compare traced values against expected values to isolate the first wrong line\n4. Identify the category: syntax, run-time, or logic\n5. Correct the code, then re-run ALL previous test cases (regression testing)"
          },
          {
            heading: "Testing with Defined Inputs and Expected Outputs (CRD-2.J)",
            text: "A program is correct when it produces expected outputs for defined inputs. Testing means choosing inputs in advance, writing down what the correct output should be, running the program, and comparing. Comprehensive test plans deliberately include uncomfortable inputs.",
            bullets: [
              "<strong>Typical inputs:</strong> ordinary values the user is expected to enter (e.g. age 18, a list of 5 scores).",
              "<strong>Boundary and edge inputs:</strong> values at the limits — 0, negative numbers, the first and last list indices, an empty list, the maximum allowed value.",
              "<strong>Invalid inputs:</strong> wrong type or out-of-range data, to confirm the program handles them gracefully rather than crashing.",
              "<strong>State expected outputs first:</strong> 'For input 4, the program should display 12.' Without a predicted output, a test proves nothing."
            ]
          },
          {
            heading: "Overflow and Roundoff Errors Revisited",
            text: "Two numeric failure modes bridge this topic and Big Idea 2. An <strong>overflow error</strong> occurs when a computation exceeds the maximum value the allocated number of bits can store (e.g. adding 1 to 255 in an 8-bit register wraps to 0). A <strong>roundoff error</strong> occurs because finite binary fractions cannot exactly represent some decimals (e.g. 0.1 stored in floating point is slightly imprecise). Both are run-time phenomena caused by hardware limits, not by bad grammar — a favorite multiple-choice distinction."
          }
        ],
        memory: [
          "Syntax errors prevent startup; run-time errors halt execution mid-run; logic errors finish but return wrong answers.",
          "Hand tracing records every variable's value after every line to find the first divergence from expected behavior.",
          "Define inputs and expected outputs BEFORE running a test (CRD-2.J); include boundary and invalid cases.",
          "Overflow = value exceeds bit capacity; roundoff = finite binary bits cannot exactly store some decimals."
        ],
        confusion: {
          leftTitle: "Logic Error",
          left: "An average is computed as 3.0 instead of 4.0 because two terms were added after dividing — the program never crashes.",
          rightTitle: "Run-Time Error",
          right: "The program aborts with an out-of-range index error when it reads position 6 of a 5-element list."
        },
        related: ["program-design-development", "conditionals", "iteration", "binary-numbers"]
      }
    ]
  },
  {
    id: "data",
    number: "02",
    title: "Data",
    weight: "17–22% of multiple-choice",
    examNote: "Expect binary conversion arithmetic, lossless vs lossy scenarios, data-cleaning and bias questions, and programs that process large datasets.",
    summary: "How digital systems represent real-world information as bits, compress it under size constraints, extract insight from data — and how programs themselves are used to process and visualize large datasets.",
    topics: [
      {
        id: "binary-numbers",
        code: "2.1",
        title: "Binary Numbers",
        summary: "All digital data is stored as sequences of bits (0s and 1s); binary place values convert to decimal, and finite bit width causes overflow and roundoff errors.",
        sections: [
          {
            heading: "Bits: The Universal Representation",
            text: "A <strong>bit</strong> is a binary digit — the single smallest unit of digital data, storing either 0 or 1. Physically, a bit is a high or low voltage, a charged or uncharged cell, light or dark. Every form of digital data — numbers, text, images, audio, video, program instructions — is ultimately a sequence of bits. The same bit pattern can be interpreted differently depending on context: 01000001 is the letter 'A' in ASCII and the number 65 in unsigned integer interpretation.",
            bullets: [
              "<strong>Byte:</strong> 8 bits. One byte can represent 2⁸ = 256 distinct values (0–255 unsigned).",
              "<strong>The 2ⁿ rule:</strong> n bits represent exactly 2ⁿ different values; every added bit doubles the representable range.",
              "<strong>Why binary:</strong> two-state hardware is the most reliable to build — noise and voltage drift matter far less when only two states must be distinguished."
            ]
          },
          {
            heading: "Converting Binary to Decimal (DAT-1.C)",
            text: "Binary is positional notation in base 2. Each position is a power of two; to convert, add the place values of every bit set to 1. To convert decimal to binary, repeatedly subtract the largest possible power of two.",
            codeLabel: "binary → decimal conversion",
            code: "Place values:   128   64   32   16    8    4    2    1\nBit pattern:      0    1    1    0    1    0    1    1\n\nValue = 64 + 32 + 8 + 2 + 1 = 107\n\nDecimal → binary, e.g. 44:\n44 - 32 = 12   (set 32)\n12 -  8 =  4   (set 8)\n 4 -  4 =  0   (set 4)\nBinary: 00101100"
          },
          {
            heading: "Analog Data, Sampling, and Digital Approximation (DAT-1.D)",
            text: "Real-world phenomena — sound waves, light intensity, temperature — are analog: continuous with infinite gradations. Digital devices approximate analog data by <strong>sampling</strong>: measuring the signal at regular intervals and recording each measurement as a number of bits. Two controls determine fidelity:",
            bullets: [
              "<strong>Sampling rate:</strong> how many measurements per second. Higher rates capture higher frequencies and finer detail. (CD audio samples 44,100 times per second.)",
              "<strong>Bit depth (resolution per sample):</strong> how many bits record each measurement. More bits per sample = finer precision of amplitude or color.",
              "<strong>The trade-off:</strong> digital data is always an approximation of the analog original; increasing sampling rate and bit depth improves fidelity but increases file size proportionally."
            ]
          },
          {
            heading: "Overflow and Roundoff Errors (DAT-1.E)",
            text: "Finite bit width creates two distinct numeric error types, and the exam requires you to distinguish them:",
            bullets: [
              "<strong>Overflow error:</strong> a result exceeds the maximum value the fixed number of bits can represent. Adding 1 to the 8-bit value 11111111 (255) yields 100000000 — but only 8 bits are stored, so the value wraps to 0.",
              "<strong>Roundoff error:</strong> some decimal fractions have no exact finite binary form (0.1 is a repeating binary fraction), so storage introduces a tiny imprecision that can accumulate in later calculations."
            ],
            codeLabel: "8-bit overflow trace",
            code: "  11111111   (255)\n+ 00000001   (  1)\n---------\n 100000000   <-- the 9th bit cannot be stored\nStored result: 00000000 (0)  <-- OVERFLOW"
          }
        ],
        memory: [
          "n bits represent 2ⁿ values; a byte (8 bits) represents 256 values.",
          "Binary → decimal: sum the place values (powers of 2) where bits are 1.",
          "Digital data approximates analog data through sampling; higher sampling rate and bit depth mean more fidelity and larger files.",
          "Overflow: value too large for the bits available. Roundoff: decimal fractions not exactly representable in binary."
        ],
        confusion: {
          leftTitle: "Analog Data",
          left: "Continuous values with infinite gradations — a sound wave, a mercury thermometer reading.",
          rightTitle: "Digital Data",
          right: "Discrete samples encoded in bits — an approximation with finite resolution set by sampling rate and bit depth."
        },
        related: ["data-compression", "identifying-correcting-errors", "internet"]
      },
      {
        id: "data-compression",
        code: "2.2",
        title: "Data Compression",
        summary: "Compression reduces the number of bits needed to store or transmit data; lossless methods recover every original bit exactly, while lossy methods permanently discard data humans are unlikely to notice.",
        sections: [
          {
            heading: "Why Compression Matters",
            text: "Storing and transmitting raw data costs bandwidth, storage space, and time. Compression algorithms analyze data for redundancy and re-encode it more compactly. The engineering decision is always a trade-off: smaller size versus exactness versus processing time.",
            bullets: [
              "<strong>Lossless compression:</strong> the original data can be reconstructed perfectly, bit for bit. Techniques exploit repetition and frequency (run-length encoding, dictionary methods, Huffman coding). Required whenever any loss is unacceptable: program code, text, spreadsheets, medical and legal records.",
              "<strong>Lossy compression:</strong> permanently discards information the human eye or ear is unlikely to perceive, achieving much smaller files. JPEG images, MP3 audio, and streaming video are lossy. The discarded data cannot be recovered.",
              "<strong>Neither is universally right:</strong> the use case decides. A research X-ray must be lossless; a live video call must prioritize low latency, so it is lossy."
            ]
          },
          {
            heading: "Run-Length Encoding: A Lossless Worked Example",
            text: "Run-length encoding (RLE) replaces runs of identical values with the value and its count — a favorite exam mechanism because you can trace it by hand and it shows why data characteristics determine effectiveness.",
            codeLabel: "run-length encoding trace",
            code: "Original:  A A A A B B A C C C C C C\nRLE:       4A 2B 1A 6C\n\nDecompressed: A A A A B B A C C C C C C   (exact recovery — lossless)\n\nRLE on data with few runs:  A B A B A B\nRLE:                        1A 1B 1A 1B 1A 1B  <-- LARGER than original!\nCompression works best on data with redundancy; it can even expand\nlow-redundancy data."
          },
          {
            heading: "Choosing a Compression Strategy",
            text: "The exam presents scenarios and asks which strategy is appropriate. Reason from a single question: <em>can any bit ever be wrong or missing?</em> If yes → lossless. If humans consume the data and small imperceptible losses are acceptable → lossy buys far greater size reduction.",
            codeLabel: "decision matrix",
            code: "Program source code        -> LOSSLESS (one wrong bit corrupts the program)\nText / spreadsheet archive -> LOSSLESS (values must be exact)\nMedical imaging archive    -> LOSSLESS (diagnostic fidelity)\nWeb page thumbnail         -> LOSSY   (fast loading; artifacts acceptable)\nLive video conference      -> LOSSY   (latency and bandwidth dominate)\nStreaming movie download   -> LOSSY   (perceptual quality suffices)"
          }
        ],
        memory: [
          "Lossless reconstructs the exact original; lossy permanently discards perceptually minor data.",
          "Compression algorithms trade file size against exactness and processing time.",
          "Run-length encoding stores a value plus its repeat count — and can expand data that lacks runs.",
          "Never apply lossy compression to text, numbers, or code; lossy is for human-consumed media where size matters more."
        ],
        confusion: {
          leftTitle: "Lossless",
          left: "ZIP archives, PNG images, FLAC audio: decompression yields every original bit exactly.",
          rightTitle: "Lossy",
          right: "JPEG, MP3, MP4: dramatically smaller, but the discarded detail is gone forever."
        },
        related: ["binary-numbers", "internet", "extracting-information"]
      },
      {
        id: "extracting-information",
        code: "2.3",
        title: "Extracting Information from Data",
        summary: "Raw data becomes information through cleaning, filtering, and analysis; but every dataset has limitations, and correlation must never be confused with causation.",
        sections: [
          {
            heading: "From Data to Information",
            text: "Data are raw facts, symbols, and measurements; information is data that has been processed, organized, and contextualized so it supports decision-making. Computing enables processing at scales no human team could attempt: billions of records filtered, aggregated, and visualized to reveal patterns and trends. Insight comes from combining domain knowledge with computational analysis — and from understanding what the data can and cannot support.",
            bullets: [
              "<strong>Metadata:</strong> data about data. For a photo, the pixels are the data; the timestamp, camera model, and GPS coordinates are metadata. Metadata powers search, sorting, and organization without touching the full payload.",
              "<strong>Cleaning:</strong> real collected data is messy — duplicates, missing values, inconsistent formats ('Nov 3' vs '11/03'), and outliers from sensor glitches. Cleaning resolves these before analysis.",
              "<strong>Classification and grouping:</strong> grouping records by shared attributes reveals macro-level trends that individual rows hide."
            ]
          },
          {
            heading: "Bias in Data and Correlation vs Causation",
            text: "Two analytical traps are directly tested. First, <strong>data bias</strong>: if data is collected from a biased or unrepresentative sample, conclusions will not generalize to the population (surveying only smartphone owners, for instance). Second, <strong>correlation is not causation</strong>: two variables moving together does not mean one causes the other.",
            bullets: [
              "<strong>Correlation:</strong> ice-cream sales and drowning deaths rise together every summer.",
              "<strong>Confounding variable:</strong> hot weather drives both swimming (and drowning risk) and ice-cream purchases. The causal factor is the third variable.",
              "<strong>Overreach test:</strong> a claim must never exceed what the dataset's sampling scope and methodology justify. 'Students in this dataset who used flashcards scored higher' does not support 'flashcards raise everyone's scores.'"
            ]
          },
          {
            heading: "Evaluating a Claim",
            codeLabel: "claim analysis",
            code: "Dataset: 10,000 self-reported survey responses from one school district\n\nVALID:    'In this dataset, students who slept 8+ hours reported higher\n           average grades (a correlation).'\nINVALID:  'Sleeping 8 hours will raise any student's grades.'\n          (Causation unproven; sample limited to one district; self-reported.)"
          }
        ],
        memory: [
          "Data = raw symbols; information = processed, contextualized data that supports decisions.",
          "Metadata describes other data and enables efficient search and organization.",
          "Clean data before analysis: duplicates, missing values, inconsistent formats, outliers.",
          "Correlation never proves causation; biased or unrepresentative samples invalidate generalizations."
        ],
        confusion: {
          leftTitle: "Correlation",
          left: "Two variables move together in the dataset — nothing more can be claimed.",
          rightTitle: "Causation",
          right: "Demonstrated mechanism by which changing one variable produces the change in the other."
        },
        related: ["using-programs-with-data", "computing-bias", "safe-computing"]
      },
      {
        id: "using-programs-with-data",
        code: "2.4",
        title: "Using Programs with Data",
        summary: "People write programs to process, filter, summarize, and visualize large datasets; classification and statistical analysis of data can reveal patterns that answer real questions.",
        sections: [
          {
            heading: "Programs as Data-Processing Tools (DAT-2)",
            text: "When datasets grow too large for manual inspection, programs take over. The framework asks you to understand how programs are used to process data: reading records, filtering rows against conditions, computing summary statistics, classifying items into groups, and rendering results as charts, maps, and other visualizations that make patterns visible to people.",
            bullets: [
              "<strong>Filtering:</strong> selecting records that satisfy a condition (all readings above a threshold, all customers in one region).",
              "<strong>Summarizing:</strong> computing totals, averages, maximums, minimums, and counts across a dataset — the accumulator patterns from Big Idea 3 in action.",
              "<strong>Classifying:</strong> grouping data into categories (spam vs not-spam, species labels) — the foundation of machine-learning systems.",
              "<strong>Visualizing:</strong> converting computed results into graphs and maps, because humans detect trends in visuals far faster than in tables."
            ]
          },
          {
            heading: "Insight at Scale and Its Limits",
            text: "Programs make it feasible to ask questions of datasets with millions of records: which intersection has the most crashes? Which gene variant correlates with a disease? This capability scales insight — but the quality of the insight is bounded by the quality of the data (see 2.3): collection bias, missing fields, and confounding variables limit what any program can legitimately conclude. Insight is also bounded by the questions the programmer thought to ask.",
            codeLabel: "dataset processing pipeline",
            code: "Load records  ->  Clean (remove duplicates, fix formats)\n      ->  Filter (keep records matching the question)\n      ->  Aggregate (sum, count, average by group)\n      ->  Visualize (chart the result for human inspection)"
          },
          {
            heading: "Spreadsheets, Databases, and Programmatic Access",
            text: "The same processing ideas appear in tools ranging from spreadsheets (filter views, pivot summaries) to databases and programs that read data files. What matters conceptually is the shared pattern: data stored in structured collections, procedures that traverse the collection, and conditions that select what to process — all directly connected to list traversal in Big Idea 3."
          }
        ],
        memory: [
          "Programs filter, summarize, classify, and visualize large datasets to reveal patterns.",
          "Classification groups records into categories; it underlies machine-learning systems.",
          "Visualization converts computed results into forms humans can interpret quickly.",
          "Insight is limited by data quality (bias, missing fields) and by the questions programmers ask."
        ],
        confusion: {
          leftTitle: "Data Processing Program",
          left: "Code that traverses records, applies conditions, and computes aggregates across a dataset.",
          rightTitle: "Data Collection Mechanism",
          right: "Sensors, forms, and logs that gather raw data in the first place — a different stage of the pipeline."
        },
        related: ["extracting-information", "lists", "iteration"]
      }
    ]
  },

];
