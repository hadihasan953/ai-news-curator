import { fetchRssArticles } from "./rssService.js";
import { summarizeText } from "./openaiService.js";
import { getActiveRssSources } from "../config/rssSources.js";
import { settings } from "../config/settings.js";
import { filterArticlesByKeywords } from "./filterService.js";
import { groupArticlesByCategory } from "./topicCategorizationService.js";

export async function buildBriefing() {
    const rssSources = getActiveRssSources(settings);
    let allArticles = [];

    // Fetch all articles
    for (const source of rssSources) {
        try {
            const articles = await fetchRssArticles(source);
            console.log(`✅ Fetched ${articles.length} articles from ${source}`);

            // Filter articles by keywords
            const filteredArticles = filterArticlesByKeywords(articles);

            for (const article of filteredArticles) {
                let summary = article.contentSnippet || article.description || "No summary available.";

                // Only try AI summarization if enabled
                if (settings.enableSummarization) {
                    try {
                        summary = await summarizeText(
                            article.title + "\n" + article.content
                        );
                        console.log(`✅ Summarized: ${article.title}`);
                    } catch (err) {
                        console.log(`⚠️ Summarization failed for: ${article.title}, using original content`);
                    }
                }

                allArticles.push({
                    title: article.title,
                    summary: summary,
                    link: article.link,
                    source: source
                });
            }
        } catch (err) {
            console.error(`❌ Failed to fetch from ${source}:`, err.message);
        }
    }

    // Group articles by category
    const categorizedArticles = groupArticlesByCategory(allArticles);

    console.log(`📊 Category breakdown:`);
    for (const [category, articles] of Object.entries(categorizedArticles)) {
        console.log(`   ${category}: ${articles.length} articles`);
    }

    // Build briefing organized by categories
    let briefing = `
    <div style="font-family: Arial, sans-serif; max-width: 900px; margin: 0 auto;">
        <h1 style="text-align: center; color: #333;">📰 Daily News Briefing</h1>
        <p style="text-align: center; color: #666;">Organized by Topics</p>
        <hr style="border: 2px solid #ddd; margin: 20px 0;">
    `;

    let articleCount = 0;

    // Show categories (limited by maxCategoriesPerEmail)
    const categoriesToShow = Object.entries(categorizedArticles)
        .filter(([category]) => settings.enabledCategories[category] !== false)
        .sort((a, b) => b[1].length - a[1].length)
        .slice(0, settings.maxCategoriesPerEmail);

    for (const [category, articles] of categoriesToShow) {
        if (articles.length === 0) continue;

        briefing += `
        <div style="margin: 30px 0; padding: 15px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px;">
            <h2 style="color: white; margin: 0;">${category}</h2>
        </div>
        `;

        // Show up to 10 articles per category
        for (const article of articles.slice(0, 10)) {
            briefing += `
            <div style="margin: 20px 0; padding: 15px; background: #f9f9f9; border-left: 4px solid #667eea; border-radius: 5px;">
                <h3 style="margin: 0 0 10px 0; color: #333;">${article.title}</h3>
                <p style="color: #666; line-height: 1.6;">${article.summary.substring(0, 300)}...</p>
                <a href="${article.link}" style="display: inline-block; margin-top: 10px; padding: 8px 16px; background: #667eea; color: white; text-decoration: none; border-radius: 5px;">Read More →</a>
            </div>
            `;
            articleCount++;
        }
    }

    briefing += `
        <div style="text-align: center; margin-top: 40px; padding: 20px; background: #f5f5f5; border-radius: 8px;">
            <p style="color: #666;">Total: ${articleCount} articles across ${categoriesToShow.length} categories</p>
        </div>
    </div>
    `;

    console.log(`📊 Total articles in briefing: ${articleCount}`);
    return briefing;
}
