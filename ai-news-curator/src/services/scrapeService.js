import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeArticle(url) {
    const { data } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(data);

    // Try to get article text
    let text = $("article").text();
    if (!text) text = $("body").text();

    // Clean text and limit length for OpenAI
    return text.replace(/\s+/g, " ").trim().slice(0, 8000);
}
