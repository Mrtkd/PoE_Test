import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';

const TARGET_URLS = [
  { url: 'https://poedb.tw/jp/Equipment', category: 'Equipment' },
  { url: 'https://poedb.tw/jp/Gems', category: 'Skill' },
  { url: 'https://poedb.tw/jp/Crafting', category: 'Crafting' },
];

const POSTS_DIR = path.join(process.cwd(), 'posts');

interface ScrapedData {
  title: string;
  category: string;
  items: string[];
  sourceUrl: string;
}

function fetchHtml(url: string): string {
  try {
    const output = execSync(`curl -sL "${url}"`, { maxBuffer: 1024 * 1024 * 10 });
    return output.toString('utf8');
  } catch (error) {
    console.error(`Error fetching URL: ${url}`, error);
    return '';
  }
}

function parseData(html: string, category: string, url: string): ScrapedData {
  const $ = cheerio.load(html);

  const title = $('h1').first().text().trim() || `${category}情報`;
  const items = new Set<string>();

  // Use a generic selector to gather some interesting list-like items or table rows.
  // Given we are mocking some realistic extraction from poedb:
  $('a.nav-link, a.item_blue').each((i, el) => {
    const text = $(el).text().trim();
    if (text && text.length > 2 && text.length < 50) {
      items.add(text);
    }
  });

  if (items.size === 0) {
      // Fallback
      items.add('データが取得できませんでした。');
  }

  return {
    title,
    category,
    items: Array.from(items).slice(0, 20), // deduplicated via Set, limit to 20 for briefness
    sourceUrl: url,
  };
}

function generateMarkdown(data: ScrapedData) {
  const dateStr = new Date().toISOString().split('T')[0];
  const safeTitle = data.category.toLowerCase().replace(/[^a-z0-9]/g, '-');
  const filename = `${dateStr}-${safeTitle}.md`;
  const filepath = path.join(POSTS_DIR, filename);

  const frontmatter = `---
title: "最新の${data.category}情報"
date: "${dateStr}"
category: "${data.category}"
---
`;

  const contentLines = [
    `# ${data.title}について`,
    '',
    `## 取得アイテム一覧 (${data.category})`,
    ...data.items.map(item => `- ${item}`),
    '',
    '---',
    '',
    `**情報元 URL:** [${data.sourceUrl}](${data.sourceUrl})`
  ];

  fs.writeFileSync(filepath, frontmatter + contentLines.join('\n'));
  console.log(`Generated: ${filepath}`);
}

function main() {
  if (!fs.existsSync(POSTS_DIR)) {
    fs.mkdirSync(POSTS_DIR, { recursive: true });
  }

  const seenUrls = new Set<string>();

  for (const { url, category } of TARGET_URLS) {
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);

    console.log(`Fetching ${url} ...`);
    const html = fetchHtml(url);
    if (!html) continue;

    console.log(`Parsing data for ${category} ...`);
    const parsed = parseData(html, category, url);

    console.log(`Generating Markdown for ${category} ...`);
    generateMarkdown(parsed);
  }

  console.log('Done.');
}

main();
