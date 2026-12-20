#!/usr/bin/env node
/**
 * Build script for The Vibe Coding Handbook website.
 * Parses README.md, ROADMAP.md, and glossary/terms.md from the repo root
 * and generates data.js with all phase/lesson/glossary data.
 *
 * Run: node site/build.js
 * Called automatically by GitHub Actions on every push.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const REPO_ROOT = path.resolve(__dirname, '..');
const README_PATH = path.join(REPO_ROOT, 'README.md');
const ROADMAP_PATH = path.join(REPO_ROOT, 'ROADMAP.md');
const GLOSSARY_PATH = path.join(REPO_ROOT, 'glossary', 'terms.md');
const OUTPUT_PATH = path.join(__dirname, 'data.js');

const GITHUB_BASE = 'https://github.com/hacrex/the-vibe-coding-handbook/tree/main/';

// Keep generated files stable across repeated builds. CI can override this with
// BUILD_DATE; otherwise use the latest commit affecting source content when Git
// metadata is available, and fall back to the current time for source archives.
function getBuildDate() {
  if (process.env.BUILD_DATE) return new Date(process.env.BUILD_DATE);
  try {
    const stamp = execFileSync('git', [
      'log', '-1', '--format=%cI', '--',
      'README.md', 'ROADMAP.md', 'glossary/terms.md'
    ], { encoding: 'utf8' }).trim();
    return stamp ? new Date(stamp) : new Date();
  } catch (_) {
    return new Date();
  }
}
const BUILD_DATE = getBuildDate();

// ─── Parse ROADMAP.md for lesson statuses ────────────────────────────
function parseRoadmap(content) {
  const statuses = {}; // { "Phase 0": { phaseStatus, lessons: { "Dev Environment": "complete" } } }
  let currentPhase = null;
  let currentPhaseStatus = null;

  for (const line of content.split('\n')) {
    // Match phase headers like: ## Phase 0: Setup & Tooling — ✅
    const phaseMatch = line.match(/^##\s+Phase\s+(\d+).*(✅|🚧|⬚)/);
    if (phaseMatch) {
      const phaseId = parseInt(phaseMatch[1]);
      const statusEmoji = phaseMatch[2];
      currentPhaseStatus = statusEmoji === '✅' ? 'complete' : statusEmoji === '🚧' ? 'in-progress' : 'planned';
      currentPhase = `Phase ${phaseId}`;
      statuses[currentPhase] = { phaseStatus: currentPhaseStatus, lessons: {} };
      continue;
    }

    // Match lesson rows like: | 01 | Dev Environment | ✅ |
    if (currentPhase) {
      const lessonMatch = line.match(/^\|\s*\d+\s*\|\s*(.+?)\s*\|\s*(✅|🚧|⬚)\s*\|/);
      if (lessonMatch) {
        const lessonName = lessonMatch[1].trim();
        const statusEmoji = lessonMatch[2];
        const status = statusEmoji === '✅' ? 'complete' : statusEmoji === '🚧' ? 'in-progress' : 'planned';
        statuses[currentPhase].lessons[lessonName] = status;
      }
    }
  }

  return statuses;
}

// ─── Parse README.md for phases and lessons ──────────────────────────
function parseReadme(content, roadmapStatuses) {
  const phases = [];

  // Support two formats:
  // 1. Old format: Phase headers with lesson tables (original)
  // 2. New format: Section tables like "| [00-introduction](./00-introduction/) | Welcome & Overview | 🟡 In Progress |"
  
  const lines = content.split('\n');
  let currentPhase = null;
  let inLessonTable = false;
  let isCapstoneTable = false;
  
  // Track sections for new format
  let currentSectionGroup = null;
  let sectionIdCounter = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // === NEW FORMAT: Detect section group headers like "### 🏁 Foundations (Sections 00-06)" ===
    const sectionGroupMatch = line.match(/^###\s+[^)]+\(Sections\s*(\d+)-(\d+)\)/);
    if (sectionGroupMatch) {
      const startNum = parseInt(sectionGroupMatch[1]);
      currentSectionGroup = { start: startNum, sections: [] };
      continue;
    }
    
    // === NEW FORMAT: Parse section table rows ===
    // Format: | [00-introduction](./00-introduction/) | Welcome & Overview | 🟡 Intermediate | 🟡 In Progress |
    if (currentSectionGroup && line.match(/^\|\s*\[?\d+-/)) {
      const cols = line.split('|').map(c => c.trim()).filter(c => c.length > 0);
      if (cols.length >= 3) {
        const sectionCell = cols[0];
        const titleCell = cols[1];
        const statusCell = cols[cols.length - 1]; // last col is status
        // Difficulty is the column before status (if present)
        const difficultyCell = cols.length >= 4 ? cols[cols.length - 2] : '';

        // Extract section number and name from link
        const linkMatch = sectionCell.match(/\[(\d+)-([^\]]+)\]\(([^)]+)\)/);
        if (linkMatch) {
          const sectionNum = parseInt(linkMatch[1]);
          const rawName = linkMatch[2].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          const NAME_FIXES = { 'Ai': 'AI', 'Rag': 'RAG', 'Ide': 'IDE', 'Ides': 'IDEs', 'Ids': 'IDs', 'Devops': 'DevOps', 'Nosql': 'NoSQL', 'Sql': 'SQL', 'Rest Api': 'REST API', 'Api': 'API', 'Json': 'JSON', 'Llm': 'LLM', 'Ui': 'UI', 'Ux': 'UX', 'Css': 'CSS', 'Html': 'HTML', 'Js': 'JS', 'Ts': 'TS' };
          const sectionName = rawName.replace(/\b[A-Za-z\/]+\b/g, function (m) { return NAME_FIXES[m] || m; });
          const relativePath = linkMatch[3];

          // Determine status from emoji
          let phaseStatus = 'planned';
          if (statusCell.includes('🟡')) phaseStatus = 'in-progress';
          else if (statusCell.includes('✅')) phaseStatus = 'complete';
          else if (statusCell.includes('⬚') || statusCell.includes('◻')) phaseStatus = 'planned';

          // Determine difficulty from emoji
          let phaseDifficulty = 'unknown';
          if (difficultyCell.includes('🟢')) phaseDifficulty = 'beginner';
          else if (difficultyCell.includes('🟡')) phaseDifficulty = 'intermediate';
          else if (difficultyCell.includes('🔴')) phaseDifficulty = 'advanced';

          // Create a phase for each section
          const phase = {
            id: sectionNum,
            name: sectionName,
            status: phaseStatus,
            difficulty: phaseDifficulty,
            desc: titleCell,
            lessons: [{
              name: titleCell,
              status: phaseStatus,
              type: 'Guide',
              lang: '—',
              url: GITHUB_BASE + relativePath.replace(/^\.\//, '')
            }]
          };
          phases.push(phase);
        }
      }
      continue;
    }

    // Match Phase header - multiple formats supported:
    // Old: ### Phase 0: Setup & Tooling `12 lessons`
    // Old: <summary><strong>Phase 1: Math Foundations</strong> <code>22 lessons</code> ... <em>Description</em></summary>
    // New: ### ![](https://img.shields.io/badge/Phase_0-Setup_&_Tooling-95A5A6?style=for-the-badge) `12 lessons`
    // New: <summary><b>🟣 Phase 1 — Math Foundations</b> &nbsp;<code>22 lessons</code>&nbsp; <em>Description</em></summary>
    const phaseHeaderMatch =
      line.match(/###\s+Phase\s+(\d+):\s+(.+?)\s*`(\d+)\s+lessons?`/) ||
      line.match(/###\s+!\[\]\([^)]*?Phase[_\s]+(\d+)[-_]([^?)]+?)-[A-F0-9]{6}[^)]*\)\s*`(\d+)\s+lessons?`/i);
    const detailsHeaderMatch =
      line.match(/<summary><strong>Phase\s+(\d+):\s+(.+?)<\/strong>\s*<code>(\d+)\s+(?:lessons?|projects?)<\/code>.*?<em>(.*?)<\/em>/) ||
      line.match(/<summary>\s*<b>\s*(?:[^\w\s]+\s+)?Phase\s+(\d+)\s*[—\-:]\s*(.+?)<\/b>.*?<code>(\d+)\s+(?:lessons?|projects?)<\/code>.*?<em>(.*?)<\/em>/);

    if (phaseHeaderMatch) {
      const [, idStr, rawName] = phaseHeaderMatch;
      const id = parseInt(idStr);
      const name = rawName.replace(/_/g, ' ').trim();
      // Look for the description on the next line (blockquote)
      let desc = '';
      for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
        if (lines[j].startsWith('>')) {
          desc = lines[j].replace(/^>\s*/, '').trim();
          break;
        }
      }
      const roadmapKey = `Phase ${id}`;
      const phaseStatus = roadmapStatuses[roadmapKey]?.phaseStatus || 'planned';
      currentPhase = { id, name: name.trim(), status: phaseStatus, desc, lessons: [] };
      phases.push(currentPhase);
      inLessonTable = false;
      continue;
    }

    if (detailsHeaderMatch) {
      const [, idStr, name, , desc] = detailsHeaderMatch;
      const id = parseInt(idStr);
      const roadmapKey = `Phase ${id}`;
      const phaseStatus = roadmapStatuses[roadmapKey]?.phaseStatus || 'planned';
      currentPhase = { id, name: name.trim(), status: phaseStatus, desc: desc?.trim() || '', lessons: [] };
      phases.push(currentPhase);
      inLessonTable = false;
      continue;
    }

    // Detect start of lesson table
    if (currentPhase && line.match(/^\|\s*#\s*\|\s*Lesson/)) {
      inLessonTable = true;
      isCapstoneTable = false;
      continue;
    }

    // Skip table separator
    if (inLessonTable && line.match(/^\|[\s:|-]+\|$/)) {
      continue;
    }

    // Parse lesson rows
    if (inLessonTable && currentPhase && line.startsWith('|')) {
      // | 01 | [Dev Environment](phases/00-setup-and-tooling/01-dev-environment/) | Build | Python, Node, Rust |
      // | 02 | Multi-Layer Networks & Forward Pass | Build | Python |
      const cols = line.split('|').map(c => c.trim()).filter(c => c.length > 0);
      if (cols.length >= 4) {
        const lessonCol = cols[1];
        const typeRaw = cols[2];
        const langRaw = cols[3];

        // Type may be plain ("Build") or a shield image: ![Build](https://...)
        const typeBadgeMatch = typeRaw.match(/!\[([^\]]+)\]/);
        const type = typeBadgeMatch ? typeBadgeMatch[1] : typeRaw;

        // Lang may be plain ("Python, Rust") or emoji flags (🐍 🟦 🦀 🟣 ⚛️)
        const EMOJI_LANG = {
          '🐍': 'Python',
          '🟦': 'TypeScript',
          '🦀': 'Rust',
          '🟣': 'Julia',
          '⚛️': 'React',
          '⚛': 'React',
        };
        let lang = langRaw;
        if (/[\uD800-\uDBFF\u2600-\u27BF\u1F300-\u1FAFF]/.test(langRaw) || /[🐍🟦🦀🟣⚛]/u.test(langRaw)) {
          const tokens = Array.from(langRaw)
            .map(ch => EMOJI_LANG[ch])
            .filter(Boolean);
          if (tokens.length) lang = [...new Set(tokens)].join(', ');
          else if (langRaw.trim() === '—' || langRaw.trim() === '-') lang = '';
        }
        if (lang === '—' || lang === '-') lang = '';

        // Check if lesson has a link (meaning it has content)
        const linkMatch = lessonCol.match(/\[(.+?)\]\((.+?)\)/);
        let lessonName, url;
        if (linkMatch) {
          lessonName = linkMatch[1];
          const relativePath = linkMatch[2];
          url = GITHUB_BASE + relativePath.replace(/^\//, '');
        } else {
          lessonName = lessonCol;
          url = null;
        }

        // Get status from roadmap
        const roadmapKey = `Phase ${currentPhase.id}`;
        const roadmapPhase = roadmapStatuses[roadmapKey];
        let status = 'planned';
        if (roadmapPhase) {
          // Try to find matching lesson by fuzzy match
          const lessonNameClean = lessonName.replace(/[-–—:]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
          for (const [rName, rStatus] of Object.entries(roadmapPhase.lessons)) {
            const rNameClean = rName.replace(/[-–—:]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
            if (rNameClean.includes(lessonNameClean) || lessonNameClean.includes(rNameClean) ||
                rNameClean.split(' ').slice(0, 3).join(' ') === lessonNameClean.split(' ').slice(0, 3).join(' ')) {
              status = rStatus;
              break;
            }
          }
        }

        // If it has a link, it's at least complete (override roadmap if needed)
        if (url && status === 'planned') {
          status = 'complete';
        }

        // Capstone tables use the middle column for prerequisite phase tokens
        // (e.g., "P11 P13 P14"), not a Build/Learn enum. Keep `type` on the
        // Build/Learn axis so CSS selectors (data-type="Build"/"Learn") stay
        // valid, and emit the prereq string in a dedicated `combines` field.
        const lessonEntry = {
          name: lessonName.trim(),
          status,
          type: isCapstoneTable ? 'Capstone' : type.trim(),
          lang: lang.trim() || '—',
          ...(isCapstoneTable && { combines: type.trim() }),
          ...(url && { url }),
        };
        currentPhase.lessons.push(lessonEntry);
      }
    }

    // End of table
    if (inLessonTable && (line.match(/<\/td>/) || line.match(/<\/details>/) || (line.trim() === '' && i + 1 < lines.length && !lines[i + 1].startsWith('|')))) {
      inLessonTable = false;
    }

    // Also detect capstone table format (# | Project | Combines | Lang)
    if (currentPhase && line.match(/^\|\s*#\s*\|\s*Project/)) {
      inLessonTable = true;
      isCapstoneTable = true;
      continue;
    }
  }

  return phases;
}

// ─── Parse glossary/terms.md ─────────────────────────────────────────
function parseGlossary(content) {
  const terms = [];
  let currentTerm = null;

  for (const line of content.split('\n')) {
    // Match term headers: ### Agent or ### Adam (Optimizer)
    const termMatch = line.match(/^###\s+(.+)/);
    if (termMatch) {
      if (currentTerm && currentTerm.says && currentTerm.means) {
        terms.push(currentTerm);
      }
      currentTerm = { term: termMatch[1].trim(), says: '', means: '' };
      continue;
    }

    if (!currentTerm) continue;

    // Match "What people say" line
    const saysMatch = line.match(/\*\*What people say:\*\*\s*"?(.+?)"?\s*$/);
    if (saysMatch) {
      currentTerm.says = saysMatch[1].replace(/^"/, '').replace(/"$/, '').trim();
      continue;
    }

    // Match "What it actually means" line
    const meansMatch = line.match(/\*\*What it actually means:\*\*\s*(.+)/);
    if (meansMatch) {
      currentTerm.means = meansMatch[1].trim();
      continue;
    }
  }

  // Push the last term
  if (currentTerm && currentTerm.says && currentTerm.means) {
    terms.push(currentTerm);
  }

  return terms;
}

// ─── Main build ──────────────────────────────────────────────────────
function build() {
  console.log('📖 Reading source files...');

  const readme = fs.readFileSync(README_PATH, 'utf8');
  const roadmap = fs.readFileSync(ROADMAP_PATH, 'utf8');
  const glossary = fs.readFileSync(GLOSSARY_PATH, 'utf8');

  console.log('🔍 Parsing ROADMAP.md...');
  const roadmapStatuses = parseRoadmap(roadmap);

  console.log('🔍 Parsing README.md...');
  const phases = parseReadme(readme, roadmapStatuses);

  console.log('🔍 Parsing glossary/terms.md...');
  const glossaryTerms = parseGlossary(glossary);

  // Stats
  let totalLessons = 0;
  let completeLessons = 0;
  phases.forEach(p => {
    totalLessons += p.lessons.length;
    completeLessons += p.lessons.filter(l => l.status === 'complete').length;
  });

  console.log(`\n📊 Stats:`);
  console.log(`   Phases: ${phases.length}`);
  console.log(`   Lessons: ${totalLessons}`);
  console.log(`   Complete: ${completeLessons}`);
  console.log(`   Glossary terms: ${glossaryTerms.length}`);

  // Generate data.js
  const output = `// Auto-generated by build.js — do not edit manually.
// Last built: ${BUILD_DATE.toISOString()}

var CONTENT_META = ${JSON.stringify({
    generatedAt: BUILD_DATE.toISOString(),
    source: 'README.md, ROADMAP.md, glossary/terms.md',
    sectionCount: phases.length,
    lessonCount: totalLessons,
    glossaryCount: glossaryTerms.length
  }, null, 2)};

var PHASES = ${JSON.stringify(phases, null, 2)};

var GLOSSARY = ${JSON.stringify(glossaryTerms, null, 2)};
`;

  fs.writeFileSync(OUTPUT_PATH, output, 'utf8');
  console.log(`\n✅ Generated ${OUTPUT_PATH}`);

  // Generate RSS feed
  const SITE_URL = 'https://vibingcode.guide';
  const {buildLessons, slugFor} = require("../scripts/build-lessons");
  buildLessons(phases, SITE_URL);
  const now = BUILD_DATE.toUTCString();
  const rssItems = phases.map(p => {
    const encodedTitle = p.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const encodedDesc = (p.desc || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const link = p.lessons[0] && p.lessons[0].url ? SITE_URL + "/learn-" + slugFor(p.lessons[0]) + ".html" : `${SITE_URL}/`;
    return `  <item>
    <title>${encodedTitle}</title>
    <link>${link}</link>
    <guid isPermaLink="true">${link}</guid>
    <pubDate>${now}</pubDate>
    <description>${encodedDesc}</description>
    <category>${p.difficulty !== 'unknown' ? p.difficulty : 'unknown'}</category>
  </item>`;
  }).join('\n');

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Vibe Coding Handbook</title>
    <link>${SITE_URL}/</link>
    <description>The complete open-source handbook for AI-assisted software development.</description>
    <language>en-us</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    ${rssItems}
  </channel>
</rss>
`;

  const RSS_PATH = path.join(__dirname, 'feed.xml');
  fs.writeFileSync(RSS_PATH, rssFeed, 'utf8');
  console.log(`✅ Generated ${RSS_PATH}`);
}

build();
