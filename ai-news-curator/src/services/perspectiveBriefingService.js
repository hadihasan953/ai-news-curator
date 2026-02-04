import { categorizedSources } from "../config/rssSources.js";
import { fetchRssArticles } from "./rssService.js";
import { summarizeText } from "./openaiService.js";
import { filterArticlesByKeywords } from "./filterService.js";
import { settings } from "../config/settings.js";
import { groupArticlesByStory } from "./storyGroupingService.js";
import { groupStoriesByCategory } from "./topicCategorizationService.js";

export async function buildPerspectiveBriefing() {
    let briefing = `
    <div style="font-family: Arial, sans-serif; max-width: 1200px; margin: 0 auto;">
        <h1 style="text-align: center; color: #333;">📰 Multi-Perspective News Briefing</h1>
        <p style="text-align: center; color: #666;">See the same stories from Left, Center, and Right perspectives</p>
        <hr style="border: 2px solid #ddd; margin: 20px 0;">
    `;

    const perspectives = ['left', 'center', 'right'];
    const allArticles = {};

    // Fetch articles from all perspectives
    for (const perspective of perspectives) {
        allArticles[perspective] = [];

        for (const source of categorizedSources[perspective]) {
            try {
                const articles = await fetchRssArticles(source.url);
                console.log(`✅ Fetched ${articles.length} articles from ${source.name} (${perspective})`);

                // Filter articles by keywords
                const filteredArticles = filterArticlesByKeywords(articles);

                for (const article of filteredArticles.slice(0, 3)) { // Limit to 3 articles per source
                    let summary = article.contentSnippet || article.description || "No summary available.";

                    // Only try AI summarization if enabled
                    if (settings.enableSummarization) {
                        try {
                            summary = await summarizeText(article.title + "\n" + (article.content || article.contentSnippet));
                            console.log(`✅ Summarized: ${article.title}`);
                        } catch (err) {
                            console.log(`⚠️ Summarization failed, using original content`);
                        }
                    }

                    allArticles[perspective].push({
                        title: article.title,
                        summary: summary,
                        link: article.link,
                        source: source.name,
                        pubDate: article.pubDate
                    });
                }
            } catch (err) {
                console.error(`❌ Failed to fetch from ${source.name}:`, err.message);
            }
        }
    }

    // Group articles by similar stories
    const groupedStories = groupArticlesByStory(
        allArticles.left,
        allArticles.center,
        allArticles.right
    );

    console.log(`📊 Grouped ${groupedStories.length} stories total`);

    // If we don't have enough grouped stories, add ungrouped articles
    if (groupedStories.length < 5) {
        console.log(`⚠️ Not enough matched stories, adding individual articles...`);

        // Add individual articles as stories
        const allIndividual = [
            ...allArticles.left.map(a => ({ left: a, center: null, right: null })),
            ...allArticles.center.map(a => ({ left: null, center: a, right: null })),
            ...allArticles.right.map(a => ({ left: null, center: null, right: a }))
        ];

        groupedStories.push(...allIndividual);
    }

    // Group stories by category (AI, Trump, Economy, etc.)
    const categorizedStories = groupStoriesByCategory(groupedStories);

    // Filter out disabled categories
    const enabledCategories = Object.entries(categorizedStories)
        .filter(([category]) => settings.enabledCategories[category] !== false);

    // Limit to maxCategoriesPerEmail
    const categoriesToShow = enabledCategories
        .sort((a, b) => b[1].length - a[1].length) // Sort by number of stories (most stories first)
        .slice(0, settings.maxCategoriesPerEmail); // Limit categories

    console.log(`📧 Showing ${categoriesToShow.length} categories in this email`);

    // Build the briefing organized by categories
    for (const [category, stories] of categoriesToShow) {
        if (stories.length === 0) continue;

        briefing += `
        <div style="margin: 40px 0; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px;">
            <h2 style="color: white; text-align: center; margin: 0; font-size: 28px;">${category}</h2>
        </div>
        `;

        // Show stories for this category
        for (let i = 0; i < Math.min(stories.length, 3); i++) { // Max 3 stories per category
            const story = stories[i];
            briefing += `
            <div style="display: table; width: 100%; margin-bottom: 30px; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
                <div style="display: table-row;">
                    ${buildPerspectiveColumn('left', '🔵 Left', story.left)}
                    ${buildPerspectiveColumn('center', '⚪ Center', story.center)}
                    ${buildPerspectiveColumn('right', '🔴 Right', story.right)}
                </div>
            </div>
            `;
        }
    }

    briefing += `
        <div style="text-align: center; margin-top: 40px; padding: 20px; background: #f5f5f5; border-radius: 8px;">
            <p style="color: #666; font-size: 14px;">
                ✨ This briefing groups related stories and shows you how different sources (Left, Center, Right) cover the same events.
            </p>
            <p style="color: #888; font-size: 12px; margin-top: 10px;">
                Stories are matched using title similarity. Articles with similar titles are grouped together to show different perspectives.
            </p>
        </div>
    </div>
    `;

    return briefing;
}

function buildPerspectiveColumn(bias, label, article) {
    const colors = {
        left: { bg: '#E3F2FD', border: '#2196F3' },
        center: { bg: '#F5F5F5', border: '#9E9E9E' },
        right: { bg: '#FFEBEE', border: '#F44336' }
    };

    if (!article) {
        return `
        <div style="display: table-cell; width: 33.33%; padding: 20px; vertical-align: top; border-left: 4px solid ${colors[bias].border}; background: ${colors[bias].bg};">
            <h3 style="margin-top: 0; color: #999;">${label}</h3>
            <p style="color: #999; font-style: italic;">No article available</p>
        </div>
        `;
    }

    return `
    <div style="display: table-cell; width: 33.33%; padding: 20px; vertical-align: top; border-left: 4px solid ${colors[bias].border}; background: ${colors[bias].bg};">
        <h3 style="margin-top: 0; color: #333;">${label}</h3>
        <h4 style="margin: 10px 0; color: #555; font-size: 16px;">${article.title}</h4>
        <p style="font-size: 12px; color: #888; margin: 5px 0;">Source: ${article.source}</p>
        <p style="margin: 10px 0; color: #666; font-size: 14px; line-height: 1.6;">${article.summary.substring(0, 200)}...</p>
        <a href="${article.link}" style="display: inline-block; margin-top: 10px; padding: 8px 16px; background: ${colors[bias].border}; color: white; text-decoration: none; border-radius: 4px; font-size: 14px;">Read More →</a>
    </div>
    `;
}
