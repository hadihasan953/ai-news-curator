import fetch from "node-fetch";

export async function summarizeText(text) {
    const response = await fetch(
        "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.HF_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                inputs: text.slice(0, 1024),
                parameters: {
                    max_length: 130,
                    min_length: 30
                }
            })
        }
    );

    let data;
    try {
        data = await response.json();
    } catch (err) {
        throw new Error("Invalid JSON response from summarization API");
    }

    if (data.error) {
        throw new Error(data.error);
    }

    return data[0]?.summary_text || data[0]?.generated_text || "No summary generated.";
}
