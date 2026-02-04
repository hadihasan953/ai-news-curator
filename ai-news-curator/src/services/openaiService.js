import fetch from "node-fetch";

export async function summarizeText(text) {
    // Try OpenAI first if available, fallback to HuggingFace
    if (process.env.OPENAI_API_KEY) {
        return await summarizeWithOpenAI(text);
    } else {
        return await summarizeWithHuggingFace(text);
    }
}

async function summarizeWithOpenAI(text) {
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a news summarizer. Summarize the following article in 2-3 sentences, keeping the most important information."
                    },
                    {
                        role: "user",
                        content: text.slice(0, 2000)
                    }
                ],
                max_tokens: 150,
                temperature: 0.5
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`OpenAI API error (${response.status}): ${errorText}`);
        }

        const data = await response.json();
        return data.choices[0]?.message?.content || "No summary generated.";
    } catch (err) {
        console.error(`🔴 OpenAI error: ${err.message}`);
        throw err;
    }
}

async function summarizeWithHuggingFace(text) {
    try {
        const response = await fetch(
            "https://router.huggingface.co/models/facebook/bart-large-cnn",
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

        // Check response status
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API error (${response.status}): ${errorText}`);
        }

        let data;
        try {
            const responseText = await response.text();
            data = JSON.parse(responseText);
        } catch (err) {
            throw new Error(`Invalid JSON response. Check your HF_API_KEY in .env file`);
        }

        // Check if model is loading
        if (data.error && data.error.includes("loading")) {
            throw new Error("Model is loading, please wait...");
        }

        if (data.error) {
            throw new Error(data.error);
        }

        return data[0]?.summary_text || data[0]?.generated_text || "No summary generated.";
    } catch (err) {
        console.error(`🔴 Summarization error: ${err.message}`);
        throw err;
    }
}
