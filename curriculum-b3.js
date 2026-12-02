/* ==========================================================================
   AP CSP FIELD GUIDE — COURSE KNOWLEDGE BASE (PART 2)
   Big Ideas 3, 4, 5 — official CED topics 3.1–5.6, appended to curriculum.
   ========================================================================== */

curriculum.push(
  {
    id: "algorithms-programming",
    number: "03",
    title: "Algorithms and Programming",
    weight: "30–35% of multiple-choice · the largest Big Idea",
    examNote: "Most of the multiple-choice section traces code: variable tables, boolean evaluation, loop traces, list traversals, and procedure calls. Practice hand-tracing until it is automatic.",
    summary: "The conceptual core of the course: variables, expressions, booleans, conditionals, iteration, lists, procedures, libraries, randomness, simulation, efficiency, and the provable limits of computation.",
    topics: [
      {
        id: "variables-assignments",
        code: "3.1",
        title: "Variables and Assignments",
        summary: "Variables are named memory locations holding values that change as a program runs; assignment evaluates the right side first, then stores the result, overwriting the old value.",
        sections: [
          {
            heading: "Variables and the Assignment Operator (AAP-2.A)",
            text: "A variable is an abstraction inside a program that holds a value — a named box in memory. Assignment, written with the left arrow (←) in AP pseudocode, evaluates the expression on the right and stores the result in the variable on the left. The previous value is destroyed.",
            bullets: [
              "<strong>Evaluate right, then store left:</strong> In `x ← expression`, the expression is fully computed before anything is stored.",
              "<strong>Destructive update:</strong> `x ← 3` then `x ← 7` leaves x holding 7; the 3 is gone.",
              "<strong>Not algebra:</strong> `count ← count + 1` is meaningless as an equation but standard in programming: read count, add 1, store the sum back.",
              "<strong>Types of values:</strong> a variable can hold a number, a Boolean (true/false), a string, or a list. Swapping values requires a temporary variable."
            ]
          },
          {
            heading: "Hand-Tracing Variables (the #1 exam skill)",
            text: "Write a table with one column per variable and update it after every line. Most multiple-choice 'what is the final value' questions are solved mechanically this way.",
            codeLabel: "swap trace",
            code: "a ← 5        // a=5\nb ← 10       // a=5,  b=10\ntemp ← a     // a=5,  b=10, temp=5\na ← b        // a=10, b=10, temp=5\nb ← temp     // a=10, b=5,  temp=5\nDISPLAY(a)   // 10\nDISPLAY(b)   // 5   (values swapped)"
          }
        ],
        memory: [
          "Assignment evaluates the right-hand expression first, then stores it, overwriting the old value.",
          "`count ← count + 1` increments a counter — the workhorse of loops.",
          "Swapping two variables requires a temporary variable.",
          "Trace on paper: one column per variable, updated line by line."
        ],
        confusion: {
          leftTitle: "Assignment (a ← b)",
          left: "Copies b's current value into a; later changes to b do not affect a.",
          rightTitle: "Mathematical equality (a = b)",
          right: "A statement that two quantities are permanently equal — not a storage operation."
        },
        related: ["mathematical-expressions", "data-abstraction", "iteration"]
      },
      {
        id: "data-abstraction",
        code: "3.2",
        title: "Data Abstraction",
        summary: "Lists bundle related values under one name, managing complexity: code scales with loops instead of dozens of near-identical scalar variables.",
        sections: [
          {
            heading: "Managing Complexity with Data Abstraction (AAP-1.D)",
            text: "Data abstraction is the practice of using a named collection — most importantly a list — to group related values so the rest of the program can treat them as one thing. This is a required Create performance task element and a recurring written-response prompt: you must explain how the list manages complexity.",
            bullets: [
              "<strong>The 'without the list' argument:</strong> To track 100 scores without a list you would need 100 separate variables (score1 … score100), could not traverse them with a loop, and would need 100 repetitive statements instead of one. With a list, one variable plus one loop handles any count — including counts decided at run time.",
              "<strong>1-based indexing:</strong> In AP pseudocode the first element is at index 1. For list L, L[1] is the first element and L[LENGTH(L)] is the last.",
              "<strong>Elements can be anything:</strong> numbers, strings, Booleans, or other lists — including mixed types.",
              "<strong>Assignment to elements:</strong> `L[i] ← value` replaces the element at index i."
            ]
          },
          {
            heading: "List Operations (AAP-1.D)",
            codeLabel: "core list operations",
            code: "scores ← [72, 88, 95]\nscores[2]              // 88  (1-based!)\nINSERT(scores, 2, 80)  // [72, 80, 88, 95]  length +1, later items shift right\nAPPEND(scores, 60)     // [72, 80, 88, 95, 60]  added at the end\nREMOVE(scores, 1)      // [80, 88, 95, 60]  later items shift left\nLENGTH(scores)         // 4"
          },
          {
            heading: "Why This Counts as Abstraction",
            text: "Like procedural abstraction, data abstraction hides detail: code that uses `scores` does not need to know how many elements exist or how they are stored. The name documents intent, operations hide mechanics, and the same code works unchanged as the data grows. In the Create task, name your list, say what it stores, and explain the complexity argument precisely."
          }
        ],
        memory: [
          "Lists manage complexity by grouping related data under one name (AAP-1.D).",
          "1-based indexing: first element is L[1]; last is L[LENGTH(L)].",
          "INSERT/APPEND grow a list; REMOVE shrinks it; elements after the change point shift.",
          "Create-task formula: name the list, describe its data, explain what the code would need without it."
        ],
        confusion: {
          leftTitle: "INSERT(aList, i, value)",
          left: "Places value at index i and shifts existing elements right — nothing is destroyed.",
          rightTitle: "aList[i] ← value",
          right: "Destructive replacement: overwrites whatever was stored at index i."
        },
        related: ["lists", "variables-assignments", "developing-procedures"]
      },
      {
        id: "mathematical-expressions",
        code: "3.3",
        title: "Mathematical Expressions",
        summary: "Arithmetic expressions combine values and operators under evaluation order rules; the MOD operator returns the integer remainder and unlocks even/odd and divisibility logic.",
        sections: [
          {
            heading: "Arithmetic and Evaluation Order (AAP-2.E)",
            text: "The AP pseudocode arithmetic operators are +, −, *, and /, following standard precedence: parentheses first, then multiplication and division, then addition and subtraction left to right. Numeric expressions evaluate to numbers; comparisons evaluate to Booleans.",
            bullets: [
              "`(3 + 4) * 2` → 14, but `3 + 4 * 2` → 11. Parentheses make intent explicit.",
              "<strong>MOD:</strong> `a MOD b` is the integer remainder of dividing a by b (AAP-2.E).",
              "<strong>Even/odd test:</strong> `n MOD 2 = 0` means even; `n MOD 2 = 1` means odd.",
              "<strong>Divisibility:</strong> `a MOD b = 0` means a is a multiple of b.",
              "<strong>Cyclic wrapping:</strong> MOD keeps values inside 0…b−1 — clock arithmetic (`hour MOD 12`), rotating through list positions."
            ]
          },
          {
            heading: "MOD Calculation Drill",
            codeLabel: "modulo examples",
            code: "7 MOD 3   = 1    // 3*2=6, remainder 1\n12 MOD 4  = 0    // exact division, remainder 0\n3 MOD 8   = 3    // 8 goes in 0 times, remainder 3\n15 MOD 2  = 1    // odd\n100 MOD 10 = 0   // divisible by 10"
          }
        ],
        memory: [
          "Precedence: parentheses, then * and /, then + and −, left to right.",
          "`a MOD b` = remainder after integer division.",
          "`n MOD 2 = 0` is the universal even-number test.",
          "MOD result is always in the range 0 to b−1 (for positive b)."
        ],
        confusion: {
          leftTitle: "Division (a / b)",
          left: "The quotient — how many times b fits into a (7 / 2 = 3.5).",
          rightTitle: "Modulo (a MOD b)",
          right: "The integer remainder left over (7 MOD 2 = 1)."
        },
        related: ["variables-assignments", "boolean-expressions", "conditionals"]
      },
      {
        id: "strings",
        code: "3.4",
        title: "Strings",
        summary: "Strings are ordered sequences of characters indexed from 1, joined by concatenation and measured or sliced with length and substring procedures.",
        sections: [
          {
            heading: "String Basics and 1-Based Indexing (AAP-2.F, AAP-2.G)",
            text: "A string is an ordered sequence of characters. String literals are written in quotes; a variable can hold a string. AP pseudocode indexes strings from 1, exactly like lists.",
            bullets: [
              "<strong>len(str):</strong> returns the number of characters, including spaces and punctuation.",
              "<strong>concat(str1, str2) or +:</strong> joins two strings end to end. \"3\" + \"4\" is \"34\", not 7 — concatenation is not addition.",
              "<strong>substring(str, start, length):</strong> returns the segment of length characters beginning at position start."
            ]
          },
          {
            heading: "String Trace",
            codeLabel: "string operations trace",
            code: "word ← \"COMPUTER\"\n//        1:C 2:O 3:M 4:P 5:U 6:T 7:E 8:R\n\nlen(word)              // 8\nsubstring(word, 4, 3)  // \"PUT\"\nsubstring(word, 1, 1)  // \"C\"\n\"AP \" + word           // \"AP COMPUTER\"\n// Classic pattern: build output from pieces\nDISPLAY(substring(word, 1, 4) + \"-\" + substring(word, 5, 4))  // COMP-UTER"
          }
        ],
        memory: [
          "Strings are 1-indexed sequences of characters; len counts every character including spaces.",
          "concatenation joins text; it never performs arithmetic.",
          "substring(str, start, length) — remember the second argument is a count, not an end index.",
          "\"42\" is text; 42 is a number — comparing or mixing them is a classic trap."
        ],
        confusion: {
          leftTitle: "String \"42\"",
          left: "Two characters stored as text; \"42\" + \"1\" is \"421\".",
          rightTitle: "Number 42",
          right: "A numeric value; 42 + 1 is 43."
        },
        related: ["variables-assignments", "lists", "mathematical-expressions"]
      },
      {
        id: "boolean-expressions",
        code: "3.5",
        title: "Boolean Expressions",
        summary: "Relational operators compare values and logical operators (NOT, AND, OR) combine Boolean results that evaluate strictly to true or false.",
        sections: [
          {
            heading: "Relational and Logical Operators (AAP-2.F, AAP-2.G)",
            text: "A Boolean expression evaluates to exactly true or false. Relational operators produce Booleans from comparisons: =, ≠, >, <, ≥, ≤. Logical operators combine Booleans: NOT, AND, OR.",
            bullets: [
              "<strong>AND:</strong> true only when BOTH operands are true.",
              "<strong>OR:</strong> true when AT LEAST ONE operand is true — including when both are true. English 'or' (exclusive) differs from computing 'or' (inclusive).",
              "<strong>NOT:</strong> inverts the truth value."
            ]
          },
          {
            heading: "Truth Tables",
            codeLabel: "complete truth table",
            code: "A       B       A AND B   A OR B    NOT A\ntrue    true    true      true      false\ntrue    false   false     true      false\nfalse   true    false     true      true\nfalse   false   false     false     true"
          },
          {
            heading: "De Morgan's Laws",
            text: "Negating a compound condition flips the operator and negates each part — heavily tested when questions ask what a condition means when false.",
            bullets: [
              "`NOT (A AND B)` ≡ `(NOT A) OR (NOT B)`",
              "`NOT (A OR B)` ≡ `(NOT A) AND (NOT B)`",
              "Example: NOT (age ≥ 13 AND age ≤ 19) is true when age < 13 OR age > 19."
            ]
          }
        ],
        memory: [
          "AND needs both true; OR needs at least one true; NOT inverts.",
          "Inclusive OR: true–true evaluates to true.",
          "De Morgan: distributing NOT flips AND↔OR and negates each operand.",
          "Relational operators compare; logical operators combine Boolean results."
        ],
        confusion: {
          leftTitle: "Exclusive OR (English)",
          left: "'Soup or salad' means choose exactly one, not both.",
          rightTitle: "Inclusive OR (computing)",
          right: "A OR B is true if A is true, B is true, or both are true."
        },
        related: ["conditionals", "mathematical-expressions", "iteration"]
      },
      {
        id: "conditionals",
        code: "3.6",
        title: "Conditionals",
        summary: "Selection executes different code blocks based on Boolean tests: single IF, two-branch IF/ELSE, and multi-branch IF/ELSE IF chains evaluated top to bottom.",
        sections: [
          {
            heading: "Selection Structures (AAP-2.H)",
            text: "Selection decides which statements execute based on a Boolean condition. Exactly the forms below appear on the exam:",
            bullets: [
              "<strong>IF:</strong> run the block only when the condition is true.",
              "<strong>IF / ELSE:</strong> run the first block when true, the second when false — exactly one branch always executes.",
              "<strong>IF / ELSE IF / ELSE:</strong> conditions are evaluated top to bottom; the first true condition runs and every later branch is skipped. ELSE (optional) runs when nothing matched."
            ]
          },
          {
            heading: "Tracing a Branch Chain",
            codeLabel: "grade classification trace",
            code: "score ← 85\n\nIF (score ≥ 90) {\n    grade ← \"A\"\n} ELSE {\n    IF (score ≥ 80) {      // checked: 85 ≥ 80 is true\n        grade ← \"B\"\n    } ELSE {\n        grade ← \"C\"\n    }\n}\n// Result: grade = \"B\""
          },
          {
            heading: "Independent IFs vs Else-If Chains",
            text: "A common exam trap: three separate IF statements all get evaluated, so multiple blocks can run; an IF/ELSE IF chain stops at the first match, so at most one block runs. Choosing between them changes program behavior even when every condition is identical.",
            codeLabel: "independent vs chained",
            code: "Independent IFs (all checked, several may run):\nIF (x > 0) { DISPLAY(\"positive\") }\nIF (x > 10) { DISPLAY(\"big\") }      // x = 15 prints BOTH lines\n\nElse-if chain (first match wins):\nIF (x > 10) { DISPLAY(\"big\") }\nELSE IF (x > 0) { DISPLAY(\"positive\") }   // x = 15 prints only \"big\""
          }
        ],
        memory: [
          "IF/ELSE guarantees exactly one of two blocks executes.",
          "Else-if chains evaluate top to bottom and stop at the first true condition.",
          "Sequential independent IFs are all evaluated; several blocks can execute.",
          "Nested conditionals can often be rewritten with AND for readability."
        ],
        confusion: {
          leftTitle: "Independent IF statements",
          left: "Every condition is tested; multiple bodies may execute in sequence.",
          rightTitle: "IF / ELSE IF ladder",
          right: "Mutually exclusive: only the first matching branch executes."
        },
        related: ["boolean-expressions", "nested-conditionals-iteration", "developing-algorithms"]
      },
      {
        id: "nested-conditionals-iteration",
        code: "3.7",
        title: "Nested Conditionals",
        summary: "Conditional statements can sit inside other conditionals, and loops can sit inside conditionals or other loops; tracing the exact execution path is the exam skill.",
        sections: [
          {
            heading: "Nested Conditionals (AAP-2.H.2)",
            text: "A nested conditional is an IF inside another IF. The inner condition is only evaluated when the outer condition is true. Nesting expresses dependent decisions: 'if A holds, then check whether B also holds'.",
            codeLabel: "nested conditional trace",
            code: "temp ← 95, sunny ← true\n\nIF (temp > 80) {\n    IF (sunny) {\n        DISPLAY(\"Pool day\")\n    } ELSE {\n        DISPLAY(\"Warm but cloudy\")\n    }\n} ELSE {\n    DISPLAY(\"Stay inside\")\n}\n// temp > 80 is true, so the inner IF runs; sunny is true -> \"Pool day\""
          },
          {
            heading: "Combining Selection and Iteration",
            text: "Loops frequently contain conditionals (filter or count elements meeting a criterion), and conditionals sometimes contain loops. Tracing questions combine both — track the loop counter AND the branch taken on each pass.",
            codeLabel: "loop + conditional trace",
            code: "nums ← [3, 8, 5, 12, 7]\ncount ← 0\nFOR EACH n IN nums {\n    IF (n MOD 2 = 0) {\n        count ← count + 1\n    }\n}\n// n=3 odd skip | n=8 even count=1 | n=5 skip | n=12 count=2 | n=7 skip\n// Final: count = 2 (two even numbers)"
          },
          {
            heading: "Rewriting Nested IFs as Compound Conditions",
            text: "Nested IF (outer A, inner B) is equivalent to a single IF with `A AND B` — a frequent 'equivalent code' question. The nested form lets you attach a separate ELSE to each level; the compound form is shorter and often clearer."
          }
        ],
        memory: [
          "Inner conditions evaluate only after the outer condition passes.",
          "Nested IF(A){ IF(B) } ≡ IF(A AND B) when there is no else on the inner level.",
          "When tracing loops with conditionals, record the branch taken every iteration.",
          "Counting/filtering patterns = loop + conditional + accumulator."
        ],
        confusion: {
          leftTitle: "Nested IF",
          left: "Inner check happens only when the outer check passed — dependent decisions.",
          rightTitle: "Sequential IFs",
          right: "Both checks always run — independent decisions."
        },
        related: ["conditionals", "iteration", "boolean-expressions"]
      },
      {
        id: "iteration",
        code: "3.8",
        title: "Iteration",
        summary: "Loops repeat code: REPEAT n TIMES for a known count, REPEAT UNTIL for a condition that stops the loop, and FOR EACH to visit every list element.",
        sections: [
          {
            heading: "The Three Loop Forms (AAP-2.J, AAP-2.K)",
            text: "Iteration repeats statements so programs can process data of any size. The AP reference sheet defines exactly three loop forms:",
            bullets: [
              "<strong>REPEAT n TIMES { }</strong> — runs the block exactly n times. Use when the count is known in advance.",
              "<strong>REPEAT UNTIL (condition) { }</strong> — checks the condition BEFORE each pass; the body runs while the condition is FALSE and stops the moment it becomes TRUE. Something inside the body must eventually make the condition true, or the loop runs forever.",
              "<strong>FOR EACH item IN list { }</strong> — visits every element of a list in order, binding each to item in turn."
            ]
          },
          {
            heading: "Loop Tracing",
            codeLabel: "REPEAT UNTIL trace",
            code: "count ← 1\ntotal ← 0\nREPEAT UNTIL (count > 3) {\n    total ← total + count\n    count ← count + 1\n}\n// Check 1>3? run: total=1, count=2\n// Check 2>3? run: total=3, count=3\n// Check 3>3? run: total=6, count=4\n// Check 4>3? TRUE -> stop.  total=6, count=4"
          },
          {
            heading: "Infinite Loops and Off-by-One Errors",
            text: "A loop that never reaches its terminating condition runs forever — typically because the loop variable is never updated inside the body, or the condition can never become true. An <strong>off-by-one error</strong> runs the body one time too many or too few, usually from confusing < with ≤ or misjudging 1-based index limits. Exam questions often show a loop and ask how many times the body executes: count passes by hand.",
            codeLabel: "infinite loop example",
            code: "x ← 10\nREPEAT UNTIL (x = 0) {\n    DISPLAY(x)\n    x ← x - 2     // 10, 8, 6, 4, 2, 0 -> stops\n}\n// But with x ← 9 : 9, 7, 5, 3, 1, -1, -3 ... NEVER equals 0. Infinite loop!"
          }
        ],
        memory: [
          "REPEAT n TIMES: exactly n executions.",
          "REPEAT UNTIL(cond): body runs while cond is FALSE; stop when cond becomes TRUE.",
          "FOR EACH visits every list element in order — never worry about indices.",
          "Every conditional loop must update state toward its stopping condition; count loop passes by hand in traces."
        ],
        confusion: {
          leftTitle: "REPEAT UNTIL (cond)",
          left: "AP convention: loops while cond is FALSE, halts when it turns TRUE.",
          rightTitle: "WHILE (cond) in Python/Java",
          right: "Industry convention: loops while cond is TRUE — the negation, not the same thing."
        },
        related: ["lists", "nested-conditionals-iteration", "conditionals"]
      },
      {
        id: "developing-algorithms",
        code: "3.9",
        title: "Developing Algorithms",
        summary: "Algorithms are precise sequences of steps built from sequencing, selection, and iteration; many algorithms can be expressed as combinations or adaptations of existing ones.",
        sections: [
          {
            heading: "What Makes an Algorithm (AAP-2.L foundations)",
            text: "An algorithm is a finite set of instructions that accomplishes a specific task: unambiguous steps, in an order, that terminate. Every algorithm — from sorting email to controlling a car — is built from exactly three control structures: <strong>sequencing</strong> (steps in order), <strong>selection</strong> (branching on conditions), and <strong>iteration</strong> (repetition). On the exam you must express algorithms both in pseudocode and in natural language, and trace what they produce.",
            bullets: [
              "<strong>Expressing algorithms:</strong> the same algorithm can be written as pseudocode, flowcharts, or plain English — the logic is language-independent.",
              "<strong>Existing algorithms are building blocks:</strong> summing/averaging a list, counting items meeting a condition, finding min/max, linear search — knowing these patterns lets you construct solutions by combination.",
              "<strong>Equivalence:</strong> two algorithms are equivalent if they produce the same output for every input. Equivalent algorithms can still differ in clarity and speed."
            ]
          },
          {
            heading: "The Standard Patterns",
            codeLabel: "four pattern templates",
            code: "SUM:       total ← 0                       COUNT:     hits ← 0\n           FOR EACH x IN list                         FOR EACH x IN list\n             total ← total + x                          IF (condition(x))\n                                                        hits ← hits + 1\n\nMAX:       max ← list[1]                   LINEAR SEARCH: found ← false\n           FOR EACH x IN list                             i ← 1\n             IF (x > max)                                 REPEAT UNTIL (found OR i > LENGTH(list))\n               max ← x                                      IF (list[i] = target)\n                                                              found ← true\n                                                            i ← i + 1"
          },
          {
            heading: "Developing by Combination",
            text: "The exam's 'create/modify an algorithm' questions reward composing known patterns: average = sum ÷ count; 'flag items expiring soon' = traversal + conditional + append to a results list. Start from the pattern that matches the data flow, then adapt initialization, condition, and update to the specific problem."
          }
        ],
        memory: [
          "Every algorithm = sequencing + selection + iteration.",
          "Algorithms can be expressed in pseudocode or natural language; be fluent in both directions.",
          "Memorize the four patterns: sum, count, max/min, linear search.",
          "Equivalent algorithms give identical outputs for all inputs — but may differ in efficiency."
        ],
        confusion: {
          leftTitle: "Algorithm",
          left: "The language-independent logical procedure itself.",
          rightTitle: "Program",
          right: "One concrete implementation of an algorithm in a particular language's syntax."
        },
        related: ["iteration", "conditionals", "lists", "algorithmic-efficiency"]
      },
      {
        id: "lists",
        code: "3.10",
        title: "Lists",
        summary: "Lists are ordered, 1-indexed collections that grow and shrink with INSERT, APPEND, REMOVE, and are measured with LENGTH.",
        sections: [
          {
            heading: "List Operations and Tracing (AAP-2.N)",
            text: "Building on 3.2's abstraction argument, this topic is the mechanical core: given a list and a sequence of operations, determine the resulting list. Elements shift on insert and remove — every exam trace hinges on tracking that shift.",
            bullets: [
              "<strong>INSERT(aList, i, value):</strong> places value at index i; elements formerly at i and beyond shift right; length +1.",
              "<strong>APPEND(aList, value):</strong> adds value at the end; length +1.",
              "<strong>REMOVE(aList, i):</strong> deletes the element at index i; elements after i shift left; length −1.",
              "<strong>LENGTH(aList):</strong> current element count — and the index of the last element, since indexing is 1-based.",
              "<strong>Reading and writing:</strong> `aList[i]` reads; `aList[i] ← value` replaces."
            ]
          },
          {
            heading: "Shift Trace",
            codeLabel: "list operations trace",
            code: "names ← [\"Ann\", \"Bob\", \"Dan\"]        // 1:Ann 2:Bob 3:Dan\nINSERT(names, 3, \"Cal\")              // [Ann, Bob, Cal, Dan]  Dan shifted 3->4\nREMOVE(names, 2)                     // [Ann, Cal, Dan]       Bob removed\nAPPEND(names, \"Eve\")                 // [Ann, Cal, Dan, Eve]\nnames[2] ← \"Cara\"                    // [Ann, Cara, Dan, Eve]\nDISPLAY(LENGTH(names))               // 4\nDISPLAY(names[LENGTH(names)])        // Eve (last element pattern)"
          }
        ],
        memory: [
          "1-based indexing everywhere: first = [1], last = [LENGTH(list)].",
          "INSERT/REMOVE shift subsequent elements; APPEND touches only the end.",
          "LENGTH both counts elements and names the last index.",
          "In traces, redraw the whole list after every operation."
        ],
        confusion: {
          leftTitle: "INSERT at occupied index",
          left: "Shifts the old occupant and everything after it right; no data lost.",
          rightTitle: "Assignment aList[i] ← value",
          right: "Overwrites the old occupant in place; length unchanged."
        },
        related: ["data-abstraction", "iteration", "binary-search"]
      },
      {
        id: "binary-search",
        code: "3.11",
        title: "Binary Search",
        summary: "Binary search finds a target in a SORTED list by repeatedly halving the search interval — logarithmic efficiency, but only on sorted data.",
        sections: [
          {
            heading: "The Halving Algorithm",
            text: "Binary search starts from the middle element of a sorted list. If the middle equals the target, stop. If the target is smaller, discard the entire upper half; if larger, discard the lower half. Repeat on the remaining segment. Each comparison eliminates half of what remains, so a list of n items needs at most about log₂(n) comparisons.",
            bullets: [
              "<strong>Strict precondition:</strong> the list must already be sorted. Binary search on unsorted data gives wrong answers — the classic exam trap.",
              "<strong>Linear search comparison:</strong> linear search checks items one by one and works on any list, needing up to n checks. Binary search is faster but requires sorted order.",
              "<strong>The halving numbers:</strong> 16 items → ≤4 checks; 1,024 items → ≤10; 1,048,576 items → ≤20 checks."
            ]
          },
          {
            heading: "Worked Trace",
            codeLabel: "binary search trace (target 42)",
            code: "Sorted list: [3, 8, 14, 19, 27, 33, 42, 55, 68, 71, 89, 94]\n\nStep 1: middle = 33. 42 > 33 -> discard left half\n        remaining: [42, 55, 68, 71, 89, 94]\nStep 2: middle = 68. 42 < 68 -> discard right half\n        remaining: [42, 55]\nStep 3: middle = 42. MATCH -> found in 3 comparisons\n\n(Linear search would have checked 7 items to reach 42.)"
          }
        ],
        memory: [
          "Binary search requires a sorted list; linear search works on any list.",
          "Each step discards half the remaining items: at most ≈log₂(n) comparisons.",
          "1,000,000 items: linear ≤ 1,000,000 checks; binary ≤ 20.",
          "If a question shows an unsorted list, binary search is simply not applicable."
        ],
        confusion: {
          leftTitle: "Linear search",
          left: "Sequential checks; any list; up to n comparisons.",
          rightTitle: "Binary search",
          right: "Halving checks; sorted lists only; up to ≈log₂(n) comparisons."
        },
        related: ["lists", "iteration", "algorithmic-efficiency"]
      },
      {
        id: "calling-procedures",
        code: "3.12",
        title: "Calling Procedures",
        summary: "Calling a procedure runs its statements; arguments fill the procedure's parameters, execution returns to the call site, and a RETURN value replaces the call expression.",
        sections: [
          {
            heading: "Calls, Arguments, and Control Flow (AAP-3.A, AAP-3.B)",
            text: "A procedure is a named group of statements. Calling it by name executes those statements, then control returns to the point just after the call. Values passed in are <strong>arguments</strong>; they are received by the procedure's <strong>parameters</strong>. A procedure that ends with `RETURN expression` produces a value — the call itself evaluates to that value and can be used inside a larger expression.",
            bullets: [
              "<strong>Flow:</strong> call → jump to procedure body (arguments bound to parameters) → body executes → RETURN sends a value back (or execution simply ends) → resume at the call site.",
              "<strong>Procedures with vs without return:</strong> DISPLAY-style procedures cause an effect (printing) but return nothing; RETURN-style procedures compute a value for the caller.",
              "<strong>Execution flow questions:</strong> exam traces require following calls in order, including calls made from inside other procedures.",
              "<strong>Effect of a call:</strong> the result of a procedure may be a return value, a displayed output, or a changed variable — identify which the question asks about."
            ]
          },
          {
            heading: "Call Trace",
            codeLabel: "procedure call trace",
            code: "PROCEDURE maxOfTwo(a, b) {\n    IF (a > b) {\n        RETURN a\n    } ELSE {\n        RETURN b\n    }\n}\n\nx ← maxOfTwo(14, 28)   // a=14, b=28 -> returns 28 -> x=28\nDISPLAY(maxOfTwo(3, 9) + 1)   // inner call = 9, then +1 -> displays 10"
          }
        ],
        memory: [
          "Arguments are the values passed at the call; parameters are the placeholders in the definition.",
          "RETURN immediately ends the procedure and hands back a value usable in expressions.",
          "After a call finishes, execution resumes right after the call site.",
          "Procedures either return a value or produce an effect (display/change) — know which is being asked."
        ],
        confusion: {
          leftTitle: "Parameter",
          left: "The named placeholder in the definition: PROCEDURE calc(x, y).",
          rightTitle: "Argument",
          right: "The actual value supplied in a call: calc(10, 20)."
        },
        related: ["developing-procedures", "variables-assignments", "iteration"]
      },
      {
        id: "developing-procedures",
        code: "3.13",
        title: "Developing Procedures",
        summary: "Procedural abstraction names a block of code so it can be reused and reasoned about by interface, not internals; parameters generalize one procedure to many cases.",
        sections: [
          {
            heading: "Procedural Abstraction (AAP-3.C, AAP-3.D)",
            text: "Procedural abstraction hides the details of how an operation works behind a named procedure with defined inputs (parameters) and outputs (return values). Callers need only the interface: what to pass, what comes back. This is one of the two required abstraction types on the exam, and a Create-task written response asks how it manages complexity in YOUR program.",
            bullets: [
              "<strong>Reuse:</strong> write once, call anywhere — a fix inside the procedure automatically benefits every call site.",
              "<strong>Generalization via parameters:</strong> drawPolygon(sides, length) replaces separate triangle, square, and pentagon code.",
              "<strong>Name documents intent:</strong> calcAverage(scores) explains itself; its body can change freely as long as behavior stays the same.",
              "<strong>Team decomposition:</strong> modules can be written independently once interfaces are agreed (ties to 1.1)."
            ]
          },
          {
            heading: "Layered Calls",
            codeLabel: "abstraction layers",
            code: "placeOrder(cart)                  // high level\n  └─ validates items, then calls:\n       computeSubtotal(cart)      // mid level\n         └─ calls priceOf(item)   // low level\nEach layer hides the details of the layer below it."
          },
          {
            heading: "The Create-Task Procedure Requirement",
            text: "Your student-developed procedure must include sequencing, selection, and iteration, take at least one parameter, and do work essential to the program's purpose. In the written response you name it, describe what its parameters receive, walk through its algorithm, and explain how it reduced complexity."
          }
        ],
        memory: [
          "Procedural abstraction = named procedure + parameters + return: hide how, expose what.",
          "Parameters generalize one procedure across many inputs.",
          "A change inside a procedure fixes every call site at once.",
          "Create task: your procedure needs a parameter and must contain sequencing, selection, and iteration."
        ],
        confusion: {
          leftTitle: "Procedural abstraction",
          left: "Hiding algorithm steps behind a callable named procedure.",
          rightTitle: "Data abstraction",
          right: "Grouping related values into a named collection such as a list."
        },
        related: ["calling-procedures", "data-abstraction", "libraries"]
      },
      {
        id: "libraries",
        code: "3.14",
        title: "Libraries",
        summary: "Libraries package reusable procedures behind an API; existing code, documentation, and open standards let developers build on tested work instead of starting from zero.",
        sections: [
          {
            heading: "Libraries and APIs (AAP-3.E, AAP-3.F)",
            text: "A software library contains procedures that may be used (imported) in other programs. The <strong>API</strong> — Application Programming Interface — is the specification of how to use those procedures: names, parameters, return types, and documented behavior, without exposing the implementation.",
            bullets: [
              "<strong>Why libraries:</strong> tested, optimized, well-documented code for common needs (math, graphics, networking) accelerates development and reduces bugs.",
              "<strong>Reading API documentation:</strong> the exam provides reference sheets and expects you to call specified procedures correctly — check parameter order and return type.",
              "<strong>Importing:</strong> programs import available libraries rather than reimplementing their functionality."
            ]
          },
          {
            heading: "Using an API Correctly",
            codeLabel: "API use pattern",
            code: "// API spec:  randomItem(aList) -> returns a random element of aList\n// Spec:       substring(str, start, length) -> segment of str\n\npick ← randomItem(menuOptions)        // correct: pass a list, get an element back\nfragment ← substring(word, 2, 3)      // start at index 2, take 3 characters\n\n// Wrong (order or count of arguments) = the exam's favorite API trap:\nfragment ← substring(word, 3, 2)      // a DIFFERENT result — start 3, take 2"
          }
        ],
        memory: [
          "Libraries provide pre-written, tested procedures that programs import.",
          "An API is the documented contract: procedure names, parameters, return types.",
          "APIs let independent systems interact without sharing implementation.",
          "Check the API spec's parameter order and count before calling anything on the exam."
        ],
        confusion: {
          leftTitle: "API",
          left: "The documentation/specification of how to call a library's procedures.",
          rightTitle: "Library implementation",
          right: "The internal source code that actually executes when procedures are called."
        },
        related: ["developing-procedures", "calling-procedures", "random-values"]
      },
      {
        id: "random-values",
        code: "3.15",
        title: "Random Values",
        summary: "RANDOM(a, b) produces a uniform random integer from a to b inclusive; random values drive games, sampling, and probability experiments.",
        sections: [
          {
            heading: "RANDOM(a, b) — Inclusive on Both Ends (AAP-3.H)",
            text: "The AP pseudocode procedure RANDOM(a, b) returns a random integer from a to b, inclusive of both endpoints. Each integer in the range is equally likely. This 'inclusive' detail decides many multiple-choice answers: RANDOM(1, 6) has SIX possible outcomes (simulating a die), not five.",
            bullets: [
              "<strong>Outcome count:</strong> RANDOM(a, b) has b − a + 1 equally likely outcomes.",
              "<strong>Coin flip:</strong> RANDOM(1, 2) — heads if it equals 1.",
              "<strong>Percent chance:</strong> to simulate a 70% event, test `RANDOM(1, 100) ≤ 70`.",
              "<strong>Uniformity:</strong> every value in the range has equal probability — the basis for fair simulations."
            ]
          },
          {
            heading: "Randomness in Programs",
            codeLabel: "random usage patterns",
            code: "die ← RANDOM(1, 6)               // 6 equally likely outcomes\nrollDoubles ← (RANDOM(1,6) = RANDOM(1,6))\n\n// 70% success trial:\nIF (RANDOM(1, 100) <= 70) { wins ← wins + 1 }\n\n// Random list element (any index, 1..LENGTH):\nwinner ← names[RANDOM(1, LENGTH(names))]"
          }
        ],
        memory: [
          "RANDOM(a, b) includes BOTH endpoints; outcome count = b − a + 1.",
          "RANDOM(1, 6) models a fair six-sided die.",
          "A p% event: RANDOM(1, 100) ≤ p.",
          "Random index into a list: RANDOM(1, LENGTH(list))."
        ],
        confusion: {
          leftTitle: "RANDOM(1, 10)",
          left: "Ten possible values (1 through 10 inclusive) — a common miscount is 9.",
          rightTitle: "Outcome probabilities",
          right: "All ten values are equally likely (1/10 each) because RANDOM is uniform."
        },
        related: ["simulations", "iteration", "lists"]
      },
      {
        id: "simulations",
        code: "3.16",
        title: "Simulations",
        summary: "Simulations are simplified models that imitate real systems, letting us experiment safely and cheaply where real trials are dangerous, slow, expensive, or impractical.",
        sections: [
          {
            heading: "Why Simulate (AAP-3.I)",
            text: "A simulation is an abstraction — a simplified representation — of a real-world process, run to observe outcomes. Simulation is the tool of choice when real experimentation is:",
            bullets: [
              "<strong>Dangerous:</strong> nuclear reactor failure scenarios, epidemic spread, spacecraft re-entry.",
              "<strong>Expensive:</strong> crash tests and aerodynamic studies before building physical prototypes.",
              "<strong>Too slow or too fast:</strong> galaxy collisions over billions of years; protein folding in microseconds.",
              "<strong>Ethically constrained:</strong> population and policy studies that cannot be trialed on real people."
            ]
          },
          {
            heading: "Every Simulation Omits Something",
            text: "Because a simulation is a simplification, its results are only as valid as its assumptions. Developers choose which factors to include; omitted variables (wind on a projectile, human behavior in traffic) create inaccuracies. Exam questions test whether you can identify a simplifying assumption and its consequence.",
            codeLabel: "simulation + randomness",
            code: "// Monte Carlo estimate of π by random darts (classic combination of 3.15 + 3.8)\ninside ← 0\nREPEAT 10000 TIMES {\n    x ← RANDOM(0, 1)      // conceptual: random point in the unit square\n    y ← RANDOM(0, 1)\n    IF (x*x + y*y <= 1) {\n        inside ← inside + 1\n    }\n}\n// ratio inside/total approximates π/4 — accuracy grows with more trials"
          }
        ],
        memory: [
          "Simulations are abstractions: simplified models of real systems.",
          "Used when real tests are dangerous, expensive, too slow/fast, or unethical.",
          "Every simulation omits real factors — identify the simplifying assumption on the exam.",
          "Simulations typically combine loops with RANDOM to run many trials."
        ],
        confusion: {
          leftTitle: "Simulation",
          left: "A computational model imitating a system — no physical experiment runs.",
          rightTitle: "Physical experiment",
          right: "Direct measurement of the real system in the real world."
        },
        related: ["random-values", "iteration", "extracting-information"]
      },
      {
        id: "algorithmic-efficiency",
        code: "3.17",
        title: "Algorithmic Efficiency",
        summary: "Efficiency measures how steps grow with input size n: polynomial growth is reasonable, exponential growth is unreasonable, and heuristics approximate answers to otherwise intractable problems.",
        sections: [
          {
            heading: "Reasonable vs Unreasonable Time (AAP-4.A)",
            text: "Efficiency is measured by how the number of steps scales as input size n grows — not by seconds on particular hardware. <strong>Reasonable</strong> (polynomial) time grows like n, n², n³ or log n: doubling input multiplies work by a bounded factor. <strong>Unreasonable</strong> time grows like 2ⁿ or n!: each added input item multiplies work, making moderate sizes unsolvable in practice.",
            bullets: [
              "<strong>Linear n:</strong> double input → double steps (summing a list).",
              "<strong>Logarithmic log n:</strong> double input → only one more step (binary search).",
              "<strong>Quadratic n²:</strong> double input → four times the steps (comparing every pair).",
              "<strong>Exponential 2ⁿ:</strong> adding ONE input item doubles the steps (trying every subset). n = 10 → 1,024 steps; n = 50 → over 10¹⁵.",
              "<strong>Decision shortcut:</strong> two nested loops over n items = n²; halving search = log n; trying all combinations = exponential."
            ]
          },
          {
            heading: "Growth Comparison",
            codeLabel: "step counts as n grows",
            code: "n:                 10          20            50\nlog n:              ~3           ~4            ~6\nn:                 10          20            50\nn²:               100         400         2,500\n2ⁿ:             1,024   1,048,576   1.13×10¹⁵  <- unreasonable\n\nPolynomial growth stays usable; exponential growth does not."
          },
          {
            heading: "Heuristics",
            text: "Some decidable problems have no known reasonable-time algorithm (e.g. optimal Traveling Salesperson). A <strong>heuristic</strong> is a technique that finds an acceptable — not necessarily optimal — solution in reasonable time: 'nearest city next' routing, greedy scheduling. Heuristics trade guaranteed optimality for feasibility."
          }
        ],
        memory: [
          "Reasonable = polynomial (n, n², log n); unreasonable = exponential (2ⁿ, n!).",
          "Nested loops over the same n items signal n²; halving signals log n.",
          "Binary search (log n) is more efficient than linear search (n) on sorted data.",
          "Heuristics give good-enough answers fast when exact optimal answers take unreasonable time."
        ],
        confusion: {
          leftTitle: "Heuristic solution",
          left: "Fast, reasonable time, approximately optimal — may miss the best answer.",
          rightTitle: "Exact algorithm",
          right: "Guaranteed optimal answer, but potentially exponential (unreasonable) time."
        },
        related: ["binary-search", "undecidable-problems", "developing-algorithms"]
      },
      {
        id: "undecidable-problems",
        code: "3.18",
        title: "Undecidable Problems",
        summary: "Some problems provably have no algorithm that answers them correctly for every input — a mathematical limit of computation, independent of hardware or ingenuity.",
        sections: [
          {
            heading: "Decidable vs Undecidable (AAP-4.B)",
            text: "A <strong>decidable</strong> problem is one an algorithm can always answer correctly for every possible input (it may be slow — slowness is the 3.17 issue, not decidability). An <strong>undecidable</strong> problem has been proven — mathematically, not just 'not yet solved' — to have no algorithm that gives the correct yes/no answer for all inputs. The famous example is the <strong>Halting Problem</strong>: no program can examine arbitrary program P and input x and always correctly determine whether P eventually stops or loops forever.",
            bullets: [
              "<strong>Not a technology gap:</strong> no faster processor, quantum computer, or future AI can decide an undecidable problem for all inputs. The impossibility is logical.",
              "<strong>Specific instances may be decidable:</strong> undecidability means no SINGLE algorithm works for ALL inputs; particular programs or restricted cases can often be analyzed fine.",
              "<strong>Exam framing:</strong> questions describe a task and ask whether it's decidable. 'Does this list contain the value 7?' — decidable (linear search). 'Will this program halt on every input?' — undecidable."
            ]
          },
          {
            heading: "Placing the Three Limit Concepts",
            codeLabel: "the three limits of computing",
            code: "REASONABLE TIME  (3.17): solvable exactly, but slow  -> use faster algorithm or heuristic\nUNREASONABLE TIME (3.17): solvable exactly, but exponential -> heuristic approximation\nUNDECIDABLE      (3.18): NO algorithm exists that is correct for all inputs\n                         -> no amount of speed or cleverness can fix this"
          }
        ],
        memory: [
          "Decidable: an algorithm answers correctly for every input (speed irrelevant to decidability).",
          "Undecidable: proven impossible for any algorithm to answer correctly for all inputs.",
          "The Halting Problem is the canonical undecidable problem.",
          "Undecidability is absolute — hardware and cleverness cannot overcome it."
        ],
        confusion: {
          leftTitle: "Intractable (unreasonable time)",
          left: "An exact algorithm exists; it just takes exponential time. Heuristics can approximate.",
          rightTitle: "Undecidable",
          right: "No correct algorithm exists for all inputs — approximation isn't the issue, impossibility is."
        },
        related: ["algorithmic-efficiency", "developing-algorithms", "binary-search"]
      }
    ]
  },
  {
    id: "computing-systems-networks",
    number: "04",
    title: "Computer Systems and Networks",
    weight: "11–15% of multiple-choice",
    examNote: "Expect packet-tracing scenarios, TCP vs UDP judgment calls, redundancy diagrams, and parallel speedup calculations.",
    summary: "How the Internet moves data with packets and open protocols, how redundancy creates fault tolerance, and how parallel and distributed computing scale performance.",
    topics: [
      {
        id: "internet",
        code: "4.1",
        title: "The Internet",
        summary: "The Internet is a decentralized packet-switched network of networks; open protocols and layered abstraction let billions of heterogeneous devices interoperate.",
        sections: [
          {
            heading: "Packets, Routers, and Open Standards (CSN-1.A, CSN-1.B)",
            text: "The Internet is a physical network of networks — not a single system — that carries data in <strong>packets</strong>: small chunks containing the data (payload) plus addressing and sequencing metadata (header). Devices called <strong>routers</strong> forward each packet hop by hop toward its destination address. Because files travel as many independent packets, they can take different routes and are reassembled at the destination.",
            bullets: [
              "<strong>Open standards:</strong> Internet protocols are publicly documented and non-proprietary, so anyone can build compatible hardware/software — the reason the network grew to global scale.",
              "<strong>Scalability of packets:</strong> no dedicated end-to-end circuit is needed; links are shared efficiently by interleaving packets from many conversations.",
              "<strong>Redundant paths:</strong> because many routes exist between any two points, the network keeps functioning when individual links or routers fail (see 4.2)."
            ]
          },
          {
            heading: "The Protocol Layers (CSN-1.C)",
            text: "Internet protocols are organized in layers, each providing services to the layer above and using the layer below. The exam expects you to know the sequence: application → transport → internet → network access.",
            codeLabel: "the four layers in order",
            code: "4  APPLICATION     HTTP/HTTPS, DNS, email  -> formats data for the user's task\n3  TRANSPORT       TCP / UDP               -> end-to-end delivery of packets\n2  INTERNET        IP (IPv4/IPv6)          -> addressing and routing between networks\n1  NETWORK ACCESS  Ethernet, Wi-Fi, fiber  -> physical transmission of bits\n\nSending: data is wrapped downward (each layer adds its header).\nReceiving: headers are stripped upward until the app reads the data."
          },
          {
            heading: "TCP vs UDP, DNS, and the WWW (CSN-1.D, CSN-1.E)",
            text: "Two transport protocols implement delivery differently, and the exam loves the judgment call between them:",
            bullets: [
              "<strong>TCP</strong> guarantees delivery and correct ordering: it numbers packets, acknowledges receipt, and retransmits losses. Used for web pages, email, file transfer — anywhere completeness matters.",
              "<strong>UDP</strong> sends packets without handshakes, acknowledgments, or retransmission. Faster and lighter, tolerating occasional loss — used for live video, gaming, voice.",
              "<strong>World Wide Web:</strong> a system of linked information (pages) accessed through the Internet using HTTP(S) — an application ON the Internet, not the Internet itself.",
              "<strong>DNS:</strong> the system that translates human-friendly names (collegeboard.org) into IP addresses, so applications don't need to memorize numbers.",
              "<strong>Fault-tolerant systems can still fail:</strong> redundancy reduces risk but cannot eliminate it; large-scale outages remain possible (CSN-1.E)."
            ]
          }
        ],
        memory: [
          "Packets = payload + header; routers forward packets; reassembly happens at the destination.",
          "Layer order bottom-up: network access → internet (IP) → transport (TCP/UDP) → application (HTTP/DNS).",
          "TCP = reliable, ordered, retransmits; UDP = fast, connectionless, no guarantees.",
          "The Web and email are applications that run ON the Internet; DNS maps names to IP addresses."
        ],
        confusion: {
          leftTitle: "The Internet",
          left: "The underlying global network of networks carrying packets via IP/TCP/UDP.",
          rightTitle: "The World Wide Web",
          right: "One application on the Internet: hyperlinked documents fetched over HTTP(S)."
        },
        related: ["fault-tolerance", "binary-numbers", "safe-computing"]
      },
      {
        id: "fault-tolerance",
        code: "4.2",
        title: "Fault Tolerance",
        summary: "Redundant connections let a network route around failed components; a system is fault tolerant when it keeps working despite the failure of individual parts.",
        sections: [
          {
            heading: "Redundancy Creates Fault Tolerance (CSN-1.F, CSN-1.G)",
            text: "<strong>Fault tolerance</strong> is the ability of a system to continue functioning despite component failures. The Internet achieves it through <strong>redundancy</strong>: multiple pathways between any two points. If one router or link fails, dynamic routing protocols send packets along alternate paths automatically — no single point of failure, no human intervention.",
            bullets: [
              "<strong>Single point of failure:</strong> if two nodes connect only through node C, then C's failure disconnects them. Adding a direct A–B link removes the single point of failure.",
              "<strong>Reading network diagrams:</strong> exam questions show graphs and ask whether communication survives a given failure. Check that at least one intact path remains between the communicating nodes.",
              "<strong>Trade-off:</strong> redundancy costs money and complexity; systems balance resilience against those costs."
            ]
          },
          {
            heading: "Analyzing a Redundant Topology",
            codeLabel: "redundant network diagram",
            code: "        [A]                         [A]\n       /   \\                       /   \\\n     [B]   [C]                   [B]   [C]\n       \\   /                       \\   /\n        [D]                         [D]\n\nTwo independent paths A->D exist. If B fails: A->C->D still delivers.\nIf BOTH B and C fail, A and D are disconnected - redundancy is finite,\nbut each additional path increases fault tolerance."
          }
        ],
        memory: [
          "Fault tolerance = system keeps working despite component failure.",
          "Redundancy (multiple independent paths) is the mechanism that provides it.",
          "In diagrams, verify an intact path exists between the two communicating nodes after the stated failure.",
          "Redundancy reduces but does not eliminate risk of total failure."
        ],
        confusion: {
          leftTitle: "Redundancy",
          left: "The structural investment: extra links, routers, backup paths.",
          rightTitle: "Fault tolerance",
          right: "The resulting property: service continues when a component fails."
        },
        related: ["internet", "parallel-distributed", "safe-computing"]
      },
      {
        id: "parallel-distributed",
        code: "4.3",
        title: "Parallel and Distributed Computing",
        summary: "Parallel computing runs sub-tasks simultaneously on multiple cores of one machine; distributed computing coordinates networked machines; speedup compares sequential vs parallel time.",
        sections: [
          {
            heading: "Sequential vs Parallel vs Distributed (CSN-2.A)",
            text: "<strong>Sequential</strong> solutions run one process at a time: total time is the sum of all parts. <strong>Parallel</strong> computing breaks a problem into sub-tasks executed simultaneously on separate processors of one computer. <strong>Distributed</strong> computing spreads sub-tasks across multiple networked computers that communicate by passing messages — enabling problems (climate models, web search indexes) too large for any single machine.",
            bullets: [
              "<strong>Speedup formula:</strong> speedup = sequential time ÷ parallel time. 100s sequential solved in 25s parallel → speedup 4.",
              "<strong>Why speedup is rarely perfect:</strong> sub-tasks have different sizes, some parts can't be parallelized, and coordination/communication adds overhead.",
              "<strong>Efficiency follow-up:</strong> parallel efficiency = speedup ÷ number of processors — a 4× speedup on 8 cores is only 50% efficient."
            ]
          },
          {
            heading: "Timeline Comparison",
            codeLabel: "execution timeline",
            code: "Sequential (1 core):  [ A:10s ][ B:10s ][ C:10s ]            total 30s\n\nParallel (3 cores):   core1 [ A:10s ]\n                      core2 [ B:10s ]                        total 10s\n                      core3 [ C:10s ]                        speedup = 30/10 = 3\n\nIf A must finish before B starts (dependency), parallelism cannot overlap\nthem - dependencies limit achievable speedup."
          }
        ],
        memory: [
          "Parallel = many cores, one machine. Distributed = many networked machines passing messages.",
          "Speedup = sequential time ÷ parallel time.",
          "Speedup is limited by dependencies, uneven sub-task sizes, and coordination overhead.",
          "Distributed systems also gain fault tolerance: work can shift when machines fail."
        ],
        confusion: {
          leftTitle: "Parallel computing",
          left: "Multiple processors within one physical machine sharing memory.",
          rightTitle: "Distributed computing",
          right: "Multiple autonomous computers coordinating over a network."
        },
        related: ["fault-tolerance", "algorithmic-efficiency", "internet"]
      }
    ]
  },
  {
    id: "impact-computing",
    number: "05",
    title: "Impact of Computing",
    weight: "21–26% of multiple-choice",
    examNote: "Scenario-driven questions: identify the harmed stakeholder, the source of bias, the privacy risk, or the correct legal/ethical classification.",
    summary: "The effects of computing innovations on people: benefits and harms, the digital divide, bias, crowdsourcing, legal and ethical concerns, and safe computing.",
    topics: [
      {
        id: "beneficial-harmful-effects",
        code: "5.1",
        title: "Beneficial and Harmful Effects",
        summary: "Every computing innovation has effects that are both beneficial and harmful — and effects can differ across groups of people; responsible design anticipates unintended consequences.",
        sections: [
          {
            heading: "Dual Effects and Different Stakeholders (IOC-1.A)",
            text: "Computing innovations ripple through medicine, communication, commerce, and governance — and every ripple has two sides. The framework's central claim: an innovation's effects are not uniform. A feature that benefits one group may harm another, and harm can fall on people who never agreed to it.",
            bullets: [
              "<strong>Navigation apps:</strong> benefit — faster routes and emergency response; harm — cut-through traffic and pollution on quiet residential streets.",
              "<strong>Smart speakers:</strong> benefit — accessibility for users with motor impairments; harm — always-on microphones and recordings in private spaces.",
              "<strong>Social platforms:</strong> benefit — instant global connection and disaster coordination; harm — viral misinformation and engagement-optimized harms to mental health.",
              "<strong>Stakeholder analysis:</strong> ask who benefits, who bears the cost, and who was excluded from the design conversation — the exam rewards this structure."
            ]
          },
          {
            heading: "Analyzing Any Innovation",
            codeLabel: "impact analysis template",
            code: "Innovation: [name]\nIntended benefit:  who gains what?\nUnintended harm:   what side effect, for whom?\nDifferent groups:  who is helped vs hurt by the SAME feature?\nMitigation:        what design/policy change would reduce the harm?"
          }
        ],
        memory: [
          "Every innovation has both beneficial and harmful effects (IOC-1.A).",
          "Effects differ across groups: the same feature can help one population and hurt another.",
          "Unintended consequences are predictable subject matter — always name a specific harmed group.",
          "Strong answers pair each benefit with a concrete harm and a stakeholder for each."
        ],
        confusion: {
          leftTitle: "Intended benefit",
          left: "The designed purpose: help drivers find parking quickly downtown.",
          rightTitle: "Unintended harm",
          right: "The side effect: more circling traffic, emissions, and congestion on nearby blocks."
        },
        related: ["digital-divide", "computing-bias", "safe-computing"]
      },
      {
        id: "digital-divide",
        code: "5.2",
        title: "Digital Divide",
        summary: "Access to computing and the Internet varies by demographics and geography, raising issues of equity and of who benefits from technology.",
        sections: [
          {
            heading: "What the Digital Divide Is (IOC-1.B)",
            text: "The digital divide is the differing access to computing devices and high-speed Internet across demographics (income, race, age) and geographies (rural vs urban, developed vs developing regions). It matters because Internet access increasingly gates education, job applications, healthcare, and government services — those on the wrong side of the divide are doubly disadvantaged.",
            bullets: [
              "<strong>Infrastructure causes:</strong> rural and low-income areas often lack broadband; connecting them is costly and slow.",
              "<strong>Economic causes:</strong> device and service costs exclude low-income households.",
              "<strong>Knowledge/fluency causes:</strong> digital literacy gaps by age and education limit effective use even where access exists.",
              "<strong>Mitigations:</strong> public access points (libraries), community Wi-Fi, subsidized service, simpler multilingual interfaces, and distributed computing projects that need only modest devices."
            ]
          },
          {
            heading: "Divide vs Accessibility",
            text: "Keep two concepts distinct. The digital divide is about <em>whether people can access technology at all</em> (infrastructure, cost, literacy). Accessibility is about <em>whether technology can be used by people with disabilities</em> once they have it (screen-reader compatibility, captions, contrast, keyboard navigation). Both are equity issues; exam questions hinge on which one a scenario describes."
          }
        ],
        memory: [
          "The digital divide = unequal access to devices and Internet across demographics and geography (IOC-1.B).",
          "Causes: infrastructure gaps, cost, and digital literacy.",
          "Mitigations: public access, subsidies, community networks, simpler design.",
          "Divide = can you get online; accessibility = can you use it with a disability."
        ],
        confusion: {
          leftTitle: "Digital divide",
          left: "A rural household without broadband cannot access telehealth at all.",
          rightTitle: "Accessibility barrier",
          right: "A broadband household where a blind user cannot navigate the telehealth site."
        },
        related: ["beneficial-harmful-effects", "computing-bias", "crowdsourcing"]
      },
      {
        id: "computing-bias",
        code: "5.3",
        title: "Computing Bias",
        summary: "Bias enters computing innovations through flawed data, biased training examples, and developers' blind spots — producing systematic unfairness in automated decisions.",
        sections: [
          {
            heading: "How Bias Creeps In (IOC-1.C)",
            text: "Computing innovations reflect their creators and their data. Bias — systematic unfairness toward groups — enters through concrete mechanisms, and the exam expects you to identify them:",
            bullets: [
              "<strong>Biased training data:</strong> machine-learning models learn historical patterns; if past loan or hiring decisions were discriminatory, the model reproduces that discrimination at scale.",
              "<strong>Unrepresentative samples:</strong> facial recognition trained mostly on light-skinned faces shows dramatically higher error rates on darker-skinned users.",
              "<strong>Developer blind spots and homogeneous teams:</strong> homogeneous teams miss use cases and failure modes for populations they don't represent — the collaboration connection to 1.1.",
              "<strong>Proxy variables:</strong> even when protected attributes are removed, correlated features (zip code, past purchases) can reintroduce discrimination."
            ]
          },
          {
            heading: "Mitigating Bias",
            text: "Mitigation is a process, not a patch: audit datasets for representativeness; assemble diverse development teams; test error rates separately across demographic groups before deployment; monitor after release. Exam questions typically present a biased system and ask which practice would most directly reduce the harm."
          }
        ],
        memory: [
          "Bias enters via flawed data, unrepresentative training samples, and developers' blind spots (IOC-1.C).",
          "Models trained on discriminatory history reproduce discrimination at scale.",
          "Diverse teams and demographic-specific error audits are the direct mitigations.",
          "Removing a protected attribute doesn't remove bias — correlated proxies can restore it."
        ],
        confusion: {
          leftTitle: "Algorithmic bias",
          left: "Systematic unfair treatment of a group, baked into data or design.",
          rightTitle: "Random software bug",
          right: "An unintentional defect affecting all users indiscriminately."
        },
        related: ["collaboration", "extracting-information", "beneficial-harmful-effects"]
      },
      {
        id: "crowdsourcing",
        code: "5.4",
        title: "Crowdsourcing",
        summary: "Crowdsourcing obtains work, data, funding, or content from large online communities — including citizen science — connecting new knowledge to existing knowledge at scale.",
        sections: [
          {
            heading: "The Crowd as a Resource (IOC-1.D)",
            text: "Crowdsourcing is the practice of obtaining information, content, services, or funding by soliciting contributions from a large online community rather than from employees or suppliers. It turns distributed human effort into a computational-scale resource.",
            bullets: [
              "<strong>Citizen science:</strong> public participation in real research — eBird bird counts, Galaxy Zoo image classification, street-level mapping — producing datasets no lab could gather.",
              "<strong>Crowdfunding:</strong> raising capital from many small contributions (Kickstarter, GoFundMe).",
              "<strong>Collaborative knowledge:</strong> Wikipedia and OpenStreetMap distribute authorship and verification across thousands of volunteers.",
              "<strong>Connection to distributed computing:</strong> crowdsourcing organizes human contributors; distributed computing (4.3) organizes machines. The exam tests exactly this distinction."
            ]
          }
        ],
        memory: [
          "Crowdsourcing solicits data, labor, content, or funding from large online communities (IOC-1.D).",
          "Citizen science is crowdsourced scientific data collection by the public.",
          "Crowdsourcing = people contributing; distributed computing = machines contributing.",
          "Community moderation/verification is what keeps crowdsourced content usable."
        ],
        confusion: {
          leftTitle: "Crowdsourcing",
          left: "Human volunteers classify galaxy images on their own laptops.",
          rightTitle: "Distributed computing",
          right: "Volunteers donate idle processor cycles that a program coordinates."
        },
        related: ["digital-divide", "parallel-distributed", "legal-ethical-concerns"]
      },
      {
        id: "legal-ethical-concerns",
        code: "5.5",
        title: "Legal and Ethical Concerns",
        summary: "Computing innovations raise legal questions — copyright, licensing, open source — and ethical responsibilities around material created by others.",
        sections: [
          {
            heading: "Intellectual Property (IOC-1.E)",
            text: "Digital content is effortless to copy and redistribute, which is exactly why legal frameworks exist to protect creators — and why the exam tests whether you can classify a scenario:",
            bullets: [
              "<strong>Copyright:</strong> automatic protection of original works (code, music, text, images) — the creator controls copying, distribution, and modification.",
              "<strong>Open source:</strong> software released with source code available for inspection, modification, and redistribution under licenses (e.g. MIT, GPL). Free to reuse, but its license terms still bind you.",
              "<strong>Open access:</strong> research published online free of charge and most copyright restrictions.",
              "<strong>Creative Commons:</strong> standardized licenses letting creators grant predefined reuse permissions (attribution, non-commercial, share-alike).",
              "<strong>Public domain:</strong> works with no copyright restrictions at all — expired or waived. Anything goes."
            ]
          },
          {
            heading: "Ethical Use of Others' Work",
            text: "Beyond legality lies ethics: using someone's data, code, or media without attribution is wrong even where technically permitted, and license terms (attribution, share-alike) are binding obligations. In the Create performance task, attribution of borrowed material is an integrity requirement."
          }
        ],
        memory: [
          "Copyright automatically protects original works; permissions must come from the holder.",
          "Open source = inspectable, modifiable source under license terms; open access = free research publication.",
          "Creative Commons licenses grant conditional reuse; public domain has no restrictions.",
          "Attribution is both legally expected (via licenses) and ethically required."
        ],
        confusion: {
          leftTitle: "Open source",
          left: "Source code available under a license that may still impose conditions (attribution, share-alike).",
          rightTitle: "Public domain",
          right: "No rights reserved — reuse without permission or conditions."
        },
        related: ["collaboration", "crowdsourcing", "safe-computing"]
      },
      {
        id: "safe-computing",
        code: "5.6",
        title: "Safe Computing",
        summary: "Security risks — malware, phishing, keylogging — and privacy concerns around PII demand protective measures: encryption, MFA, and careful data sharing.",
        sections: [
          {
            heading: "PII and Privacy (IOC-1.F, IOC-1.G)",
            text: "Personally identifiable information (PII) is any data that can identify you directly or in combination with other data: name, Social Security number, birth date, address, phone, email, and even search history and cookies in aggregate. Programs and platforms collect PII deliberately and incidentally; sharing it — or losing it — carries real harm.",
            bullets: [
              "<strong>Risks of revealing PII:</strong> identity theft, targeted scams, stalking via geolocation, and profiling by data brokers.",
              "<strong>Cookie/tracking trail:</strong> browsing and search histories combine into detailed profiles even without a name attached.",
              "<strong>Privacy trade-offs:</strong> the same data that enables personalized medicine, maps, and recommendations enables surveillance; safety features can reduce privacy, and privacy measures can reduce security visibility."
            ]
          },
          {
            heading: "Threats and Defenses (IOC-1.G, IOC-1.H)",
            text: "Malware is malicious software — viruses, keyloggers that record keystrokes, ransomware that encrypts files for extortion, phishing that deceives users into revealing credentials. Defenses layer human habits with technical measures:",
            bullets: [
              "<strong>Multi-factor authentication (MFA):</strong> requiring two or more verification factors — something you know (password), have (phone/token), or are (biometric) — so a stolen password alone is insufficient.",
              "<strong>Encryption/decryption:</strong> scrambling data so only authorized parties can read it; encrypted transmission protects PII in transit.",
              "<strong>Virus scanning software:</strong> detects and removes known malware; keep it updated.",
              "<strong>Human defenses:</strong> verify senders before clicking, resist urgency pressure, never reuse passwords — phishing attacks people, not machines."
            ]
          }
        ],
        memory: [
          "PII = any data identifying a person directly or in combination (IOC-1.F).",
          "Malware examples to know: viruses, keyloggers, ransomware; phishing deceives the USER, not the machine.",
          "MFA requires ≥2 factors across knowledge / possession / inherence.",
          "Encryption protects data in transit; virus scanners defend endpoints; skepticism defends accounts."
        ],
        confusion: {
          leftTitle: "Phishing",
          left: "Social deception — a fake bank email harvesting your password.",
          rightTitle: "Keylogging",
          right: "Technical capture — malware recording keystrokes regardless of how careful you are."
        },
        related: ["internet", "legal-ethical-concerns", "beneficial-harmful-effects"]
      }
    ]
  }
);
