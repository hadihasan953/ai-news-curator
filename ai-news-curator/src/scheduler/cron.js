import cron from "node-cron";
import { buildBriefing } from "../services/briefingService.js";
import { sendEmail } from "../services/emailService.js";

cron.schedule("0 0,8,16 * * *", async () => {
    console.log("⏰ Running news briefing at 12 AM, 8 AM, or 4 PM...");

    try {
        const briefing = await buildBriefing();
        await sendEmail(briefing);
        console.log("✅ Email sent successfully");
    } catch (err) {
        console.error("❌ Error sending briefing:", err.message);
    }
});
