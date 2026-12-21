# Interview Preparation with AI

## Coding Interviews

### LeetCode Practice
```
Prompt: "Act as FAANG interviewer. Give me medium array problem.
After I solve, provide: correctness feedback, complexity analysis,
optimizations, similar problems."
```

### Pattern Recognition
Practice these patterns:
- Two Pointers
- Sliding Window
- Binary Search
- DFS/BFS
- Dynamic Programming
- Backtracking

## System Design

### Classic Problems
1. **Design Twitter** - Feed generation, scale
2. **Design Uber** - Matching, real-time tracking
3. **Design YouTube** - Video storage, streaming

### Framework: RESHADED
- Requirements
- Estimation
- Storage
- High-level design
- Scaling
- Hotspots
- Architecture Deep-dive
- Details

## Behavioral Questions

### STAR Method
- **S**ituation
- **T**ask
- **A**ction
- **R**esult

### Top 10 Questions
1. Challenging technical problem
2. Conflict with teammate
3. Failure and lessons
4. Prioritizing deadlines
5. Proud project
6. Disagreement with manager
7. Changing requirements
8. Mentoring experience
9. Difficult stakeholders
10. Why this company?

## Mock Interviews

### Simulation Prompt
```
"Conduct mock interview:
1. 5 min: Introductions
2. 40 min: Coding problem
3. 10 min: Questions
Provide detailed feedback."
```

## Negotiation Prep

### Research
```
"Salary ranges for [role] at [level] in [location].
Include: base, equity, bonus, benefits."
```

### Scripts
- Initial offer response
- Counter-offer approach
- Multiple offer leverage
- Non-salary negotiations

## 4-Week Study Plan

| Week | Focus | Problems |
|------|-------|----------|
| 1 | Data Structures | 20 |
| 2 | Algorithms | 20 |
| 3 | Advanced Topics | 20 |
| 4 | Mock Interviews | Daily |

## Resources
- LeetCode (practice)
- Pramp (peer mocks)
- Exponent (courses)
- AI tools (feedback)

---

**Key**: Consistent practice with feedback beats cramming.

## Mock interview · First repeated value

**Interviewer.** Given the sequence B, A, A, B, which duplicate comes first?

Ask whether “first” means the earliest second occurrence (A) or the earliest original position among repeated values (B). These definitions lead to different solutions.

For the earliest second occurrence, keep a set of seen values. Read left to right and return the first value already in the set. For the earliest original position, count each value and then scan from the start for the first count above one. With ordinary hash tables both approaches take linear time on average and use space proportional to the number of distinct values.

**Follow-up.** For a stream that cannot be replayed, which answer can you produce as soon as the first repetition arrives? Only the earliest second occurrence is settled. An earlier item might still repeat later.

## Practice task

Explain how you would find duplicate items in a list. Work through an empty list, repeated values and a list with no duplicates.
