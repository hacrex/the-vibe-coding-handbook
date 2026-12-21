# The Vibe Coding Handbook

> **The Complete Open-Source Handbook for AI-Assisted Software Development**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Status](https://img.shields.io/badge/status-active-success.svg)]()

A comprehensive, community-driven knowledge base teaching you how to build production-ready software with AI assistance—from your first "Hello World" to scalable, deployed systems.

---

## 📖 Table of Contents

- [What is Vibe Coding?](#-what-is-vibe-coding)
- [Who Is This For?](#-who-is-this-for)
- [Learning Roadmap](#-learning-roadmap)
- [Repository Structure](#-repository-structure)
- [Recommended Tech Stack](#-recommended-tech-stack)
- [AI Tooling Ecosystem](#-ai-tooling-ecosystem)
- [Getting Started](#-getting-started)
- [Community & Contributions](#-community--contributions)
- [Resources](#-resources)

---

## 🎯 What is Vibe Coding?

**Vibe Coding** is a modern software development methodology where engineers collaborate with AI systems to design, build, debug, optimize, test, deploy, and scale applications faster—while maintaining code quality and architectural integrity.

### The Vibe Coding Workflow

```mermaid
graph LR
    A[Describe Intent] --> B[AI Generates Code]
    B --> C[Review & Refine]
    C --> D[Test & Debug]
    D --> E[Deploy & Monitor]
    E --> F[Iterate & Scale]
    F --> A
```

### What Vibe Coding Is NOT ❌

- ❌ Copy-pasting AI code blindly
- ❌ Replacing engineering fundamentals
- ❌ Skipping architecture & design
- ❌ Avoiding debugging & testing
- ❌ Ignoring security best practices

### What You Need to Master ✅

| Skill Area | Why It Matters |
|------------|----------------|
| **Software Engineering** | Fundamentals never go out of style |
| **Prompt Engineering** | Communicate intent clearly to AI |
| **System Architecture** | Design scalable, maintainable systems |
| **Debugging** | AI makes mistakes; you fix them |
| **Infrastructure** | Deploy, monitor, and scale in production |
| **Product Thinking** | Build what users actually need |
| **AI Limitations** | Know when to trust (and when not to) |

> 💡 **Goal:** Build software faster while maintaining quality.

---

## Try the handbook in one sitting

[Open the live guide](https://vibingcode.vercel.app/) or read the chapters here on GitHub. Start with a shopping list that survives a refresh.

1. [Define the behavior](./00-introduction/). Add “tea”, reload the page and check that “tea” is still there.
2. [Write the prompt](./07-prompt-engineering/). Specify a single HTML file, local storage and a labeled input. Use fictional data.
3. [Review the interface](./08-frontend/). Complete the task with a keyboard. Check what happens when you submit a blank item.
4. [Test the result](./13-testing-debugging/). Remove “tea”, refresh and confirm it stays deleted. Save one failing example and the change that fixed it.

If you can explain where the data lives and what clearing browser storage does, try the same feature with a [backend](./09-backend/).

## 👥 Who Is This For?

| Audience | What You'll Gain |
|----------|------------------|
| **Beginners** | Start coding with AI guidance, learn fundamentals faster |
| **Junior Developers** | Accelerate learning, build portfolio projects |
| **Senior Engineers** | Multiply productivity, explore AI-native workflows |
| **Freelancers** | Ship projects faster, take on more clients |
| **Startup Founders** | Build MVPs rapidly, validate ideas quickly |
| **Students** | Learn modern development practices early |

---

## 🗺️ Learning Roadmap

### Beginner Path 🟢

```mermaid
journey
    title Beginner Journey (2-3 months)
    section Foundations
      Git & GitHub : 1 week
      Linux & Terminal : 1 week
      Programming Basics : 2 weeks
    section AI Tools
      Choose Your AI : 1 week
      Learn Prompting : 2 weeks
      First Project : 2 weeks
    section Deployment
      Deploy to Vercel : 1 week
      Learn Docker Basics : 1 week
      Build & Deploy Portfolio : 2 weeks
```

**Projects to Build:**
- ✅ Todo App with authentication
- ✅ Personal Portfolio Website
- ✅ Weather Dashboard API
- ✅ Simple Blog CMS

### Intermediate Path 🟡

```mermaid
journey
    title Intermediate Journey (3-4 months)
    section Advanced Skills
      Full-Stack Development : 3 weeks
      Database Design : 2 weeks
      API Architecture : 2 weeks
    section DevOps
      CI/CD Pipelines : 2 weeks
      Container Orchestration : 3 weeks
      Cloud Deployment : 2 weeks
    section Specialization
      Choose Your Path : 4 weeks
      Build Capstone Project : 4 weeks
```

**Projects to Build:**
- ✅ SaaS Starter Template
- ✅ AI-Powered Chatbot
- ✅ Real-time Dashboard
- ✅ E-commerce Platform

### Advanced Path 🔴

```mermaid
journey
    title Advanced Journey (4-6 months)
    section System Design
      Scalability Patterns : 3 weeks
      Distributed Systems : 3 weeks
      Performance Optimization : 2 weeks
    section AI Engineering
      RAG Systems : 3 weeks
      AI Agents : 3 weeks
      Local LLM Deployment : 2 weeks
    section Production
      Monitoring & Observability : 2 weeks
      Security Hardening : 2 weeks
      Build Production System : 6 weeks
```

**Projects to Build:**
- ✅ Kubernetes-based Platform
- ✅ Multi-Agent AI System
- ✅ Vector Search Engine
- ✅ Production SaaS Product

---

## 📁 Repository Structure

This repository contains **46 comprehensive sections** covering every aspect of AI-assisted development:

### 🏁 Foundations (Sections 00-06)

| Section | Topic | Status |
|---------|-------|--------|
| [00-introduction](./00-introduction/) | Welcome & Overview | 🟡 In Progress |
| [01-what-is-vibe-coding](./01-what-is-vibe-coding/) | Philosophy & Mindset | 🟡 In Progress |
| [02-how-to-start](./02-how-to-start/) | Getting Started Guide | 🟡 In Progress |
| [03-hardware-guide](./03-hardware-guide/) | Setup Requirements | 🟡 In Progress |
| [04-ai-models](./04-ai-models/) | Model Comparison | 🟡 In Progress |
| [05-ai-tools](./05-ai-tools/) | Tool Ecosystem | 🟡 In Progress |
| [06-ides-editors](./06-ides-editors/) | AI-Native IDEs | 🟡 In Progress |

### 💻 Core Development (Sections 07-14)

| Section | Topic | Status |
|---------|-------|--------|
| [07-prompt-engineering](./07-prompt-engineering/) | Prompt Templates & Techniques | 🟡 In Progress |
| [08-frontend](./08-frontend/) | React, Next.js, TypeScript | 🟡 In Progress |
| [09-backend](./09-backend/) | APIs, Microservices | 🟡 In Progress |
| [10-databases](./10-databases/) | SQL, NoSQL, Vector DBs | 🟡 In Progress |
| [11-devops-cloud](./11-devops-cloud/) | Docker, K8s, Cloud | 🟡 In Progress |
| [12-hosting-platforms](./12-hosting-platforms/) | Deployment Options | 🟡 In Progress |
| [13-testing-debugging](./13-testing-debugging/) | Quality Assurance | 🟡 In Progress |
| [14-security](./14-security/) | Security Best Practices | 🟡 In Progress |

### 🚀 Advanced Topics (Sections 15-24)

| Section | Topic | Status |
|---------|-------|--------|
| [15-offline-vibe-coding](./15-offline-vibe-coding/) | Local AI & Privacy | 🟡 In Progress |
| [16-open-source-projects](./16-open-source-projects/) | Project Ideas | 🟡 In Progress |
| [17-real-world-workflows](./17-real-world-workflows/) | Production Workflows | 🟡 In Progress |
| [18-monetization](./18-monetization/) | Making Money | 🟡 In Progress |
| [19-freelancing](./19-freelancing/) | Client Work | 🟡 In Progress |
| [20-system-design](./20-system-design/) | Architecture Patterns | 🟡 In Progress |
| [21-mobile-development](./21-mobile-development/) | React Native, Flutter | 🟡 In Progress |
| [22-ai-agents](./22-ai-agents/) | Autonomous Agents | 🟡 In Progress |
| [23-rag-vector-databases](./23-rag-vector-databases/) | RAG Systems | 🟡 In Progress |
| [24-automation](./24-automation/) | CI/CD, Scripts | 🟡 In Progress |

### 📚 Resources (Sections 25-45)

| Section | Topic | Difficulty | Status |
|---------|-------|------------|--------|
| [25-cheat-sheets](./25-cheat-sheets/) | Quick References | — | 🟡 In Progress |
| [26-awesome-prompts](./26-awesome-prompts/) | Prompt Library | — | 🟡 In Progress |
| [27-case-studies](./27-case-studies/) | Worked examples in delivery and reliability | — | 🟡 In Progress |
| [28-failure-patterns](./28-failure-patterns/) | What NOT to Do | — | 🟡 In Progress |
| [29-interview-prep](./29-interview-prep/) | Interview Questions | — | 🟡 In Progress |
| [30-spec-driven-development](./30-spec-driven-development/) | Specs > Prompts | 🟡 Intermediate | 🟡 In Progress |
| [31-ai-cost-engineering](./31-ai-cost-engineering/) | Token Costs & Budgets | 🟡 Intermediate | 🟡 In Progress |
| [32-agent-safety-governance](./32-agent-safety-governance/) | Agent Safety & Governance | 🟡 Intermediate | 🟡 In Progress |
| [33-enterprise-governance](./33-enterprise-governance/) | Enterprise Governance & Reliability | 🟡 Intermediate | 🟡 In Progress |
| [34-community-case-studies](./34-community-case-studies/) | Case Studies & Failure Analyses | 🟡 Intermediate | 🟡 In Progress |
| [35-starter-kits](./35-starter-kits/) | Starter Kits & Boilerplates | 🟡 Intermediate | 🟡 In Progress |
| [36-kubernetes-deployment](./36-kubernetes-deployment/) | Kubernetes Deployment | 🔴 Advanced | 🟡 In Progress |
| [37-self-assessment](./37-self-assessment/) | Self-Assessment & Certification | 🟡 Intermediate | 🟡 In Progress |
| [38-interactive-quizzes](./38-interactive-quizzes/) | Quizzes and self-assessment | 🟡 Intermediate | 🟡 In Progress |
| [39-video-tutorials](./39-video-tutorials/) | Video Tutorials & Walkthroughs | 🟢 Beginner | 🟡 In Progress |
| [40-community-discussion](./40-community-discussion/) | Community & Contribution Tooling | 🟢 Beginner | 🟡 In Progress |
| [41-ecosystem-integrations](./41-ecosystem-integrations/) | MCP Marketplace & Agent Templates | 🟡 Intermediate | 🟡 In Progress |
| [42-aiops-ai-workloads](./42-aiops-ai-workloads/) | AIOps for AI Workloads | 🔴 Advanced | 🟡 In Progress |
| [43-agent-collaboration](./43-agent-collaboration/) | Agent-to-Agent Collaboration | 🔴 Advanced | 🟡 In Progress |
| [44-compliance-automation](./44-compliance-automation/) | Advanced Compliance Automation | 🔴 Advanced | 🟡 In Progress |
| [45-multi-modal-vibe-coding](./45-multi-modal-vibe-coding/) | Multi-Modal Vibe Coding | 🟡 Intermediate | 🟡 In Progress |

**Legend:** ✅ Complete | 🟡 In Progress | 🔴 Planned | 🟢 Beginner | 🟡 Intermediate | 🔴 Advanced

---

## 🛠️ Recommended Tech Stack

Based on industry trends and AI compatibility:

### Frontend Development

```
┌─────────────────────────────────────┐
│           FRONTEND STACK            │
├─────────────────────────────────────┤
│ Framework   │ React / Next.js       │
│ Language    │ TypeScript            │
│ Styling     │ TailwindCSS + Shadcn  │
│ State       │ Zustand / Redux       │
│ Testing     │ Vitest + Playwright   │
└─────────────────────────────────────┘
```

### Backend Development

```
┌─────────────────────────────────────┐
│           BACKEND STACK             │
├─────────────────────────────────────┤
│ Runtime     │ Node.js / Bun         │
│ Framework   │ Express / Fastify     │
│ Alternative │ Python (FastAPI)      │
│ Alternative │ Go                    │
│ API Style   │ REST / GraphQL        │
│ Auth        │ JWT / OAuth2          │
└─────────────────────────────────────┘
```

### DevOps & Infrastructure

```
┌─────────────────────────────────────┐
│          DEVOPS STACK               │
├─────────────────────────────────────┤
│ Containers  │ Docker                │
│ Orchestration│ Kubernetes           │
│ IaC         │ Terraform             │
│ CI/CD       │ GitHub Actions        │
│ Monitoring  │ Prometheus + Grafana  │
│ Logging     │ ELK Stack             │
└─────────────────────────────────────┘
```

### AI & Machine Learning

```
┌─────────────────────────────────────┐
│            AI STACK                 │
├─────────────────────────────────────┤
│ Local       │ Ollama + LM Studio    │
│ Cloud       │ Claude / GPT-4        │
│ Open Source │ DeepSeek / Qwen       │
│ UI          │ Open WebUI            │
│ IDE Plugin  │ Continue / Cursor     │
│ Embeddings  │ Sentence Transformers │
└─────────────────────────────────────┘
```

### Databases

| Type | Technology | Use Case |
|------|------------|----------|
| **Relational** | PostgreSQL | Primary data storage |
| **Cache** | Redis | Session management, caching |
| **Vector** | Pinecone / Qdrant | AI embeddings, RAG |
| **Document** | MongoDB | Flexible schemas |
| **Search** | Elasticsearch | Full-text search |

---

## 🤖 AI Tooling Ecosystem

Choose a tool by giving it a small task you can verify. A good first test is a bug with a known reproduction and a failing test.

| Task | Try | Check before accepting |
|---|---|---|
| Rename a function | Editor with language support | Callers resolve and tests pass |
| Explain a bug | Chat with a minimal example | The explanation predicts the failing input |
| Change several files | Agent in an isolated branch | Review the diff, commands and test results |
| Work offline | Local runtime with a downloaded model | Run a new prompt without network access |

Check [OpenAI pricing](https://openai.com/api/pricing/), [Anthropic pricing](https://www.anthropic.com/pricing) or [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing) before budgeting. A chat subscription and an API billing account can have different limits. For a local setup, start with the [Ollama documentation](https://docs.ollama.com/) and confirm that the model fits your hardware.

## 🎓 Getting Started

### Step 1: Set Up Your Environment

```bash
# Clone this repository
git clone https://github.com/hacrex/the-vibe-coding-handbook.git
cd the-vibe-coding-handbook
npm run build:static
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8080/. This local preview uses Git, Node.js 20+ with npm, and Python 3. You can read the published guide without installing anything. See [static hosting](STATIC-HOSTING.md) for deployment details.

### Step 2: Choose Your Learning Path

1. **Complete Beginner?** → Start with [02-how-to-start](./02-how-to-start/)
2. **Know basics?** → Jump to [07-prompt-engineering](./07-prompt-engineering/)
3. **Ready to build?** → Check [16-open-source-projects](./16-open-source-projects/)
4. **Want local AI?** → See [15-offline-vibe-coding](./15-offline-vibe-coding/)

### Step 3: Build Your First Project

Follow the project-based learning approach:

1. Pick a project from the roadmap
2. Use AI to generate initial code
3. Understand every line (don't copy-paste blindly!)
4. Debug issues with AI assistance
5. Deploy and share your work

---

## 🤝 Community & Contributions

This is a **community-driven** project. We welcome contributions of all kinds!

### Security operations references

The handbook includes practical operational references in [Best Practices](Best%20Practices/), [Threat Modeling](Threat-Modeling/), [Monitoring and Logging](Monitoring-and-Logging/), and [Incident Response](Incident-Response/). These references complement the numbered learning sections with security baselines, deployment threat models, telemetry guidance, and incident playbooks.

### How to Contribute

- 📝 **Write guides** - Share your expertise in any section
- 🎨 **Create diagrams** - Visual explanations help everyone
- 🐛 **Report issues** - Found errors or gaps? Let us know
- 💡 **Suggest topics** - What should we cover next?
- 🔧 **Improve tooling** - Better workflows, scripts, templates

### Contribution Guidelines

1. Read our [Contributing Guide](CONTRIBUTING.md)
2. Check existing [Issues](https://github.com/hacrex/the-vibe-coding-handbook/issues) before starting
3. Follow our [Markdown Style Guide](CONTRIBUTING.md#markdown-standards)
4. Submit a Pull Request with clear description

### Join the Community

- 💬 Discussions: [GitHub Discussions](https://github.com/hacrex/the-vibe-coding-handbook/discussions)
- 💬 Community: [GitHub Discussions](https://github.com/hacrex/the-vibe-coding-handbook/discussions)

---

## 📚 Resources

### Essential Reading

- [Blueprint.md](./Blueprint.md) - Complete vision and structure
- [ROADMAP.md](./ROADMAP.md) - Detailed learning timeline
- [RESOURCES.md](./RESOURCES.md) - Curated external links
- [CONTRIBUTING.md](./CONTRIBUTING.md) - How to contribute

### External Resources

| Category | Resource |
|----------|----------|
| **Learn Git** | [Git Handbook](https://guides.github.com/introduction/git-handbook/) |
| **Learn React** | [React Docs](https://react.dev) |
| **Learn Docker** | [Docker Docs](https://docs.docker.com) |
| **Prompt Engineering** | [Prompt Engineering Guide](https://www.promptingguide.ai) |
| **System Design** | [System Design Primer](https://github.com/donnemartin/system-design-primer) |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

Built with ❤️ by the community, for the community.

Special thanks to all contributors making AI-assisted development accessible to everyone.

---

<div align="center">

**🚀 Ready to start vibe coding?**

[Get Started](./02-how-to-start/) · [View Roadmap](./ROADMAP.md) · [Contribute](./CONTRIBUTING.md)

</div>
