# n8n-nodes-rowfeed

n8n community node for [Rowfeed](https://apify.com/rowfeed) Apify Actors: SEO, keyword and lead data in your n8n workflows and AI agents.

## Operations

| Operation | What you get | Price (paid to Apify, per event) |
|---|---|---|
| Keyword Search Volume | Google/Bing volume, CPC, competition, trend for a few keywords | $0.04 per lookup ($0.16 for 101 to 1,000 keywords) + $0.003 per keyword |
| Keyword Search Volume (Bulk) | the same for big lists | $0.60 per 1,000 keywords |
| Google Maps Leads | businesses with phone, website, rating, optional e-mails | from $0.002 per place |
| Website Contacts | company e-mails, phones, socials, contact forms | $0.002 per website |
| Company Enrichment by Domain | name, socials, tech stack, mail provider, domain age | $0.002 per company |
| Impressum / Company Data | legal name, address, HRB number, VAT ID, directors (DE/AT/CH) | $0.002 per website |
| Google Search Results | organic results for any query and country | $0.003 per page |
| Backlinks, Domain Authority, Website Traffic, SEO Site Audit, Competitor Keywords | SEO data per domain | see each Actor |
| Google Maps Reviews, YouTube Transcript | reviews and transcripts | see each Actor |
| Run Any Rowfeed Actor | any Actor from apify.com/rowfeed with your own JSON input | see each Actor |

Each operation takes a list (one entry per line), plus location and language where it matters. Commas stay part of a place, search or keyword. If a run stops early, you still get the rows it delivered, and every row then has a `rowfeed_warning` field with the reason. **Additional Input (JSON)** passes any other field from the Actor's input. The node starts the run, waits for it to finish and returns one n8n item per result row. It also works as a tool for the n8n AI Agent.

## Templates

- [Create link outreach Gmail drafts](https://n8n.io/workflows/26897-create-link-outreach-gmail-drafts-with-apify-openai-and-google-sheets/): sites that link to your competitors but not to you, with contacts and an AI-written draft for each. It uses n8n's Apify node, so it also runs without this package.

## Setup

1. In n8n: Settings > Community Nodes > Install > `n8n-nodes-rowfeed`.
2. Create a **Rowfeed (Apify) API** credential with your Apify API token (Apify Console > Settings > API & Integrations). A free Apify account works for the examples; some Actors also include free live runs every month (500 keywords, 100 domains for authority or traffic). For more you need a paid Apify plan (any plan).
3. Add the **Rowfeed** node, pick an operation and run.

Runs are billed to your own Apify account at each Actor's pay-per-event price; there is no other fee.

## License

MIT
