import fetch from "node-fetch";

export async function sendEmail(html) {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            "accept": "application/json",
            "api-key": process.env.BREVO_API_KEY,
            "content-type": "application/json"
        },
        body: JSON.stringify({
            sender: {
                name: "AI News Curator",
                email: process.env.EMAIL_USER
            },
            to: [
                {
                    email: process.env.EMAIL_TO
                }
            ],
            subject: "📰 Your Daily AI News Briefing",
            htmlContent: html
        })
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Failed to send email: ${error}`);
    }
}
