window.questions = window.questions || [];

/* ==========================================================================
   AP CSP FIELD GUIDE — PRACTICE QUESTION BANK (PART 2)
   Big Idea 3, topics 3.1–3.9. Three AP-style items per topic.
   ========================================================================== */

questions.push(
  {
    topic: "variables-assignments",
    prompt: "What are the values of x and y after this code runs?\n\nx ← 4\ny ← 9\nx ← y\ny ← x",
    choices: [
      "x = 4, y = 9",
      "x = 9, y = 4",
      "x = 9, y = 9",
      "x = 4, y = 4"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "After x ← y, both hold 9. Then y ← x copies that same 9 back. Swapping requires a temporary variable — here the original 4 is overwritten before it can be saved."
  },
  {
    topic: "variables-assignments",
    prompt: "What is displayed after this code runs?\n\ncount ← 1\ncount ← count + 2\ncount ← count + 2\nDISPLAY(count)",
    choices: [
      "1",
      "2",
      "3",
      "5"
    ],
    correct: [3],
    multiSelect: false,
    explanation: "Each assignment re-evaluates the right side using the current value, then overwrites: 1 → 1+2 = 3 → 3+2 = 5. `count ← count + 2` is not an equation — it is read, add, store."
  },
  {
    topic: "variables-assignments",
    prompt: "Which statement correctly describes what happens when the assignment `score ← expression` executes?",
    choices: [
      "The expression is evaluated first, then its value is stored in score",
      "score and expression remain permanently equal as the program continues",
      "The value of score is evaluated first, then stored in expression",
      "The previous value of score is saved automatically in a backup variable"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Assignment evaluates the right-hand expression, then stores the result in the left-hand variable, destroying the old value. There is no persistent equality and no automatic backup."
  },
  {
    topic: "data-abstraction",
    prompt: "A program tracks an unlimited number of quiz scores. Why does storing the scores in a list scores manage complexity better than storing them in separate variables score1, score2, score3, ...?",
    choices: [
      "Lists store numbers faster than individual variables do",
      "The list lets one variable name hold all the scores and lets loops process any number of them",
      "Lists automatically correct errors in the scores as they are entered",
      "Individual variables cannot hold numeric values"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Data abstraction: one name represents the whole collection, and FOR EACH can traverse any number of elements — including counts decided at run time. Separate variables would require repetitive code that cannot loop and cannot scale."
  },
  {
    topic: "data-abstraction",
    prompt: "A list is defined as vals ← [\"a\", \"b\", \"c\", \"d\"]. What is the value of vals[2] in AP CSP pseudocode?",
    choices: [
      "\"a\"",
      "\"b\"",
      "\"c\"",
      "An error, because list indices start at 0"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "AP CSP pseudocode uses 1-based indexing: index 1 is the first element. vals[2] is the second element, \"b\". (Index 0 would not even be valid here.)"
  },
  {
    topic: "data-abstraction",
    prompt: "Which TWO statements correctly describe the list operations shown?\n\nnums ← [10, 20, 30]\nINSERT(nums, 2, 15)\nREMOVE(nums, 1)",
    choices: [
      "After INSERT, the list is [10, 15, 20, 30]",
      "After INSERT, the list is [10, 20, 15, 30]",
      "After REMOVE, the list is [15, 20, 30]",
      "After REMOVE, the list is [10, 20, 30]"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "INSERT places 15 at index 2 and shifts 20 and 30 right: [10, 15, 20, 30]. REMOVE then deletes index 1 (the 10) and shifts the rest left: [15, 20, 30]."
  },
  {
    topic: "mathematical-expressions",
    prompt: "What is the value of the expression 17 MOD 5?",
    choices: [
      "2",
      "3",
      "3.4",
      "4"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "MOD returns the integer remainder after division: 5 goes into 17 three times (5 × 3 = 15), leaving 17 − 15 = 2."
  },
  {
    topic: "mathematical-expressions",
    prompt: "Which expression correctly determines that the value stored in n is an even number?",
    choices: [
      "n / 2 = 0",
      "n MOD 2 = 0",
      "n MOD 2 = 2",
      "n = n MOD 2"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Even numbers divide by 2 with remainder 0, so n MOD 2 = 0 tests evenness. n MOD 2 can only be 0 or 1, so n MOD 2 = 2 is impossible, and division produces a quotient, not a remainder."
  },
  {
    topic: "mathematical-expressions",
    prompt: "What is the value of (4 + 6) * 3 MOD 4?",
    choices: [
      "2",
      "3",
      "10",
      "30"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Parentheses first: 4 + 6 = 10. Multiplication next: 10 × 3 = 30. MOD last: 30 MOD 4 = 2 (4 × 7 = 28, remainder 2)."
  },
  {
    topic: "strings",
    prompt: "Given word ← \"csp\", what is the value of concat(word, substring(word, 1, 1))?",
    choices: [
      "\"csp\"",
      "\"cspc\"",
      "\"cspp\"",
      "\"csppp\""
    ],
    correct: [1],
    multiSelect: false,
    explanation: "substring(word, 1, 1) takes 1 character starting at position 1: \"c\". Concatenation joins it to the end of word: \"csp\" + \"c\" = \"cspc\"."
  },
  {
    topic: "strings",
    prompt: "What is the value of len(\"a b c\")? (The string contains single spaces.)",
    choices: [
      "3",
      "4",
      "5",
      "6"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "len counts every character including spaces: a, space, b, space, c — five characters total."
  },
  {
    topic: "strings",
    prompt: "Given s ← \"binary\", what is the value of substring(s, 3, 2)?",
    choices: [
      "\"na\"",
      "\"nar\"",
      "\"in\"",
      "\"ary\""
    ],
    correct: [0],
    multiSelect: false,
    explanation: "substring(str, start, length): start at position 3 (n — positions are 1-based: b=1, i=2, n=3) and take 2 characters: \"na\". The second argument is a count, not an ending index."
  },
  {
    topic: "boolean-expressions",
    prompt: "What does the expression (5 > 3) AND (2 ≠ 2) evaluate to?",
    choices: [
      "true, because at least one part is true",
      "true, because AND only needs one true part",
      "false, because AND requires both parts to be true",
      "An error, because the parts use different operators"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "(5 > 3) is true; (2 ≠ 2) is false. AND is true only when both operands are true, so the whole expression is false. (OR is the operator that needs at least one true part.)"
  },
  {
    topic: "boolean-expressions",
    prompt: "For which values of age does the expression NOT (age ≥ 13 AND age ≤ 19) evaluate to true?",
    choices: [
      "Only ages 13 through 19",
      "Only ages below 13",
      "Only ages above 19",
      "Ages below 13 and ages above 19"
    ],
    correct: [3],
    multiSelect: false,
    explanation: "The inner expression is true exactly for teenagers (13–19). Negating it gives true everywhere else: under 13 or over 19. This is De Morgan's law in action — distributing NOT flips AND to OR and negates each part."
  },
  {
    topic: "boolean-expressions",
    prompt: "In a program, x = true and y = false. Which TWO expressions evaluate to true?",
    choices: [
      "x OR y",
      "x AND y",
      "NOT y",
      "NOT (x OR y)"
    ],
    correct: [0, 2],
    multiSelect: true,
    explanation: "OR is true with at least one true operand (true OR false = true), and NOT flips false to true. AND fails (true AND false = false), and NOT (x OR y) = NOT true = false."
  },
  {
    topic: "conditionals",
    prompt: "What is displayed when x = 7?\n\nIF (x > 10) {\n    DISPLAY(\"A\")\n} ELSE {\n    IF (x > 5) {\n        DISPLAY(\"B\")\n    } ELSE {\n        DISPLAY(\"C\")\n    }\n}",
    choices: [
      "A",
      "B",
      "C",
      "B and C"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "x > 10 is false, so the ELSE branch runs. Inside it, x > 5 (7 > 5) is true, so \"B\" displays. An IF/ELSE structure guarantees exactly one branch executes."
  },
  {
    topic: "conditionals",
    prompt: "How is an IF / ELSE IF / ELSE chain different from three separate IF statements written in a row?",
    choices: [
      "The chain evaluates every condition; separate IFs stop at the first true one",
      "In the chain, once one condition is true, the remaining branches are skipped; separate IFs each get evaluated",
      "They are identical in every situation",
      "Separate IF statements can only test numeric variables"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The chain is mutually exclusive: the first true condition runs and everything after is skipped. Separate IF statements are all evaluated, so several bodies can execute in the same pass."
  },
  {
    topic: "conditionals",
    prompt: "score = 85. Which code segment displays exactly one letter grade using the thresholds 90 and 80?",
    choices: [
      "IF (score ≥ 90) { DISPLAY(\"A\") }\nIF (score ≥ 80) { DISPLAY(\"B\") }",
      "IF (score ≥ 90) { DISPLAY(\"A\") } ELSE { IF (score ≥ 80) { DISPLAY(\"B\") } ELSE { DISPLAY(\"C\") } }",
      "DISPLAY(\"A\") and DISPLAY(\"B\") both, since both conditions are checked",
      "IF (score ≥ 80) { DISPLAY(\"B\") } ELSE IF (score ≥ 90) { DISPLAY(\"A\") }"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The nested IF/ELSE is mutually exclusive for every score: 85 fails ≥ 90, passes ≥ 80, and displays only \"B\". Choice A is unguarded — a score of 95 would display both \"A\" and \"B\". Choice D checks ≥ 80 first, so a 95 would display \"B\" and stop — the wrong grade."
  },
  {
    topic: "nested-conditionals-iteration",
    prompt: "What is displayed when temp = 95 and sunny = true?\n\nIF (temp > 80) {\n    IF (sunny) {\n        DISPLAY(\"pool\")\n    } ELSE {\n        DISPLAY(\"cloudy\")\n    }\n} ELSE {\n    DISPLAY(\"inside\")\n}",
    choices: [
      "pool",
      "cloudy",
      "inside",
      "pool and inside"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "The outer condition (95 > 80) is true, so the inner IF evaluates; sunny is true, so \"pool\" displays. The outer ELSE never runs, so \"inside\" is never displayed."
  },
  {
    topic: "nested-conditionals-iteration",
    prompt: "Which single condition is equivalent to this nested structure?\n\nIF (x > 0) {\n    IF (x < 10) {\n        DISPLAY(\"ok\")\n    }\n}",
    choices: [
      "IF (x > 0 OR x < 10) { DISPLAY(\"ok\") }",
      "IF (x > 0 AND x < 10) { DISPLAY(\"ok\") }",
      "IF (NOT (x > 0) AND NOT (x < 10)) { DISPLAY(\"ok\") }",
      "IF (x > 0) { DISPLAY(\"ok\") } ELSE { IF (x < 10) { DISPLAY(\"ok\") } }"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "The inner check runs only when the outer check passed, so both must hold: AND. The OR version would display \"ok\" for values like 50 (x > 0 true, x < 10 false), which the nested code does not."
  },
  {
    topic: "nested-conditionals-iteration",
    prompt: "What is the value of count after this code runs?\n\nnums ← [3, 8, 5, 12, 7]\ncount ← 0\nFOR EACH n IN nums {\n    IF (n MOD 2 = 0) {\n        count ← count + 1\n    }\n}",
    choices: [
      "2",
      "3",
      "5",
      "0"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "The loop visits all five elements; the conditional counts the even ones. 8 and 12 are even (MOD 2 = 0); 3, 5, 7 are odd. Loop + conditional + accumulator: count = 2."
  },
  {
    topic: "iteration",
    prompt: "What is the value of total after this code runs?\n\ncount ← 1\ntotal ← 0\nREPEAT UNTIL (count > 3) {\n    total ← total + count\n    count ← count + 1\n}",
    choices: [
      "3",
      "6",
      "10",
      "The loop never ends"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "REPEAT UNTIL runs while the condition is false: passes with count = 1, 2, 3 add 1 + 2 + 3 = 6; then count = 4 makes count > 3 true and the loop stops."
  },
  {
    topic: "iteration",
    prompt: "Which loop executes its body exactly 4 times, no matter what changes inside the body?",
    choices: [
      "REPEAT UNTIL (count = 4) { ... }",
      "REPEAT 4 TIMES { ... }",
      "FOR EACH item IN [10, 20] { ... }",
      "REPEAT UNTIL (false) { ... }"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "REPEAT n TIMES runs exactly n times by definition. REPEAT UNTIL depends on the condition (which the body can influence), FOR EACH depends on list length, and REPEAT UNTIL (false) can never terminate."
  },
  {
    topic: "iteration",
    prompt: "x starts at 9. How many times does DISPLAY run?\n\nREPEAT UNTIL (x = 0) {\n    DISPLAY(x)\n    x ← x − 2\n}",
    choices: [
      "4 times",
      "5 times",
      "9 times",
      "Forever — the loop never terminates"
    ],
    correct: [3],
    multiSelect: false,
    explanation: "x takes the values 9, 7, 5, 3, 1, −1, −3, ... — it skips 0 entirely, so the condition x = 0 is never true. An infinite loop: the terminating condition must actually be reachable."
  },
  {
    topic: "developing-algorithms",
    prompt: "maxVal should end as the largest value in the list nums. Which initialization and update correctly handle lists that contain only negative numbers?",
    choices: [
      "maxVal ← 0, then update when item > maxVal",
      "maxVal ← nums[1], then update when item > maxVal",
      "maxVal ← LENGTH(nums), then update when item > maxVal",
      "maxVal ← the last element checked, updated every pass regardless of comparison"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "Initializing with the FIRST element guarantees the starting candidate is an actual list value. Starting at 0 fails for all-negative lists (max would incorrectly stay 0); using the length confuses a count with a data value."
  },
  {
    topic: "developing-algorithms",
    prompt: "An algorithm must display how many values in a list are greater than 100. Which combination of building blocks solves it?",
    choices: [
      "Sequencing only: display LENGTH(list) in a single step",
      "Iteration only: loop through the list without any condition",
      "Iteration with selection: loop through the list, and inside the loop use an IF to increment a counter when item > 100",
      "Selection only: one IF statement tested against the whole list at once"
    ],
    correct: [2],
    multiSelect: false,
    explanation: "Counting = iteration (visit each element) + selection (test each element) + a counter variable (sequencing). All algorithms reduce to these three structures in combination."
  },
  {
    topic: "developing-algorithms",
    prompt: "Algorithm A sums a list with a FOR EACH loop. Algorithm B sums the same list with a REPEAT n TIMES loop using an index. What can be said about the two algorithms?",
    choices: [
      "They are equivalent, because both produce the same sum for every list",
      "They are not equivalent, because they use different loop forms",
      "Algorithm B is not an algorithm because it does not use FOR EACH",
      "Only Algorithm A is correct, because indices are not allowed in AP pseudocode"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "Equivalence is about behavior: identical outputs for every input. Different control structures can implement equivalent algorithms; index-based loops are perfectly valid pseudocode."
  },
  {
    topic: "lists",
    prompt: "What is displayed?\n\nvals ← [4, 8, 12]\nAPPEND(vals, 16)\nREMOVE(vals, 1)\nDISPLAY(LENGTH(vals))",
    choices: [
      "3",
      "4",
      "8",
      "12"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "APPEND makes the list [4, 8, 12, 16] (length 4); REMOVE deletes index 1 (the 4), leaving [8, 12, 16]. LENGTH reports 3."
  },
  {
    topic: "lists",
    prompt: "Starting with names ← [\"Ann\", \"Bob\", \"Cal\", \"Dee\"], which statement about INSERT(names, 2, \"Eli\") is correct?",
    choices: [
      "The list becomes [\"Ann\", \"Eli\", \"Bob\", \"Cal\", \"Dee\"] — later elements shift right",
      "The list becomes [\"Ann\", \"Eli\", \"Cal\", \"Dee\"] — Eli replaces Bob",
      "The list becomes [\"Ann\", \"Bob\", \"Cal\", \"Dee\", \"Eli\"] — INSERT always adds at the end",
      "An error occurs because index 2 is already occupied"
    ],
    correct: [0],
    multiSelect: false,
    explanation: "INSERT at an occupied index shifts that element and everything after it one position right; nothing is overwritten and the length grows by 1. (Replacing in place would be names[2] ← \"Eli\"; adding at the end is APPEND.)"
  },
  {
    topic: "lists",
    prompt: "A list langs holds n elements. Which expression always refers to the LAST element, whatever n is?",
    choices: [
      "langs[n − 1]",
      "langs[LENGTH(langs)]",
      "langs[LENGTH(langs) + 1]",
      "langs[0]"
    ],
    correct: [1],
    multiSelect: false,
    explanation: "With 1-based indexing, LENGTH(list) is simultaneously the count and the last index. Index 0 does not exist, n − 1 is off by one, and LENGTH + 1 points past the end."
  }
);
