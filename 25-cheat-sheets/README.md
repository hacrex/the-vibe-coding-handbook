# Cheat Sheets for Vibe Coding

Quick reference guides for common tasks, commands, and patterns.

## Prompt Engineering Cheats

### Basic Structure
```
CONTEXT + TASK + CONSTRAINTS + FORMAT = Effective Prompt
```

### Quick Templates
| Task | Template |
|------|----------|
| Code Review | "Review for [bugs/performance/security]" |
| Debugging | "Error: [X]. Expected: [Y]. Fix it." |
| Testing | "Write tests for [edge cases/errors]" |

## Tool Commands

### Cursor/Windsurf
- `Cmd+K`: Generate/edit code
- `Cmd+L`: Chat about codebase
- `@file`: Reference file
- `#symbol`: Jump to symbol

### Git Quick Reference
```bash
git status          # Check state
git add -p          # Stage interactively
git commit -m "Validate totals"    # Commit
git push            # Push
git diff            # Inspect unstaged edits
git diff --cached   # Inspect staged edits
git restore --staged README.md  # Unstage and keep edits
git reflog          # Find lost commits
```

## HTTP Status Codes
| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Server Error |

## SQL Patterns
```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, cents INTEGER);
INSERT INTO orders VALUES (1, 'Ari', 500), (2, 'Ari', 200), (3, 'Jo', 300);
SELECT customer, COUNT(*) AS orders, SUM(cents) AS total_cents
FROM orders GROUP BY customer ORDER BY customer;
```

Run this in a new SQLite database. Ari should have two orders totaling 700 cents. Jo should have one totaling 300. Add a fourth order and predict which row changes before running the query again.

---

**Tip**: Customize these cheats for your workflow!

## Practice task

Stage one small edit with git add -p. Compare git diff and git diff --cached before committing.
