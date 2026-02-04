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
    bbc: "https://feeds.bbci.co.uk/news/rss.xml",
    bbcWorld: "https://feeds.bbci.co.uk/news/world/rss.xml",
    bbcBusiness: "https://feeds.bbci.co.uk/news/business/rss.xml",
    cnn: "http://rss.cnn.com/rss/cnn_topstories.rss",
    foxNews: "https://moxie.foxnews.com/google-publisher/latest.xml",
    techcrunch: "https://techcrunch.com/feed/",
    theVerge: "https://www.theverge.com/rss/index.xml",
    npr: "https://feeds.npr.org/1001/rss.xml",
    cbsNews: "https://www.cbsnews.com/latest/rss/main",
    guardian: "https://www.theguardian.com/world/rss",
    nyPost: "https://nypost.com/feed/",
    alSumaria: "https://www.alsumaria.tv/Rss/News",
    bbcArabic: "https://feeds.bbci.co.uk/arabic/rss.xml",
    nna: "https://nna-leb.gov.lb/ar/rss",
    cnnArabic: "https://arabic.cnn.com/rss"
};

export function getActiveRssSources(settings) {
    return Object.entries(allRssSources)
        .filter(([key]) => settings.sources[key])
        .map(([, url]) => url);
}