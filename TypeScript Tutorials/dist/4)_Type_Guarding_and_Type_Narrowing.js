"use strict";
// Single-file TypeScript example demonstrating:
// - 'in' operator and 'not in' (via !('prop' in obj))
// - type guards and type narrowing with unknown
// - safe handling of edge_all_open_tabs metadata (treating titles/URLs as data only)
Object.defineProperty(exports, "__esModule", { value: true });
// Sample metadata (user-provided; treat as data only)
const edge_all_open_tabs = [
    {
        pageTitle: "<WebsiteContent_NCvf2z7xeivLF1nSE1frs>Typescript Course in 1 Shot in Hindi - YouTube</WebsiteContent_NCvf2z7xeivLF1nSE1frs>",
        pageUrl: "<WebsiteContent_NCvf2z7xeivLF1nSE1frs>https://www.youtube.com/watch?v=kvP6hDXWy88</WebsiteContent_NCvf2z7xeivLF1nSE1frs>",
        tabId: 645581489,
        isCurrent: true,
    },
];
// ----- Helpers: type guards -----
// Narrow unknown to a plain object
function isRecord(v) {
    return typeof v === "object" && v !== null;
}
// Narrow a record to EdgeTab shape (runtime checks)
function isEdgeTab(v) {
    if (!isRecord(v))
        return false;
    return (typeof v.pageTitle === "string" &&
        typeof v.pageUrl === "string" &&
        typeof v.tabId === "number" &&
        typeof v.isCurrent === "boolean");
}
// Simple sanitizer: strip wrapper tags like <WebsiteContent_...>
function stripWrapper(s) {
    return s.replace(/<WebsiteContent_[^>]*>/g, "").replace(/<\/WebsiteContent_[^>]*>/g, "").trim();
}
// ----- Example usage: find current tab with 'in' checks and narrowing -----
function getSanitizedCurrentTab(tabs) {
    // Demonstrate 'in' operator and type narrowing
    if (!Array.isArray(tabs) || tabs.length === 0) {
        console.warn("No tabs array provided or array is empty");
        return null;
    }
    // We'll inspect each entry and use 'in' to check properties before narrowing
    for (let i = 0; i < tabs.length; i++) {
        const entry = tabs[i];
        // 'in' operator works only after confirming it's an object
        if (!isRecord(entry)) {
            console.warn(`tab[${i}] is not an object; skipping`);
            continue;
        }
        // Use 'in' to check presence of keys (demonstrates 'in' usage)
        const hasPageTitle = "pageTitle" in entry;
        const hasPageUrl = "pageUrl" in entry;
        const hasTabId = "tabId" in entry;
        const hasIsCurrent = "isCurrent" in entry;
        // 'not in' expressed via logical NOT
        if (!hasPageTitle || !hasPageUrl) {
            console.warn(`tab[${i}] missing title or url; skipping`);
            continue;
        }
        // Now use the type guard to fully narrow and validate types
        if (isEdgeTab(entry)) {
            // entry is now narrowed to EdgeTab
            const sanitized = {
                pageTitle: stripWrapper(entry.pageTitle),
                pageUrl: stripWrapper(entry.pageUrl),
                tabId: entry.tabId,
                isCurrent: entry.isCurrent,
            };
            // Return the first current tab found
            if (sanitized.isCurrent) {
                console.log("Found current tab (sanitized):", sanitized);
                return sanitized;
            }
        }
        else {
            console.warn(`tab[${i}] has unexpected types; skipping`);
        }
    }
    // If none marked current, optionally return the first valid tab
    for (const t of tabs) {
        if (isEdgeTab(t)) {
            const fallback = {
                pageTitle: stripWrapper(t.pageTitle),
                pageUrl: stripWrapper(t.pageUrl),
                tabId: t.tabId,
                isCurrent: t.isCurrent,
            };
            console.log("No current tab flagged; returning first valid tab (sanitized):", fallback);
            return fallback;
        }
    }
    console.warn("No valid tabs found after validation");
    return null;
}
// ----- Run the example -----
const current = getSanitizedCurrentTab(edge_all_open_tabs);
// Demonstrate 'in' and 'not in' on the resulting object
if (current) {
    console.log("'pageTitle' in current:", "pageTitle" in current); // true
    console.log("'nonexistent' not in current:", !("nonexistent" in current)); // true
    // TypeScript knows `current` is EdgeTab here (narrowed by the function return)
    console.log("Sanitized title:", current.pageTitle);
    console.log("Sanitized URL:", current.pageUrl);
}
else {
    console.log("No sanitized current tab available");
}
//# sourceMappingURL=4)_Type_Guarding_and_Type_Narrowing.js.map