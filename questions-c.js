window.questions = window.questions || [];

/* ==========================================================================
   AP CSP FIELD GUIDE — PRACTICE QUESTION BANK (PART 3)
   Big Idea 3, topics 3.10–3.18. Three AP-style items per topic.
   ========================================================================== */

questions.push(
  {
    topic: "binary-search",
    prompt: "A sorted list holds 1,000,000 elements. What is the MAXIMUM number of elements binary search must examine to find a target or determine it is absent?",
    choices: [
      "About 100",
      "About 1,000",
      "About 20",
      "Exactly 1,000,000"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Each comparison halves the search space, so at most about log₂(n) checks: 2²⁰ = 1,048,576 > 1,000,000, so 20 comparisons suffice. Linear search would need up to 1,000,000."
  },
  {
    topic: "binary-search",
    prompt: "For which list can binary search correctly find the position of 42?",
    choices: [
      "[42, 17, 88, 5, 60] — unsorted",
      "[5, 17, 42, 60, 88] — sorted ascending",
      "[88, 60, 42, 17, 5] — sorted descending",
      "Any list containing 42, regardless of order"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Binary search's halving logic depends on order: comparing the target to the middle element only tells you which half to discard if the list is sorted in a known direction. The exam's standard presentation is ascending order — on an unsorted list, binary search can miss the target entirely."
  },
  {
    topic: "binary-search",
    prompt: "Sorted list: [3, 8, 14, 19, 27, 33, 42, 55]. Searching for 42, the first middle element checked is 19. Which element is checked SECOND?",
    choices: [
      "8",
      "33",
      "42",
      "55"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "42 > 19, so the entire lower half (3, 8, 14, 19) is discarded. The remaining segment [27, 33, 42, 55] has middle 33, which is checked second. Then 42 < 33 would send the search right, where 42 is found next."
  },
  {
    topic: "calling-procedures",
    prompt: "What is displayed?\n\nPROCEDURE mystery(a, b) {\n    RETURN a * 2 + b\n}\n\ndisplay(mystery(3, 4))",
    choices: [
      "10",
      "11",
      "14",
      "24"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "The call binds a = 3, b = 4. The body computes 3 × 2 + 4 = 10 and returns it; the call expression evaluates to 10 and is displayed."
  },
  {
    topic: "calling-procedures",
    prompt: "Which statement correctly distinguishes parameters from arguments?",
    choices: [
      "Parameters are the values passed at the call site; arguments are named in the definition",
      "Arguments are the concrete values supplied in a call; parameters are the named placeholders in the procedure definition",
      "Parameters and arguments are two names for the same variable",
      "Arguments exist only inside the procedure; parameters exist only outside it"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "In PROCEDURE calc(x, y), x and y are parameters — placeholders. In calc(10, 20), 10 and 20 are arguments — the actual values that fill the placeholders during that call."
  },
  {
    topic: "calling-procedures",
    prompt: "A procedure ends with the statement RETURN result. What does the procedure do when execution reaches that statement?",
    choices: [
      "It displays result and continues executing any statements that follow it inside the procedure",
      "It immediately ends the procedure and sends the value of result back to the calling code",
      "It stores result in a global variable and restarts the procedure",
      "It pauses the procedure until the user presses a key"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "RETURN terminates the procedure immediately and hands the value back to the call site, where the call expression evaluates to that value. Statements after RETURN inside the procedure would never execute."
  },
  {
    topic: "developing-procedures",
    prompt: "A program needs to draw squares, triangles, and pentagons. Why is one procedure drawPolygon(sides, length) with parameters better than three separate procedures drawSquare(), drawTriangle(), drawPentagon()?",
    choices: [
      "Parameters let one generalized procedure handle every case, eliminating duplicated logic",
      "The parameter version runs in less time because procedures with parameters are faster",
      "Separate procedures are not allowed in AP CSP pseudocode",
      "The parameter version removes the need to test the program"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Parameters generalize one procedure across many inputs — the essence of procedural abstraction. One tested implementation replaces three near-copies; any fix applies everywhere at once. Execution speed is not the motivation."
  },
  {
    topic: "developing-procedures",
    prompt: "Other parts of a program call calcAverage(scores) without knowing how the average is computed inside. Which abstraction concept does this illustrate, and what is its main benefit?",
    choices: [
      "Data abstraction; it hides the values of individual scores",
      "Procedural abstraction; callers only need the interface — name, parameters, return — not the internal steps, so the implementation can change freely",
      "Simulation; the procedure models a real-world calculation",
      "Heuristics; the procedure returns an approximate answer"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Procedural abstraction separates WHAT a procedure does (its interface) from HOW it does it (its body). Callers depend only on the interface, so the internals can be repaired or optimized without breaking any call site."
  },
  {
    topic: "developing-procedures",
    prompt: "Which TWO qualities must a Create-performance-task student-developed procedure have?",
    choices: [
      "It must take at least one parameter",
      "It must contain sequencing, selection, and iteration",
      "It must be the only procedure in the entire program",
      "It must return a value in every possible execution path"
    ],
    correct: [0, 1],
    multiSelect: true,
    explanation: "The official task requirements: the student-developed procedure must include a parameter and its algorithm must include sequencing, selection, and iteration. Programs may contain many procedures, and RETURN is optional in the pseudocode model."
  },
  {
    topic: "libraries",
    prompt: "A program imports a graphics library to draw charts. What does the library's API provide?",
    choices: [
      "The library's full source code so the program can edit it directly",
      "A specification of the available procedures — their names, parameters, and return values — so the program can call them correctly",
      "The hardware drivers the graphics card uses to render pixels",
      "A guarantee that every call will complete in under one second"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "An API is the documented contract for using a library: procedure names, parameters, return types, behavior. Callers depend on the specification, not the implementation, which stays hidden."
  },
  {
    topic: "libraries",
    prompt: "An API documents substring(str, start, length). A programmer writes substring(word, 2, 5) intending the characters from position 2 THROUGH 5. What most likely happens?",
    choices: [
      "It works as intended, because the API matches the programmer's intent",
      "It returns the wrong segment, because the third argument is a length (5 characters), not an ending position",
      "It crashes, because API arguments must always be variables",
      "It returns the length of word instead of a substring"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "APIs must be used exactly as specified. Here substring(word, 2, 5) returns 5 characters starting at position 2 — three more than intended. Reading the parameter descriptions is the exam-tested skill."
  },
  {
    topic: "libraries",
    prompt: "Which TWO statements about using software libraries are correct?",
    choices: [
      "Libraries provide pre-written, tested procedures that speed up development",
      "Importing a library requires the program to reimplement its procedures",
      "Libraries reduce bugs by relying on well-tested implementations of common needs",
      "A program must rewrite the library's source code before importing it"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "Libraries exist precisely so programs import tested, documented functionality instead of rebuilding common operations. Importing means using them as-is — never reimplementing or rewriting them."
  },
  {
    topic: "random-values",
    prompt: "How many different values can RANDOM(2, 8) return, and which values?",
    choices: [
      "6 values: 2 through 7",
      "7 values: 2 through 8 inclusive",
      "8 values: 1 through 8",
      "7 values: 3 through 9"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "RANDOM(a, b) returns an integer from a to b INCLUSIVE — b − a + 1 possibilities. RANDOM(2, 8) can return 2, 3, 4, 5, 6, 7, or 8: seven equally likely values."
  },
  {
    topic: "random-values",
    prompt: "A program should simulate a 30% chance of rain each day. Which condition inside an IF statement correctly expresses this?",
    choices: [
      "RANDOM(1, 3) = 1",
      "RANDOM(1, 100) ≤ 30",
      "RANDOM(0, 30) = 0",
      "RANDOM(1, 30) < 3"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "RANDOM(1, 100) produces 100 equally likely outcomes; testing ≤ 30 makes the condition true for exactly 30 of them — a 30% chance. This percent-of-100 pattern is the standard exam idiom."
  },
  {
    topic: "random-values",
    prompt: "A game must pick one element at random from the list names, which holds n elements. Which expression gives a valid random index?",
    choices: [
      "RANDOM(0, n)",
      "RANDOM(1, LENGTH(names))",
      "RANDOM(1, n + 1)",
      "RANDOM(LENGTH(names), 1)"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Valid indices are 1 through LENGTH(names). RANDOM(1, LENGTH(names)) hits exactly that range inclusive. Index 0 is invalid in AP pseudocode, and n + 1 points past the last element."
  },
  {
    topic: "simulations",
    prompt: "Which situation is the BEST candidate for simulation rather than a real-world experiment?",
    choices: [
      "Testing whether a new chair supports a person's weight",
      "Modeling how a new virus might spread through a population over a year",
      "Tasting a recipe to decide whether to add more salt",
      "Measuring the height of a building with a tape measure"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Simulation suits experiments that are dangerous, unethical, slow, or expensive in the real world — deliberately infecting a population is all four. The other scenarios are trivially and safely done directly."
  },
  {
    topic: "simulations",
    prompt: "A traffic simulation ignores weather entirely. What follows from this simplification?",
    choices: [
      "The simulation's predictions are equally accurate in all conditions",
      "The simulation may be inaccurate for rainy conditions, because an omitted real-world factor reduces fidelity",
      "The simulation is not a valid abstraction unless every factor is included",
      "The simulation must therefore also ignore time of day"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Every simulation is a simplification: developers choose which factors to include. Omitted factors (weather, here) are sources of inaccuracy in the situations they affect. Abstraction REQUIRES omitting something — validity comes from omitting the right things."
  },
  {
    topic: "simulations",
    prompt: "A simulation rolls two dice 10,000 times and counts how often doubles occur, estimating the probability. Why does running more trials improve the estimate?",
    choices: [
      "More trials change the true probability of doubles",
      "More random trials reduce the influence of unlucky streaks, so the observed ratio settles closer to the true probability",
      "The simulation's random generator becomes more random as it is used more",
      "More trials let the simulation include additional real-world factors"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The true probability never changes; large samples dampen random fluctuation so the measured frequency converges toward it. This is why simulations pair loops (many trials) with RANDOM (per-trial chance)."
  },
  {
    topic: "algorithmic-efficiency",
    prompt: "An algorithm's step count is 4n² + 10 for input size n. When n doubles from 500 to 1000, what happens to the number of steps?",
    choices: [
      "It doubles",
      "It stays roughly the same",
      "It roughly quadruples",
      "It increases by a constant 10 steps"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Quadratic growth: doubling n multiplies the n² term by 4. (500² = 250,000; 1000² = 1,000,000.) Still polynomial — reasonable time — but the growth rate is quadrupling, not doubling."
  },
  {
    topic: "algorithmic-efficiency",
    prompt: "Which algorithm exhibits UNREASONABLE time — infeasible even for moderately large inputs?",
    choices: [
      "An algorithm that checks each of n items once",
      "An algorithm that compares every pair of n items",
      "An algorithm that tries every possible subset of n items (2ⁿ subsets)",
      "An algorithm that halves its search space each step"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "2ⁿ growth is exponential: each added item doubles the work (n = 30 already exceeds a billion steps). Checking each item is linear (n), comparing all pairs is quadratic (n²), and halving is logarithmic (log n) — all polynomial and reasonable."
  },
  {
    topic: "algorithmic-efficiency",
    prompt: "Finding the truly optimal delivery route among 50 cities has no known reasonable-time algorithm. A programmer instead uses a rule that always visits the nearest unvisited city next, accepting a slightly longer route. What is this approach called?",
    choices: [
      "An undecidable solution",
      "A heuristic — an approximation that trades guaranteed optimality for reasonable time",
      "A brute-force algorithm",
      "A simulation of the optimal route"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "A heuristic finds a good-enough answer in reasonable time when the exact optimal solution is intractable. Brute force would try every route (exponential); the problem is decidable — just unreasonably slow to solve exactly."
  },
  {
    topic: "undecidable-problems",
    prompt: "Which problem is UNDECIDABLE — no algorithm can give the correct answer for every possible input?",
    choices: [
      "Determining whether a given sorted list of 1,000 numbers contains the value 7",
      "Determining whether an arbitrary program, run on arbitrary input, will ever finish or will loop forever",
      "Determining whether a number stored in a variable is even",
      "Determining the shortest path between two cities in a small map of 10 cities"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "This is the Halting Problem, proven undecidable by Turing: no algorithm works for ALL program/input pairs. Searching a specific list, testing evenness, and finding paths are all decidable — some just take many steps."
  },
  {
    topic: "undecidable-problems",
    prompt: "A student writes: \"Undecidable problems will be solved once we have faster computers.\" What is wrong with this statement?",
    choices: [
      "Nothing — faster hardware eventually resolves undecidable problems",
      "Undecidability is a mathematical impossibility: no algorithm can exist, so no amount of speed or cleverness can overcome it",
      "Only quantum computers are affected by undecidability",
      "Undecidable problems are undecidable only for very large inputs"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Undecidability is not a technology gap. It is a proven logical impossibility — no algorithm, on any hardware ever built, answers the problem correctly for all inputs. Speed addresses reasonable-vs-unreasonable time (3.17), a completely different limitation."
  },
  {
    topic: "undecidable-problems",
    prompt: "A program-verification tool correctly detects infinite loops in 95% of the programs it analyzes. Why does this NOT contradict the undecidability of the Halting Problem?",
    choices: [
      "It does contradict it — such a tool cannot exist",
      "Undecidability means no single algorithm is correct for ALL inputs; a tool can still work correctly on many specific cases",
      "The tool must be using a heuristic, which is the same thing as deciding the problem",
      "Undecidability applies only to programs with loops, and most programs have none"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Undecidability rules out an algorithm that is correct for EVERY input. Partial solutions — correct on restricted cases or most cases — remain possible; the theorem guarantees some program always defeats any purported complete solution."
  }
);
