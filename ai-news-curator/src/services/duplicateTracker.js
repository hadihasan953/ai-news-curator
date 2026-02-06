import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SENT_NEWS_FILE = path.join(__dirname, "../../data/sentNews.json");
const MAX_DAYS_TO_KEEP = 7; // Keep URLs for 7 days only

// Load sent news
function getSentNews() {
    try {
        if (!fs.existsSync(SENT_NEWS_FILE)) {
            return { sentUrls: [], lastCleanup: Date.now() };
        }
        const data = fs.readFileSync(SENT_NEWS_FILE, "utf-8");
        const parsed = JSON.parse(data);

        // Migrate old format (simple array) to new format (with timestamps)
        if (Array.isArray(parsed.sentUrls) && typeof parsed.sentUrls[0] === "string") {
            console.log("🔄 Migrating to new format with timestamps...");
            return {
                sentUrls: parsed.sentUrls.map(url => ({
                    url,
                    sentAt: Date.now()
                })),
                lastCleanup: Date.now()
            };
        }

        return parsed;
    } catch (err) {
        console.log("⚠️ Could not load sent news, starting fresh");
        return { sentUrls: [], lastCleanup: Date.now() };
    }
}

// Save sent news (with atomic write to prevent corruption)
function saveSentNews(data) {
    try {
        const tempFile = SENT_NEWS_FILE + ".tmp";
        fs.writeFileSync(tempFile, JSON.stringify(data, null, 2));
        fs.renameSync(tempFile, SENT_NEWS_FILE); // Atomic operation
    } catch (err) {
        console.error("❌ Could not save sent news:", err.message);
    }
}

// Clean up old URLs (older than MAX_DAYS_TO_KEEP)
function cleanupOldUrls(sentData) {
    const cutoffTime = Date.now() - (MAX_DAYS_TO_KEEP * 24 * 60 * 60 * 1000);
    const originalCount = sentData.sentUrls.length;

    sentData.sentUrls = sentData.sentUrls.filter(item => item.sentAt > cutoffTime);
    sentData.lastCleanup = Date.now();

    if (originalCount > sentData.sentUrls.length) {
        console.log(`🧹 Cleaned up ${originalCount - sentData.sentUrls.length} old URLs (keeping ${sentData.sentUrls.length})`);
    }

    return sentData;
}

// Filter out duplicate articles (before sending)
export function removeDuplicates(articles) {
    let sentData = getSentNews();

    // Clean up old URLs periodically (once per day)
    const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
    if (!sentData.lastCleanup || sentData.lastCleanup < oneDayAgo) {
        sentData = cleanupOldUrls(sentData);
        saveSentNews(sentData);
    }

    // Create a Set for faster lookup
    const sentUrls = new Set(sentData.sentUrls.map(item => item.url));

    const newArticles = articles.filter(
        article => !sentUrls.has(article.link)
    );

    console.log(`🔍 Filtered ${articles.length - newArticles.length} duplicate articles`);

    return newArticles;
}

// Mark articles as sent (after sending)
export function markAsSent(articles) {
    // Re-read from file to avoid race conditions
    let sentData = getSentNews();

    // Get current URLs as Set for deduplication
    const existingUrls = new Set(sentData.sentUrls.map(item => item.url));

    // Add only new URLs
    const newEntries = articles
        .filter(a => !existingUrls.has(a.link))
        .map(a => ({
            url: a.link,
            sentAt: Date.now()
        }));

    if (newEntries.length > 0) {
        sentData.sentUrls.push(...newEntries);
        saveSentNews(sentData);
        console.log(`✅ Marked ${newEntries.length} new articles as sent (${sentData.sentUrls.length} total)`);
    } else {
        console.log(`ℹ️ No new articles to mark (all already recorded)`);
    }
}
