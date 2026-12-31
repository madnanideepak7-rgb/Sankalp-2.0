# Sankalp (संकल्प)
One day. One promise. Keep it. Created by Deepak Madnani with AI. DEEPLIT.

## Publish and install
1. Unzip. In your GitHub repository choose Add file > Upload files, drag in the contents of the SANKALP folder (index.html at the top level), commit.
2. Settings > Pages > Deploy from a branch > main, / (root).
3. Open the HTTPS address in Chrome on Android, menu > Add to Home screen > Install.

When updating files, change `sankalp-v1` in sw.js, then close and reopen the app.

## Privacy, security, backup
Data is one AES-256-GCM record in IndexedDB; key from PBKDF2-SHA256 (600,000 rounds). Nothing is uploaded. Not unhackable: a compromised device or altered hosting code can expose data. Forgotten passwords cannot be recovered. Export backups often; clearing browser data deletes records.

## Testing
`node test.mjs` covers day boundary, leap day, scoring, streak, warnings, encryption. Screens, offline use and installation have NOT been browser-tested.

## Warning rule used
Yellow: 3+ on each of 7 days. Red: 4+ on each of 14 days, or a rolling 7-day total of 6+ on each of 14 days.

## Not built yet
Audio, English meanings, bundled texts of other faiths, heatmap, line and comparison charts, custom date range, checklist item notes, avatar, separate docs files.

Chalisa text was typed from memory by Claude: check it against a trusted edition such as Gita Press.
