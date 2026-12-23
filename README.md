# Evidence-Based HRM Knowledge Test

[Take the test](https://lstehlik2809.github.io/evidence-based-hrm-test/) or open `docs/index.html` offline. No build or external libraries are required.

The 35 statements, scoring key, item percentages, explanations, contingencies and distribution come from the original application based on [Rynes, Colbert & Brown (2002)](https://onlinelibrary.wiley.com/doi/abs/10.1002/hrm.10029). The findings reflect the evidence available in 2002.

Each correct response earns one point. Incorrect, uncertain and omitted answers earn zero. Overall and area scores divide by all items in the corresponding group. The marker is the original study mean of 57% among 959 HR professionals. The comparison never uses visitor data. The detailed view can filter, sort, copy or export the matching rows as CSV or Excel.

## Response collection

Only the published site submits responses. Local files work entirely offline. The browser calculates results independently of the save and reports whether the server confirmed it. There are no automatic retries.

The dedicated Cloudflare Worker accepts a JSON array with 35 enumerated answers, validates the header and appends one row to the original Google Sheets tab `Data`. The columns are `item1` through `item35` (text values TRUE, FALSE, UNCERTAIN or NOT ANSWERED) and `time` (UTC date and time). It returns no spreadsheet contents. The endpoint is public. Browser origin checks and per-IP rate limits reduce abuse but cannot guarantee unique respondents.

The only Worker secret, `DESTINATION`, contains the service account email, PEM key and spreadsheet identifier in the fields `email`, `pem` and `book`. Configure it using Workers Secrets, never in the repository or site. Deploy the Worker from `collector/` with Wrangler. GitHub Pages serves only `docs/` from main.
