import express from "express";
import { settings } from "../config/settings.js";

const router = express.Router();

router.get("/settings", (req, res) => {
    res.json(settings);
});

router.post("/toggle/:type/:name/:action", (req, res) => {
    const { type, name, action } = req.params;

    if (action !== "enable" && action !== "disable") {
        return res.status(400).json({ error: "Action must be 'enable' or 'disable' " });
    }

    const enabled = action === "enable";

    if (type === "notifications") {
        settings.notificationEnabled = enabled;
        return res.json({
            message: `Notifications ${action}d successfully`,
            enabled
        });
    }

    if (type === "source") {
        if (!settings.sources.hasOwnProperty(name)) {
            return res.status(400).json({ error: "Source not found" });
        }
        settings.sources[name] = enabled;
        return res.json({
            message: `${name} ${action}d successfully`,
            enabled
        });
    }
    res.status(400).json({ error: "Invalid type. Use 'notifications' or 'source'." });
});

// Keyword filter management
router.post("/keywords/toggle/:action", (req, res) => {
    const { action } = req.params;
    if (action === "enable") {
        settings.keywordFilter.enabled = true;
        res.json({ message: "Keyword filter enabled", enabled: true });
    } else if (action === "disable") {
        settings.keywordFilter.enabled = false;
        res.json({ message: "Keyword filter disabled", enabled: false });
    } else {
        res.status(400).json({ error: "Action must be 'enable' or 'disable'" });
    }
});

router.post("/keywords", (req, res) => {
    const { keywords, caseSensitive } = req.body;

    if (keywords && Array.isArray(keywords)) {
        settings.keywordFilter.keywords = keywords;
    }

    if (typeof caseSensitive === "boolean") {
        settings.keywordFilter.caseSensitive = caseSensitive;
    }

    res.json({
        message: "Keywords updated",
        keywordFilter: settings.keywordFilter
    });
});

router.get("/keywords", (req, res) => {
    res.json(settings.keywordFilter);
});

// Category management
router.get("/categories", (req, res) => {
    res.json(settings.enabledCategories);
});

router.post("/categories/:action", (req, res) => {
    const { action } = req.params;
    const { category } = req.body;

    if (!category) {
        return res.status(400).json({ error: "Category name required in request body" });
    }

    if (!settings.enabledCategories.hasOwnProperty(category)) {
        return res.status(404).json({ error: "Category not found" });
    }

    if (action === "enable") {
        settings.enabledCategories[category] = true;
        res.json({ message: `${category} enabled`, category, enabled: true });
    } else if (action === "disable") {
        settings.enabledCategories[category] = false;
        res.json({ message: `${category} disabled`, category, enabled: false });
    } else {
        res.status(400).json({ error: "Action must be 'enable' or 'disable'" });
    }
});

export default router;