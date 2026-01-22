import { rssSources } from "../config/rssSources.js";
import { fetchRssArticles } from "./rssService.js";
import { summarizeText } from "./openaiService.js";

export async function buildBriefing() {
    let briefing = "<h2>📰 Daily AI News Briefing</h2>";
    let articleCount = 0;

    for (const source of rssSources) {
        try {
            const articles = await fetchRssArticles(source);
            console.log(`✅ Fetched ${articles.length} articles from ${source}`);

            for (const article of articles) {
                let summary = article.content || article.contentSnippet || "No summary available.";

                try {
                    summary = await summarizeText(
                        article.title + "\n" + article.content
                    );
                    console.log(`✅ Summarized: ${article.title}`);
                } catch (err) {
                    console.log(`⚠️ Summarization failed for: ${article.title}, using original content`);
                }

                briefing += `
            <h3>${article.title}</h3>
            <p>${summary}</p>
            <a href="${article.link}">Read more</a>
            <hr/>
          `;
                articleCount++;
            }
        } catch (err) {
            console.error(`❌ Failed to fetch from ${source}:`, err.message);
        }
    }

    console.log(`📊 Total articles in briefing: ${articleCount}`);
    return briefing;
}
