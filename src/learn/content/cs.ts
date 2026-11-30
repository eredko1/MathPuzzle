import { lesson } from '../types'

export const csLessons = [
  lesson({
    id: 'cs-bubble-sort', subject: 'cs', title: 'Bubble sort, line by line', level: 1, minutes: 4,
    summary: 'The simplest sort: how the loops work, why it is slow, and how to spot a bug.',
    body: `**Bubble sort** repeatedly walks through a list, swapping neighbors that are in the wrong order. Big values "bubble" to the end.

\`\`\`c
void bubble(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
    }
}
\`\`\`

## How it works
- After the **first pass** of the inner loop, the largest value is at the end. After the second pass, the second largest sits right before it, and so on.
- That is why the inner loop can stop earlier each time: the last $i$ items are already in place.
- The **swap** uses a temporary variable. Without it you would overwrite one value and lose it.

! To sort **descending** instead, flip the comparison: swap when \`a[j] < a[j + 1]\`.

## Cost
Two nested loops over $n$ items means about $n^2/2$ comparisons: **O(n²)** in the worst case. A common tweak, stopping when a whole pass makes no swaps, makes an already-sorted list take only **O(n)**.

## Typical bugs to spot
- **Off-by-one:** using \`j < n\` instead of \`j < n - 1\` reads \`a[j + 1]\` past the end of the array.
- **Wrong comparison:** \`>=\` swaps equal items needlessly (and breaks stability).
- **Missing temp:** \`a[j] = a[j + 1]; a[j + 1] = a[j];\` leaves both slots with the same value.

Bubble sort is rarely used in practice. Merge sort and quicksort run in $O(n\\log n)$. But it is the classic first look at loops, swapping and complexity.`,
    quiz: [
      ['Bubble sort lesson', 1, 'After the first full pass of bubble sort, which item is guaranteed to be in its final position?', 'the largest value, at the end', ['the smallest value, at the front', 'the median value, in the middle', 'the first element, left in place'], 'Big values bubble up.', 'Each pass pushes the current maximum to the end of the unsorted part.'],
      ['Bubble sort lesson', 1, 'To make bubble sort order the array from largest to smallest, change the comparison to', 'a[j] < a[j + 1]', ['a[j] == a[j + 1]', 'a[j] > a[j + 1] with the loop reversed', 'a[j] <= 0 before each swap'], 'Swap when the pair is out of order for descending.', 'Now smaller-before-larger counts as out of order.'],
      ['Bubble sort lesson', 1, 'The worst-case running time of bubble sort on n items is', 'O(n²)', ['O(n)', 'O(n log n)', 'O(log n)'], 'Two nested loops.', 'About n²/2 comparisons.'],
      ['Bubble sort lesson', 1, 'If the inner loop condition is j < n instead of j < n - 1, the code', 'reads past the end of the array at a[j + 1]', ['runs a little faster and sorts correctly', 'sorts in reverse for the last pass', 'skips the first element of the array on each pass'], 'Look at a[j + 1].', 'The last iteration accesses a[n], which is out of bounds.'],
      ['Bubble sort lesson', 3, 'You add a flag that stops when a full pass makes no swaps. On an already sorted array of n items the sort now takes about', 'n comparisons, one pass', ['n²/2 comparisons, as before', 'log n comparisons, like binary search', 'zero comparisons'], 'How many passes until the flag fires?', 'One pass confirms nothing moved: about n − 1 comparisons, which is O(n).'],
    ],
  }),
  lesson({
    id: 'cs-c-strings', subject: 'cs', title: 'C strings and reading input safely', level: 2, minutes: 4,
    summary: 'Null terminators, character arrays, and why fgets beats gets and scanf("%s").',
    body: `In C a **string** is just an array of \`char\` ending with a **null terminator** \`'\\0'\`. The string "hi" occupies **3** bytes: \`'h'\`, \`'i'\`, \`'\\0'\`.

\`\`\`c
char s[6] = "hello";   // 5 letters + the \\0
int len = strlen(s);    // 5: counts up to, not including, \\0
\`\`\`

## Key facts
- \`strlen\` counts characters **before** the terminator; \`sizeof\` the array counts all its bytes.
- You can't compare strings with \`==\` (that compares addresses). Use \`strcmp(a, b)\`, which returns 0 when they are equal.
- You can't assign arrays with \`=\`. Use \`strcpy\` / \`strncpy\` / \`snprintf\`.
- A string literal such as \`"hello"\` should be treated as read-only.

## Reading a line of input
\`\`\`c
char buf[64];
if (fgets(buf, sizeof buf, stdin)) {
    buf[strcspn(buf, "\\n")] = '\\0';   // strip the newline
    printf("Hello, %s!\\n", buf);
}
\`\`\`

- **\`fgets(buf, size, stdin)\`** reads at most \`size - 1\` characters, so it can't overflow the buffer. It keeps the newline if the line fit.
- **\`gets\`** has no length limit: it was so dangerous that it was removed from the C standard.
- **\`scanf("%s", buf)\`** also has no limit and stops at whitespace. If you must use it, give a width: \`%63s\`.

! Writing past the end of a buffer (a **buffer overflow**) is undefined behavior and one of the most exploited bugs in history.

## Tiny checklist
1. Is the buffer big enough for the text **plus the \\0**?
2. Do you check the return value of the input function?
3. Are you using \`strcmp\`, not \`==\`?`,
    quiz: [
      ['C strings lesson', 2, 'How many bytes does the C string "hi" occupy, including the terminator?', '3', ['2', '4', '1'], 'Count the null terminator.', "'h', 'i' and '\\0'."],
      ['C strings lesson', 2, 'Which call reads one line into a fixed buffer without risking overflow?', 'fgets(buf, sizeof buf, stdin)', ['gets(buf)', 'scanf("%s", buf)', 'strncpy(buf, stdin, sizeof buf)'], 'It takes a size argument.', 'fgets stops at size − 1 characters; gets has no limit and was removed from the C standard.'],
      ['C strings lesson', 2, 'To check whether two C strings have equal contents you write', 'strcmp(a, b) == 0', ['a == b', 'a = b', 'strlen(a) == strlen(b)'], '== compares addresses.', 'strcmp returns 0 for equal strings. Equal lengths do not mean equal text.'],
      ['C strings lesson', 2, 'A buffer overflow happens when a program', 'writes past the end of an array', ['reads the same file twice', 'runs a loop too many times', 'forgets to print a newline'], 'Out of bounds.', 'It is a major source of security bugs.'],
      ['C strings lesson', 3, 'With char buf[4] and fgets(buf, 4, stdin), the user types "hello" and Enter. buf holds', '"hel", and "lo" plus newline stay unread', ['"hello", since fgets grows the buffer', '"hell", since the terminator is extra', '"hel\\n", since the newline is always kept'], 'fgets reads at most size − 1 characters.', 'Three characters plus the terminating \\0 fill the four bytes. The rest waits in the input stream.'],
    ],
  }),
  lesson({
    id: 'cs-pointers', subject: 'cs', title: 'Pointers and memory', level: 2, minutes: 4,
    summary: 'Addresses, dereferencing, the stack and the heap, and the classic ways pointers go wrong.',
    body: `Every variable lives at a memory **address**. A **pointer** is a variable that stores an address.

\`\`\`c
int x = 7;
int *p = &x;   // p holds the address of x
*p = 9;        // follow the pointer: x is now 9
\`\`\`

- \`&x\` means "address of x".
- \`*p\` means "the thing p points to" (**dereferencing**).
- Passing a pointer to a function lets it change the caller's variable. C passes everything else **by value** (a copy).

## Arrays and pointer arithmetic
An array name decays to a pointer to its first element. \`a[i]\` is the same as \`*(a + i)\`, and adding 1 to a pointer moves it by **one element**, not one byte.

## The stack and the heap
- **Stack:** local variables. Allocated and freed automatically when a function starts and returns.
- **Heap:** memory you request with \`malloc\` and must give back with \`free\`. It outlives the function that created it.

! Every \`malloc\` needs exactly one matching \`free\`.

## Classic pointer bugs
- **NULL dereference:** following a pointer that points to nothing: crash.
- **Dangling pointer:** using memory after \`free\`, or a pointer to a local variable after its function returned.
- **Memory leak:** losing the last pointer to heap memory without freeing it.
- **Double free:** freeing the same block twice.
- **Out-of-bounds access:** reading or writing past the end of an array.

## Why bother
Pointers are how you build linked lists, trees and graphs, and how C talks to hardware. Higher-level languages hide them, but references and garbage collection are the same idea with safety rails.`,
    quiz: [
      ['Pointers lesson', 2, 'In C, the expression *p means', 'the value stored at the address in p', ['the address where p itself is stored', 'p multiplied by itself', 'the size in bytes of what p points at'], 'Dereference.', '& takes an address; * follows one.'],
      ['Pointers lesson', 2, 'Memory obtained with malloc must be', 'released with free', ['reused until the program ends', 'left for the stack to clean up', 'copied by value on each call'], 'Heap memory is manual.', 'Forgetting it causes a memory leak.'],
      ['Pointers lesson', 2, 'A dangling pointer is one that', 'refers to memory that has been freed or gone out of scope', ['is set to NULL after use', 'points at the first element of an array', 'is passed by value to a function'], 'The thing it points to is gone.', 'Using it can crash or silently corrupt data. A NULL pointer is a different, checkable condition.'],
      ['Pointers lesson', 2, 'If p is an int pointer, p + 1 moves the address forward by', 'the size of one int', ['exactly one byte', 'always four bytes', 'nothing; it is the same address'], 'Pointer arithmetic is scaled.', 'It points to the next element, whatever its size.'],
      ['Pointers lesson', 3, 'A function returns &local, the address of one of its own local variables. The caller then', 'holds a dangling pointer to a dead stack frame', ['safely owns heap memory that needs free', 'gets a copy of the value, so it is safe', 'gets NULL, because locals are erased on return'], 'Where did the variable live?', 'The frame is gone after return, so the address may be overwritten by later calls. The C standard gives such use no defined result.'],
    ],
  }),
  lesson({
    id: 'cs-bigo', subject: 'cs', title: 'Big-O and choosing a data structure', level: 2, minutes: 4,
    summary: 'How to talk about growth rates, and which structure fits which job.',
    body: `**Big-O** describes how an algorithm's cost grows as the input size $n$ grows, ignoring constants. It answers: *what happens when the data gets 10× bigger?*

## The usual suspects (fastest to slowest)
- **O(1)** constant: array index, hash-table lookup (average).
- **O(log n)**: binary search, balanced tree lookup. Doubling the data adds one step.
- **O(n)**: scanning a list.
- **O(n log n)**: good sorts (merge sort, heap sort, quicksort on average).
- **O(n²)**: nested loops, bubble sort.
- **O(2ⁿ)**: trying every subset: unusable beyond tiny $n$.

! Constants and small terms are dropped: $3n^2 + 100n$ is simply $O(n^2)$, because for large $n$ the biggest term dominates.

## Pick the structure for the job
- **Array / list:** fast access by index; slow to insert in the middle.
- **Linked list:** fast insert/delete when you hold the node; slow to find the $k$th item.
- **Stack (LIFO):** undo history, call stack, matching parentheses.
- **Queue (FIFO):** scheduling, breadth-first search.
- **Hash table:** fast lookup by key; no ordering.
- **Binary search tree / heap:** ordered data; a heap gives the smallest (or largest) item quickly, ideal for priority queues.
- **Graph:** relationships, maps, networks.

## Space matters too
Memory use follows the same notation. Often you can trade one for the other: a hash table spends memory to save time.

Binary search needs sorted data: it halves the range each step, so searching a million items takes about 20 steps.`,
    quiz: [
      ['Big-O lesson', 2, 'Binary search on sorted data runs in', 'O(log n)', ['O(n)', 'O(1)', 'O(n log n)'], 'It halves the range each step.', 'A million items take about 20 steps.'],
      ['Big-O lesson', 2, 'Which structure is the natural choice for “undo” history?', 'a stack, last in first out', ['a queue, first in first out', 'a hash table keyed by action', 'a sorted array of timestamps'], 'The most recent action is undone first.', 'A stack pops the latest item first.'],
      ['Big-O lesson', 2, 'The running time 3n² + 100n is classified as', 'O(n²)', ['O(n)', 'O(n³)', 'O(100n)'], 'The largest term wins.', 'Constants and lower-order terms are dropped.'],
      ['Big-O lesson', 2, 'A hash table gives average lookup time of', 'O(1), at the cost of ordering', ['O(log n), like a tree', 'O(n), scanning a bucket list', 'O(n log n), from hashing every key'], 'Direct jump by hashed key.', 'The trade-off is that it keeps no ordering.'],
      ['Big-O lesson', 3, 'Doubling the input makes an O(n²) algorithm take about', 'four times as long', ['twice as long', 'eight times as long', 'one more step'], 'Square the growth factor.', '$(2n)^2 = 4n^2$. O(n) would double; O(log n) would add one step.'],
    ],
  }),
]
