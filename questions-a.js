window.questions = window.questions || [];

/* ==========================================================================
   AP CSP FIELD GUIDE — PRACTICE QUESTION BANK (PART 1)
   Big Ideas 1–2: topics 1.1–2.4. Three AP-style items per topic.
   Single-select: one correct answer of four. Multiple-select: exactly two
   of four. Explanations teach the reasoning, not just the answer.
   ========================================================================== */

questions.push(
  {
    topic: "collaboration",
    prompt: "A programmer discovers that an open-source library provides the exact text-compression routine their program needs. Which action best reflects responsible use of that code?",
    choices: [
      "Rewrite the routine from scratch so no outside code is included",
      "Use the routine and acknowledge the library and its creators in the program documentation",
      "Use the routine without attribution since open-source code has no owners",
      "Copy the routine into the program and rename its procedures so the origin is untraceable"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Collaboration and integrity require acknowledging code written by others, including open-source libraries. Attribution in documentation is expected professional practice (and required in the Create performance task). Open-source code still has license terms and creators."
  },
  {
    topic: "collaboration",
    prompt: "During pair programming, which division of labor best matches the intended use of the driver and navigator roles?",
    choices: [
      "The driver writes code while the navigator reviews each line in real time and considers the next step",
      "The driver writes all code alone; the navigator sees the program only at final code review",
      "The driver designs the user interface; the navigator writes every line of program logic",
      "The driver and navigator write separate programs that are merged at the end of the project"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "In pair programming, the driver writes code while the navigator observes, reviews lines as they are written, catches errors early, and plans ahead. Continuous shared attention is the point — reviewing only at the end defeats the model."
  },
  {
    topic: "collaboration",
    prompt: "Select the TWO benefits that most directly result from involving diverse perspectives during the design of a computing innovation.",
    choices: [
      "More potential design oversights and blind spots are caught before release",
      "The program is guaranteed to run with fewer run-time errors",
      "The product is more likely to serve users whose needs the original team did not share",
      "The final program always requires less code overall"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Diverse perspectives reduce bias and blind spots and widen the set of user needs considered. They do not guarantee fewer run-time errors (a testing outcome) or less code (a design outcome) — those claims confuse collaboration with mechanical program properties."
  },
  {
    topic: "program-function-purpose",
    prompt: "A program prompts a student for the number of hours they studied, looks up a recommended study plan from a list, and displays the plan. Which statement describes the program's PURPOSE (not its functionality)?",
    choices: [
      "It takes the number of hours as input and appends it to a list",
      "It displays a study plan chosen from a list of plans",
      "It helps students choose an effective amount of time to study for upcoming classes",
      "It compares the entered value to values stored in a list"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Purpose is the why — the problem solved or need addressed for a user. The other three choices are mechanics (inputs, list operations, outputs), which describe functionality."
  },
  {
    topic: "program-function-purpose",
    prompt: "A weather program runs when the user taps a Refresh button. Which statement correctly identifies an input to the program?",
    choices: [
      "The seven-day forecast chart the program draws on screen",
      "The tap on the Refresh button, which triggers the update code segment",
      "The message the program plays when a storm warning is issued",
      "The list where the program stores previously displayed forecasts"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Input is data sent to the program for processing — and in event-driven programs, the event itself (a tap, click, or keypress) is the input that triggers execution. Charts, sounds, and messages are outputs; the list is internal storage."
  },
  {
    topic: "program-function-purpose",
    prompt: "Which TWO elements belong in a program description that documents a program for other programmers?",
    choices: [
      "The inputs the program expects and the outputs it produces",
      "The price charged to users who download the program",
      "A sentence explaining the problem the program is intended to solve",
      "A list of every variable name used anywhere in the code"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Program documentation describes purpose, inputs, and outputs so others can understand and maintain the code. Marketing details are irrelevant, and exhaustively listing variable names documents nothing about behavior."
  },
  {
    topic: "program-design-development",
    prompt: "A student is writing a quiz program. Which development approach is most likely to make errors easy to find and fix?",
    choices: [
      "Write the entire program in one session, then test every feature at the end",
      "Write only the score-reporting feature first, save it for last, then build everything else",
      "Build and test a small piece — such as displaying one question — then add and test features one at a time",
      "Write all procedures first without testing, then connect them the day before submission"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Incremental development — building and testing small pieces frequently — keeps a working baseline, so when something breaks the cause is almost certainly in the newest lines. Deferring testing to the end makes errors costly to localize."
  },
  {
    topic: "program-design-development",
    prompt: "While developing a plant-watering program, a student replaces a fixed threshold with a user-set threshold after observing that different plants need different schedules. Which statement best describes this situation?",
    choices: [
      "The student abandoned the development process by changing the design",
      "The student revised the program design in response to observations made during development",
      "The student committed a logic error that must be corrected before continuing",
      "The student demonstrated that the original program had a syntax error"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The development process is iterative: investigate, design, build, test, observe, and revise. Changing a design based on observations is exactly how the process is supposed to work — it is not an error of any kind."
  },
  {
    topic: "program-design-development",
    prompt: "Which TWO activities are part of investigating and defining a problem before writing program code?",
    choices: [
      "Determining what inputs the program will receive",
      "Choosing variable names for every value the program will store",
      "Determining what outputs the program must produce",
      "Deciding how many comments the finished code will contain"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Investigation defines the problem: what data arrives (inputs), what results are needed (outputs), and what constraints apply. Variable names and comment counts are implementation details that come later."
  },
  {
    topic: "identifying-correcting-errors",
    prompt: "A program stops immediately after the user enters 0, displaying an error because the code divides by the entered value. What type of error is this, and what is the appropriate correction?",
    choices: [
      "A syntax error; fix a misspelled keyword so the program can start",
      "A run-time error; check for the value 0 before dividing",
      "A logic error; the program runs but produces a wrong result",
      "An overflow error; store the value in more bits before dividing"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Dividing by zero is impossible while the program is executing — a run-time error that halts the program. The fix is input validation: test whether the entered value is 0 before performing the division."
  },
  {
    topic: "identifying-correcting-errors",
    prompt: "A program computes a student's average as (score1 + score2 + score3) / 2. The program runs without crashing but displays incorrect averages. Which type of error is this?",
    choices: [
      "Syntax error, because the expression is written incorrectly",
      "Run-time error, because the calculation fails while executing",
      "Logic error, because the program completes but produces unintended results",
      "Roundoff error, because the average cannot be stored exactly"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "The program compiles and runs to completion but produces wrong answers — the definition of a logic error. The flawed formula (dividing by 2 instead of 3) is bad logic, not a grammar problem or a hardware precision limit."
  },
  {
    topic: "identifying-correcting-errors",
    prompt: "Before running a test of a program that averages three scores, a tester writes down: \"Input: 80, 90, 100. Expected output: 90.\" What is the main purpose of writing the expected output BEFORE running the test?",
    choices: [
      "It makes the program execute faster during testing",
      "It defines in advance what a correct result looks like, so the actual output can be compared against it",
      "It prevents any errors from occurring while the program runs",
      "It documents the program's purpose for other programmers"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "A meaningful test compares actual behavior against expected behavior defined in advance. Without a predicted output, the tester has no standard for judging whether the result is correct."
  },
  {
    topic: "binary-numbers",
    prompt: "How many different values can be represented using 5 bits?",
    choices: [
      "5",
      "10",
      "25",
      "32"
    ],
    correct: [3],
    multiSelect: false,
    explanation: "n bits represent 2ⁿ distinct values. 2⁵ = 32 (the values 0 through 31 in unsigned binary)."
  },
  {
    topic: "binary-numbers",
    prompt: "What is the decimal value of the binary number 1011?",
    choices: [
      "9",
      "11",
      "13",
      "23"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Place values from the left are 8, 4, 2, 1. Adding the place values where bits are 1: 8 + 0 + 2 + 1 = 11."
  },
  {
    topic: "binary-numbers",
    prompt: "Which statement about a digital recording of an analog sound wave is correct?",
    choices: [
      "The recording reproduces the wave exactly if the microphone is sensitive enough",
      "Higher sampling rate and greater bit depth both increase fidelity and file size",
      "Sampling rate affects fidelity but bit depth only affects file size",
      "Digital recordings are analog data because sound is analog"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Digital data approximates analog data through sampling. Both controls improve fidelity at a cost: sampling rate captures finer time detail, bit depth captures finer amplitude detail, and each increases file size."
  },
  {
    topic: "data-compression",
    prompt: "For which situation is lossy compression the MOST appropriate choice?",
    choices: [
      "Storing a program's source code so it can be recompiled without errors",
      "Storing monthly bank statements for financial record keeping",
      "Storing thousands of thumbnail images where fast loading matters more than perfect detail",
      "Storing medical scan results that must be re-examined at full diagnostic precision"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Lossy compression suits data consumed by humans where small, imperceptible losses buy much smaller files — thumbnails, streaming media. Code, financial records, and diagnostic data require lossless compression because any wrong bit is unacceptable."
  },
  {
    topic: "data-compression",
    prompt: "Run-length encoding is applied to the string AAABBBBCC. Which representation is correct, and what property does it illustrate?",
    choices: [
      "3A 4B 2C — lossless, because the original string can be reconstructed exactly",
      "3A 4B 2C — lossy, because the original order of letters is discarded",
      "ABC — lossless, because only unique characters are kept",
      "9 — lossy, because only the string length is retained"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Run-length encoding stores each value with its repeat count. 3A 4B 2C expands back to AAABBBBCC exactly, so it is lossless. It works well here because the data contains long runs."
  },
  {
    topic: "data-compression",
    prompt: "A compressed file is LARGER than the original after compression. What is the most likely explanation?",
    choices: [
      "The file contained almost no repeated patterns for the algorithm to exploit",
      "The file was compressed with a lossless algorithm instead of a lossy one",
      "The compression program automatically adds error-correction data",
      "The file contained mostly numeric data, which cannot be compressed"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Compression algorithms reduce size by exploiting redundancy. Data with little repetition (e.g. short strings like ABABAB, or already-compressed data) offers nothing to compress, and the encoding overhead can make output larger."
  },
  {
    topic: "extracting-information",
    prompt: "A researcher finds that cities with more bookstores have higher average incomes and concludes: \"Opening bookstores raises residents' incomes.\" What is the flaw in this reasoning?",
    choices: [
      "The conclusion confuses correlation with causation; a third factor may influence both",
      "The conclusion is invalid only if the data was collected in a single city",
      "The conclusion is invalid because bookstore data cannot be stored in a list",
      "The conclusion would be valid if the dataset included every city in the country"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Two variables moving together is correlation. Here a confounding factor (urban affluence drives both bookstore demand and incomes) could produce the pattern without any causal link — opening stores need not raise incomes."
  },
  {
    topic: "extracting-information",
    prompt: "A dataset of student test scores contains duplicate rows, dates written in three different formats, and some missing values. What should happen before the data is analyzed, and why?",
    choices: [
      "Nothing — analysis programs automatically ignore imperfect data",
      "The data should be cleaned to resolve duplicates, standardize formats, and handle missing values so results are reliable",
      "The rows with missing values should be replaced with zeros so no data is lost",
      "The data should be compressed so the errors take less storage space"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Raw data is cleaned before analysis: duplicates removed, formats standardized, missing values handled deliberately. Analyzing messy data produces unreliable patterns; compression changes size, not correctness."
  },
  {
    topic: "extracting-information",
    prompt: "For a digital photograph, which TWO items are metadata rather than the image data itself?",
    choices: [
      "The GPS coordinates where the photo was taken",
      "The color values of the pixels that form the picture",
      "The timestamp of when the photo was captured",
      "The thumbnail preview displayed when the photo is opened"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Metadata is data about data — here, capture time and location. The pixel color values ARE the image data, and the thumbnail is derived image content, not descriptive metadata."
  },
  {
    topic: "using-programs-with-data",
    prompt: "A program reads 2 million transit records, keeps only trips longer than 30 minutes, totals riders per route, and draws a bar chart of the results. Which TWO data-processing actions does this program perform?",
    choices: [
      "Filtering records that satisfy a condition",
      "Compressing the records with a lossless algorithm",
      "Summarizing the data by computing totals per group",
      "Encrypting the records before analysis"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Keeping trips over 30 minutes is filtering; totaling riders per route is summarizing (aggregation); the chart is visualization. Nothing in the scenario compresses or encrypts anything."
  },
  {
    topic: "using-programs-with-data",
    prompt: "Why are programs — rather than manual inspection — used to process very large datasets?",
    choices: [
      "Programs can filter, summarize, and classify millions of records far faster and more consistently than people can",
      "Programs eliminate the need to clean data before analysis",
      "Programs guarantee that every pattern found in the data is a true cause-and-effect relationship",
      "Manual inspection is illegal for datasets above a certain size"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Computing enables analysis at scales humans cannot attempt — speed and consistency are the point. Programs do not remove data-quality problems, and no program can guarantee causal conclusions (that depends on how data was collected)."
  },
  {
    topic: "using-programs-with-data",
    prompt: "A program classifies customer reviews as positive or negative. Which statement about this use of classification is most accurate?",
    choices: [
      "Classification groups records into categories and is the foundation of many machine-learning systems",
      "Classification proves which reviews are factually true",
      "Classification requires the reviews to be compressed before processing",
      "Classification can only be applied to numeric data such as temperatures"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Classification assigns records to categories (positive/negative, spam/not-spam) and underlies machine-learning systems. It makes predictions based on patterns — it does not verify factual truth — and it works on text as readily as numbers."
  }
);
