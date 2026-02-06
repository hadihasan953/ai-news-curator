// export const rssSources = [
//     "https://feeds.bbci.co.uk/news/technology/rss.xml",
//     "https://techcrunch.com/feed/",
//     "https://www.theverge.com/rss/index.xml",
//     "https://www.alsumaria.tv/Rss/News",
//     "https://feeds.bbci.co.uk/arabic/rss.xml",
//     "https://nna-leb.gov.lb/ar/rss",
//     "https://arabic.cnn.com/rss",
//     "https://rss.app/feeds/MAi4CtydGTWQyB2R.xml"
// ];


// Sources categorized by political bias (similar to Ground News)
export const categorizedSources = {
    left: [
        { name: "CNN", url: "http://rss.cnn.com/rss/cnn_topstories.rss" },
        { name: "NPR", url: "https://feeds.npr.org/1001/rss.xml" },
        { name: "The Guardian", url: "https://www.theguardian.com/world/rss" }
    ],
    center: [
        { name: "BBC", url: "https://feeds.bbci.co.uk/news/technology/rss.xml" },
        { name: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml" },
        { name: "CBS News", url: "https://www.cbsnews.com/latest/rss/main" }
    ],
    right: [
        { name: "Fox News", url: "https://moxie.foxnews.com/google-publisher/latest.xml" },
        { name: "The Wall Street Journal", url: "https://feeds.a.dj.com/rss/RSSWorldNews.xml" },
        { name: "New York Post", url: "https://nypost.com/feed/" }
    ]
};

export const allRssSources = {
    bbc: { url: "https://feeds.bbci.co.uk/news/rss.xml", priority: "high" },
    bbcWorld: { url: "https://feeds.bbci.co.uk/news/world/rss.xml", priority: "high" },
    bbcBusiness: { url: "https://feeds.bbci.co.uk/news/business/rss.xml", priority: "high" },
    cnn: { url: "http://rss.cnn.com/rss/cnn_topstories.rss", priority: "high" },
    foxNews: { url: "https://moxie.foxnews.com/google-publisher/latest.xml", priority: "high" },
    techcrunch: { url: "https://techcrunch.com/feed/", priority: "medium" },
    theVerge: { url: "https://www.theverge.com/rss/index.xml", priority: "medium" },
    npr: { url: "https://feeds.npr.org/1001/rss.xml", priority: "high" },
    cbsNews: { url: "https://www.cbsnews.com/latest/rss/main", priority: "high" },
    guardian: { url: "https://www.theguardian.com/world/rss", priority: "high" },
    nyPost: { url: "https://nypost.com/feed/", priority: "medium" },
    alSumaria: { url: "https://www.alsumaria.tv/Rss/News", priority: "medium" },
    bbcArabic: { url: "https://feeds.bbci.co.uk/arabic/rss.xml", priority: "high" },
    nna: { url: "https://nna-leb.gov.lb/ar/rss", priority: "low" },
    cnnArabic: { url: "https://arabic.cnn.com/rss", priority: "high" },
    bbcSportFootball: { url: "http://newsrss.bbc.co.uk/rss/sportonline_uk_edition/football/rss.xml", priority: "medium" },
    guardianFootball: { url: "https://www.theguardian.com/football/rss", priority: "high" },
    skyFootball: { url: "https://www.skysports.com/rss/12040", priority: "medium" }
};

export function getActiveRssSources(settings) {
    let sources = Object.entries(allRssSources)
        .filter(([key]) => settings.sources[key]);

    // Filter by priority if enabled
    if (settings.onlyHighPrioritySources) {
        sources = sources.filter(([, source]) => source.priority === "high");
    }

    return sources.map(([, source]) => source.url);
}