import fetch from "node-fetch";

export async function summarizeText(text) {
    const HF_TOKEN = process.env.HF_API_KEY;

    const response = await fetch(
        "https://api-inference.huggingface.co/models/sshleifer/distilbart-cnn-12-6",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${HF_TOKEN}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ inputs: text.slice(0, 3000) })
        }
    );

    const data = await response.json();

    if (data.error) {
        throw new Error(data.error);
    }

    return data[0]?.summary_text || "No summary generated.";
}
