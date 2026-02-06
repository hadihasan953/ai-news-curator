import cron from "node-cron";
import { buildBriefing } from "../services/briefingService.js";
import { sendEmail } from "../services/emailService.js";
import { settings } from "../config/settings.js";

cron.schedule("* * * * *", async () => {
    console.log("⏰ Running news briefing at 12 AM, 8 AM, or 4 PM...");

    if (!settings.notificationsEnabled) {
        console.log("⏸️ Notifications are disabled. Skipping briefing.");
        return;
    }

    try {
        const briefing = await buildBriefing();
        await sendEmail(briefing);
        console.log("✅ Email sent successfully");
    } catch (err) {
        console.error("❌ Error sending briefing:", err.message);
    }
});
