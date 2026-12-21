# Interactive quizzes and self-assessment

Each numbered lesson has a short browser question and an exercise you can try independently. The three levels below are optional practice sets. Use the examples to prepare for the [capstones in section 37](../37-self-assessment/).

## How to use the questions

1. Open a lesson in the [catalog](https://vibingcode.vercel.app/catalog.html). Read the example and try the exercise before answering.
2. Select an answer under **Test Your Understanding**. The explanation appears immediately. Reload the page to try again.
3. A correct answer marks the lesson complete in this browser. Use the homepage export before changing devices or domains.
4. For the written examples below, cover the options and explain your decision first. The checkmarks identify the suggested answers.

Completion is a personal study record. There is no proctored exam, required score, public roster or externally verified credential.

## 1️⃣ Level 1 — AI-Assisted Builder Quiz

**Prerequisites:** Read sections 01–02, 05, 06

**Sample questions:**

1. **You paste a database connection string into an agent prompt so it can "see the schema." Is this safe?**
   - A) Yes, agents keep prompts private
   - B) No — never paste secrets or credentials into agent context ✅
   - C) Only if the agent is open source
   - D) Only if you encrypt the connection string first

2. **An agent generates a full-stack app in one PR touching 40 files. What should you do?**
   - A) Merge it — the agent is usually right
   - B) Reject it and ask for small, reviewable PRs (one feature each) ✅
   - C) Deploy it immediately to test
   - D) Ignore it and rewrite from scratch

3. **Before deploying AI-generated code, what must you do?**
   - A) Trust the agent and ship
   - B) Read, test, and security-scan the code ✅
   - C) Ask the agent to sign a waiver
   - D) Deploy to production first, fix later

4. **Which model tier should you use for everyday coding tasks?**
   - A) Flagship (Claude Opus 5.5 / GPT-6 Astra) for everything
   - B) Mid-tier (Claude Sonnet 5.5 / GPT-6.1 Sol) for everyday coding ✅
   - C) Only local models
   - D) It doesn't matter

---

## 2️⃣ Level 2 — AI-Native Developer Quiz

**Prerequisites:** Level 1 practice; read sections 04, 07, 30, 31, 32

**Sample questions:**

1. **What is the purpose of `AGENTS.md`?**
   - A) To store API keys for agents
   - B) Authoritative project instructions every agent reads before working ✅
   - C) To replace the README
   - D) To configure Kubernetes

2. **Which safety control stops an agent from burning $500 in tokens on a bad run?**
   - A) Spending limits per agent session ✅
   - B) More context window
   - C) Faster model
   - D) No limits — agents self-regulate

3. **You need to refactor across 10 files. What's the right approach?**
   - A) One giant agent prompt
   - B) Break into small tasks, verify each against a spec ✅
   - C) Skip tests — refactoring doesn't change behavior
   - D) Deploy after each file without review

4. **A model costs $8 for 40 attempts. Only 20 outputs are usable. What is the cost per usable output?**
   - A) $0.20
   - B) $0.40 ✅
   - C) $8.00

---

## 3️⃣ Level 3 — AI Systems Engineer Quiz

**Prerequisites:** Level 2 practice; read sections 14, 33, 36

**Sample questions:**

1. **An AI-generated deployment causes a production incident. What do you do first?**
   - A) Debug in production
   - B) Roll back immediately, then investigate ✅
   - C) Ask the agent to fix it live
   - D) Wait for the agent to notice

2. **Which security hardening is required for AI-built container workloads?**
   - A) Run as root for simplicity
   - B) Run as non-root with resource limits ✅
   - C) No limits — AI needs freedom
   - D) Hardcode secrets in the Dockerfile

3. **What does an HPA (HorizontalPodAutoscaler) do?**
   - A) Scales replicas based on CPU/memory metrics ✅
   - B) Writes Kubernetes manifests
   - C) Replaces the need for tests
   - D) Deploys to production automatically

4. **Which compliance framework requires disclosure of AI use in high-risk systems?**
   - A) SOC 2 only
   - B) EU AI Act ✅
   - C) PCI DSS only
   - D) None of the above

---

## Practice task

Answer a practice question before reading its explanation. Write a new example where one of the other options would make sense.
