import Parser from "rss-parser";
const parser = new Parser();

export async function fetchRssArticles(url) {
    const feed = await parser.parseURL(url);

    return feed.items.slice(0, 3).map(item => ({
        title: item.title,
        link: item.link,
        content: item.contentSnippet || "",
        source: feed.title
    }));
}
