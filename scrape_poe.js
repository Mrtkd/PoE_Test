const fs = require('fs');
const { execSync } = require('child_process');
const cheerio = require('cheerio');

// The agent is instructed to focus on these categories
const CATEGORIES = {
    EQUIPMENT: 'Equipment',
    SKILL: 'Skill',
    CRAFTING: 'Crafting'
};

// Function to fetch HTML using curl to bypass some fetch() issues in this sandbox
function fetchHtml(url) {
    try {
        const curlCommand = `curl -s "${url}" -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36" -H "Accept-Language: ja,en-US;q=0.9,en;q=0.8"`;
        return execSync(curlCommand, { encoding: 'utf-8', maxBuffer: 1024 * 1024 * 10 });
    } catch (e) {
        console.error(`Failed to fetch ${url}:`, e.message);
        return '';
    }
}

// Map keywords to categories to categorize fetched links
function categorize(text, href) {
    const textLower = text.toLowerCase();
    const hrefLower = href.toLowerCase();

    // Keywords for Equipment (装備)
    if (textLower.includes('equipment') || textLower.includes('weapons') || textLower.includes('armour') ||
        textLower.includes('jewellery') || textLower.includes('items') || textLower.includes('unique') ||
        hrefLower.includes('/equipment') || hrefLower.includes('/weapon') || hrefLower.includes('/armour') ||
        hrefLower.includes('/items') || hrefLower.includes('/unique') || text.includes('装備') || text.includes('武器') || text.includes('防具')) {
        return CATEGORIES.EQUIPMENT;
    }

    // Keywords for Skill (スキル, gem)
    if (textLower.includes('skill') || textLower.includes('gem') || textLower.includes('spells') ||
        hrefLower.includes('/skill') || hrefLower.includes('/gem') || text.includes('スキル') || text.includes('ジェム')) {
        return CATEGORIES.SKILL;
    }

    // Keywords for Crafting (クラフト, harvest, bench)
    if (textLower.includes('crafting') || textLower.includes('harvest') || textLower.includes('bench') ||
        hrefLower.includes('/craft') || hrefLower.includes('/harvest') || text.includes('クラフト')) {
        return CATEGORIES.CRAFTING;
    }

    return null; // Not matching our target categories
}

// Main extraction function
function extractLinks(html, baseUrl, sourceName) {
    const $ = cheerio.load(html);
    const results = [];

    // PoEDB often uses standard anchors, Wiki uses mw-parser-output a
    $('a').each((i, el) => {
        const text = $(el).text().trim();
        let href = $(el).attr('href');

        if (!text || !href) return;
        if (href.startsWith('#') || href.startsWith('javascript:')) return;

        // Resolve relative URLs
        try {
            href = new URL(href, baseUrl).href;
        } catch (e) {
            return; // Ignore invalid URLs
        }

        const category = categorize(text, href);
        if (category) {
            results.push({
                title: text,
                url: href,
                category: category,
                source: sourceName
            });
        }
    });

    return results;
}

function scrapePoEDB() {
    console.log('Scraping PoEDB...');
    const url = 'https://poedb.tw/jp/';
    const html = fetchHtml(url);
    if (!html) return [];
    return extractLinks(html, url, 'PoEDB');
}

function scrapePoEWiki() {
    console.log('Scraping PoE Wiki...');
    const url = 'https://www.poewiki.net/wiki/Path_of_Exile_Wiki';
    const html = fetchHtml(url);
    if (!html) return [];
    return extractLinks(html, url, 'PoE Wiki');
}

function run() {
    const poeDbData = scrapePoEDB();
    const poeWikiData = scrapePoEWiki();

    const allData = [...poeDbData, ...poeWikiData];

    // Deduplication logic based on URL and Title to avoid exactly the same link multiple times
    // Some links might have different texts but same URL, we keep the first one found for that URL
    const uniqueMap = new Map();
    allData.forEach(item => {
        // We use the URL as the unique key
        if (!uniqueMap.has(item.url)) {
            uniqueMap.set(item.url, item);
        } else {
             // If URL is the same, maybe update title if current title is too short, or just ignore
             const existing = uniqueMap.get(item.url);
             if (item.title.length > existing.title.length && !existing.title.includes(item.title)) {
                  // If we found a better title for the same URL, we can optionally update it.
                  // But for simplicity, we just keep the first one.
             }
        }
    });

    const uniqueData = Array.from(uniqueMap.values());

    console.log(`Total raw links extracted: ${allData.length}`);
    console.log(`Total unique links saved: ${uniqueData.length}`);

    const outputFile = 'poe_update_info.json';
    fs.writeFileSync(outputFile, JSON.stringify(uniqueData, null, 2), 'utf-8');
    console.log(`Data successfully saved to ${outputFile}`);
}

run();
