import cron from "node-cron";
import { buildBriefing } from "../services/briefingService.js";
import { buildPerspectiveBriefing } from "../services/perspectiveBriefingService.js";
import { sendEmail } from "../services/emailService.js";
import { settings } from "../config/settings.js";

cron.schedule("* * * * *", async () => {
    console.log("⏰ Running news briefing at 12 AM, 8 AM, or 4 PM...");

    if (!settings.notificationsEnabled) {
        console.log("⏸️ Notifications are disabled. Skipping briefing.");
        return;
    }

    try {
        // Choose briefing style based on settings
        const briefing = settings.perspectiveMode
            ? await buildPerspectiveBriefing()
            : await buildBriefing();
        await sendEmail(briefing);
        console.log("✅ Email sent successfully");
    } catch (err) {
        console.error("❌ Error sending briefing:", err.message);
    }
});
