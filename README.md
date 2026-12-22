# IELTS band calculator

Small JavaScript functions for IELTS scores, with no dependencies:

- IELTS Listening: correct answers out of 40 to an estimated band
- how many more correct answers reach the next band
- the overall band from the four skill bands

**Use it online:** [IELTS Listening band score calculator](https://theieltslisteningtest.com/ielts-listening-band-calculator)

## Use in code

Copy `index.js` into your project.

```js
import { listeningBand, nextBand, overallBand } from "./index.js";

listeningBand(30); // 7
nextBand(30); // { band: 7.5, more: 2 }
overallBand([6.5, 6.5, 5, 7]); // 6.5
```

Run the tests with `npm test` (Node.js 20 or later).

## IELTS Listening score table

| Correct answers | Band |
| --- | --- |
| 39-40 | 9.0 |
| 37-38 | 8.5 |
| 35-36 | 8.0 |
| 32-34 | 7.5 |
| 30-31 | 7.0 |
| 26-29 | 6.5 |
| 23-25 | 6.0 |
| 18-22 | 5.5 |
| 16-17 | 5.0 |
| 13-15 | 4.5 |
| 11-12 | 4.0 |

Below 11 the published table stops, so `listeningBand` returns `null`. Results are estimates.

## Sources

- [IDP IELTS: Listening band scores](https://ieltsidpindia.com/information/ielts-band-scores/listening)
- [IELTS: scoring in detail](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail)

## Practice

The same functions mark the free [IELTS Listening practice tests](https://theieltslisteningtest.com/exams) on TheIELTSListeningTest.com. You can also practise [one part or question type](https://theieltslisteningtest.com/practice).

IELTS is a registered trademark of its owners. This project is independent and not affiliated with them.
