# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--04-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-4-2a78d6)
[![Data: CC BY 4.0](https://img.shields.io/badge/data-CC%20BY%204.0-lightgrey)](LICENSE-DATA)
[![Code: MIT](https://img.shields.io/badge/code-MIT-lightgrey)](LICENSE)
[![Collected with Groundsocial](https://img.shields.io/badge/collected%20with-Groundsocial-0b0b0b)](https://groundsocial.dev/?ref=social-trends-daily)
<!-- badges:end -->

Every morning (06:00 UTC) a GitHub Action calls the [Groundsocial API](https://groundsocial.dev/?ref=social-trends-daily) for about 45 lists, writes today's snapshot to [`data/latest`](data/latest), appends it to the CSV history in [`data/history`](data/history), redraws the charts and updates this README. The whole run costs under 50 API credits a day.

I started it because most "what's trending" data is either a screenshot or locked behind a dashboard, and a history of it is hard to find at all. Here it is as plain JSON and CSV in git, so you can `git log` a trend, diff two days, or point a notebook at a raw URL.

## Datasets

<!-- datasets:start -->
| Dataset | What | Latest | History | Live page |
|---|---|---|---|---|
| **Google trending searches** | The top 25 trending searches of the past 24 hours by search volume, in five countries. | [JSON](data/latest/google-trends.json) | [CSV](data/history/google-trends.csv) | [groundsocial.dev/data/google-trends](https://groundsocial.dev/data/google-trends) |
| **YouTube trending videos** | The videos on YouTube's US trending shelves for music, gaming, news and sports. | [JSON](data/latest/youtube-trending.json) | [CSV](data/history/youtube-trending.csv) | [groundsocial.dev/data/youtube-trending](https://groundsocial.dev/data/youtube-trending) |
| **TikTok trending videos and sounds** | TikTok's top-videos board (US, past 7 days, by views) and what a new, logged-out visitor sees on the For You feed in the US and UK, with the sounds and hashtags those videos use. | [JSON](data/latest/tiktok-trending.json) | [CSV](data/history/tiktok-trending.csv) | [groundsocial.dev/data/tiktok-trending](https://groundsocial.dev/data/tiktok-trending) |
| **Apple Music top songs** | The Apple Music top 50 songs chart for the US and the UK. | [JSON](data/latest/apple-music-top-songs.json) | [CSV](data/history/apple-music-top-songs.csv) | [groundsocial.dev/data/apple-music-top-songs](https://groundsocial.dev/data/apple-music-top-songs) |
| **GitHub trending repositories** | GitHub's daily trending repositories: all languages, Python, TypeScript and Rust, ranked as GitHub ranks them, with stars gained today. | [JSON](data/latest/github-trending.json) | [CSV](data/history/github-trending.csv) | [groundsocial.dev/data/github-trending](https://groundsocial.dev/data/github-trending) |
| **Hacker News front page** | The top 30 stories on Hacker News at collection time. | [JSON](data/latest/hacker-news.json) | [CSV](data/history/hacker-news.csv) | [groundsocial.dev/data/hacker-news](https://groundsocial.dev/data/hacker-news) |
| **Top Reddit posts in tech subreddits** | The top 10 posts of the past day in ten developer, AI and startup subreddits. Not affiliated with Reddit. | [JSON](data/latest/reddit-tech.json) | [CSV](data/history/reddit-tech.csv) | [groundsocial.dev/data/reddit-tech](https://groundsocial.dev/data/reddit-tech) |
| **Bluesky trending topics** | What is trending on Bluesky right now, with post counts. | [JSON](data/latest/bluesky-trends.json) | [CSV](data/history/bluesky-trends.csv) | [groundsocial.dev/data/bluesky-trends](https://groundsocial.dev/data/bluesky-trends) |
<!-- datasets:end -->

## Use the data

Every file is a plain URL. Latest Google trending searches, as JSON:

```sh
curl -s https://raw.githubusercontent.com/shivanshmehendiratta/social-trends-daily/main/data/latest/google-trends.json \
  | jq -r '.groups[] | select(.group=="US") | .items[:10][] | "\(.rank). \(.title) (\(.metric))"'
```

The full history of a list, in pandas:

```python
import pandas as pd
url = "https://raw.githubusercontent.com/shivanshmehendiratta/social-trends-daily/main/data/history/github-trending.csv"
df = pd.read_csv(url, parse_dates=["date"])
df[df.group == "all"].groupby("title").date.nunique().sort_values(ascending=False).head(20)  # longest-trending repos
```

### Shape

`data/latest/<dataset>.json`:

```jsonc
{
  "id": "github-trending",
  "updated_at": "2026-11-30T06:00:12.345Z",
  "days_collected": 1,
  "groups": [
    {
      "group": "all",                 // country, category, language or subreddit
      "label": "All languages",
      "metric_label": "stars today",
      "request": "GET /v1/github/trending/repositories?since=daily",
      "items": [
        { "rank": 1, "title": "owner/repo", "url": "https://github.com/owner/repo",
          "metric": 1221, "days_on_list": 1, "meta": { "language": "Python", "stars": 28680 } }
      ]
    }
  ],
  "errors": []
}
```

`data/history/<dataset>.csv` has one row per item per day: `date,group,rank,title,url,metric`. `data/history/<dataset>/<date>.json` keeps each full day, `meta` included.

- `metric` is whatever the source ranks by (searches, views, stars, points, score, posts), or empty when the source only gives a rank (Apple Music).
- `days_on_list` counts the days an item has appeared in its group, today included.
- If a source fails on a given day, that group keeps the previous day's list with `stale_since` set, and the failure is in `errors`. Nothing is backfilled or invented.

## Today's snapshot

<!-- snapshot:start -->
_Snapshot from 2026-12-04 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [kc standings nfl](https://trends.google.com/trends/explore?q=kc%20standings%20nfl&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [monterrey - guadalajara](https://trends.google.com/trends/explore?q=monterrey%20-%20guadalajara&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [jazz vs trail blazers](https://trends.google.com/trends/explore?q=jazz%20vs%20trail%20blazers&geo=US&date=now%201-d) | 100K | 1 |
| 4 | [wizards vs heat](https://trends.google.com/trends/explore?q=wizards%20vs%20heat&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [justin tucker](https://trends.google.com/trends/explore?q=justin%20tucker&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [dakota johnson](https://trends.google.com/trends/explore?q=dakota%20johnson&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [senator kennedy](https://trends.google.com/trends/explore?q=senator%20kennedy&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [cavaliers vs bulls](https://trends.google.com/trends/explore?q=cavaliers%20vs%20bulls&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [supreme court vaccines](https://trends.google.com/trends/explore?q=supreme%20court%20vaccines&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [ella langley tour](https://trends.google.com/trends/explore?q=ella%20langley%20tour&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [mattpocock/skills](https://github.com/mattpocock/skills) | 743 | 1 |
| 2 | [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) | 47 | 1 |
| 3 | [thesysdev/openui](https://github.com/thesysdev/openui) | 222 | 1 |
| 4 | [andrewyng/openworker](https://github.com/andrewyng/openworker) | 291 | 1 |
| 5 | [Universidade-Livre/ciencia-da-computacao](https://github.com/Universidade-Livre/ciencia-da-computacao) | 58 | 1 |
| 6 | [ravindu644/Droidspaces-OSS](https://github.com/ravindu644/Droidspaces-OSS) | 134 | 1 |
| 7 | [Infisical/infisical](https://github.com/Infisical/infisical) | 102 | 1 |
| 8 | [cursor/plugins](https://github.com/cursor/plugins) | 279 | 4 |
| 9 | [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 156 | 1 |
| 10 | [TauricResearch/TradingAgents](https://github.com/TauricResearch/TradingAgents) | 212 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 76.5M | 3 |
| 2 | [Some of my most-worn pieces from @alo 🤎 Their Black Friday Cyber Monday event …](https://www.tiktok.com/@izabellabuzogany/video/7711376667817626910) | 46.7M | 3 |
| 3 | [One flight to get ready for College Football Saturday! See how I put Tasks in G…](https://www.tiktok.com/@katiefeeneyy/video/7710686601889746189) | 37.1M | 1 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 36.4M | 3 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - IShowSpeed](https://www.tiktok.com/music/sound-7702859794297654029) | 87.7M | 1 |
| 2 | [original sound - suuuniiiiii](https://www.tiktok.com/music/sound-7698625991514262293) | 77.5M | 1 |
| 3 | [original sound - Your pal Luwis](https://www.tiktok.com/music/sound-7696423169095191318) | 26.3M | 2 |
| 4 | [original sound - frey ⸝⸝ ♥︎](https://www.tiktok.com/music/sound-7590410187065461506) | 25.9M | 1 |
| 5 | [original sound - meistermatt](https://www.tiktok.com/music/sound-7695401196676320014) | 25.2M | 1 |
| 6 | [original sound - Harry Mack](https://www.tiktok.com/music/sound-7705192569889917727) | 11.5M | 2 |
| 7 | [original sound - NextMood](https://www.tiktok.com/music/sound-7707676714184887071) | 11.2M | 1 |
| 8 | [original sound - niuhhhhh](https://www.tiktok.com/music/sound-7707340306844371725) | 10.3M | 1 |
| 9 | [original sound - .](https://www.tiktok.com/music/sound-7695926879589255950) | 9.8M | 1 |
| 10 | [original sound - Grmz](https://www.tiktok.com/music/sound-7709993786650233632) | 8.3M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 847K | 3 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1M | 4 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2M | 4 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 622K | 4 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 758K | 4 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 288K | 4 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 456K | 4 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 4 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.2M | 4 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.3M | 4 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 4 |
| 2 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 4 |
| 3 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 4 |
| 4 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 4 |
| 5 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 4 |
| 6 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 4 |
| 7 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 4 |
| 8 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 4 |
| 9 | [Last Thing You Need - Morgan Wallen](https://music.apple.com/us/album/last-thing-you-need/6812476961?i=6812477290) | 4 |
| 10 | [Last Christmas (Single Version) - Wham!](https://music.apple.com/us/album/last-christmas-single-version/202117886?i=202117984) | 4 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [How I almost found the eMudhra d=4 Private Key](https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html) | 213 | 1 |
| 2 | [An OS with no threads: The Actor Model](https://www.timdbg.com/posts/dbgos-actor-model/) | 143 | 1 |
| 3 | [Got PQC?](https://www.gotpqc.com) | 38 | 1 |
| 4 | [Keeping HTTPS Connections Safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/) | 369 | 1 |
| 5 | [Why Aren't We Working Less?](https://teodordermendzhiev.com/writing/why-arent-we-working-less/) | 109 | 1 |
| 6 | [Google sent me to collections: GCP's 20-min AI alert fired 10h late ($76K bill)](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/) | 62 | 1 |
| 7 | [Avoiding embarrassment is getting expensive](https://tornikeo.com/avoiding-embarrassment/) | 225 | 1 |
| 8 | [How far behind are open-weight models?](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html) | 730 | 1 |
| 9 | [Rex is now available to everyone](https://www.superlogical.com/updates/rex-available-to-everyone) | 953 | 1 |
| 10 | [Intellectual Debt After Generative AI](https://www.noemamag.com/intellectual-debt-after-generative-ai/) | 267 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Qwen/Qwen4-35B-A3B · Hugging Face](https://www.reddit.com/r/LocalLLaMA/comments/1ycc36w/qwenqwen435ba3b_hugging_face/) | 3.8K | 1 |
| 2 | [Qwen4 35B A3B Uncensored](https://www.reddit.com/r/LocalLLaMA/comments/1ycdks7/qwen4_35b_a3b_uncensored/) | 1.3K | 1 |
| 3 | [Ugh, the wait for Qwen 4.1 is killing me, where is it!?](https://www.reddit.com/r/LocalLLaMA/comments/1yccxam/ugh_the_wait_for_qwen_41_is_killing_me_where_is_it/) | 845 | 1 |
| 4 | [Philipp Emanuel Weidmann - Wikipedia - p-e-w / Heretic](https://www.reddit.com/r/LocalLLaMA/comments/1ybygn1/philipp_emanuel_weidmann_wikipedia_pew_heretic/) | 795 | 1 |
| 5 | [Qwen4 support merged in llama.cpp](https://www.reddit.com/r/LocalLLaMA/comments/1yc3q8w/qwen4_support_merged_in_llamacpp/) | 742 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [How Module Lattice Cryptography Works](https://www.reddit.com/r/programming/comments/1ybz4u3/how_module_lattice_cryptography_works/) | 110 | 1 |
| 2 | [How a tiny HTTP response preview ended up buffering a 64 MB download](https://www.reddit.com/r/programming/comments/1yc9juc/how_a_tiny_http_response_preview_ended_up/) | 48 | 1 |
| 3 | [Heterogeneous collections using compact handles](https://www.reddit.com/r/programming/comments/1yc6uha/heterogeneous_collections_using_compact_handles/) | 29 | 1 |
| 4 | [A Vision for Pascal 2030 at EKON](https://www.reddit.com/r/programming/comments/1yc9yj0/a_vision_for_pascal_2030_at_ekon/) | 13 | 1 |
| 5 | [Our Journey Migrating to AWS IMDSv2](https://www.reddit.com/r/programming/comments/1yc6geh/our_journey_migrating_to_aws_imdsv2/) | 11 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [US payrolls fall in November](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d29c2d81eb2b) | 236 | 1 |
| 2 | [Musk says many people seem like NPCs](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/01a997283543) | 1.1K | 1 |
| 3 | [Bluesky Wrapped 2026](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4f9ecd3d7ac5) | 9.1K | 2 |
| 4 | [NSA urges post-quantum encryption shift](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9a8d3b89eaf4) | 4.5K | 1 |
| 5 | [Incident reported at Sarov nuclear center](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f37ce8f8664f) | 472 | 1 |
| 6 | [Carney says Canada will miss climate targets](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b464215f54db) | 689 | 1 |
| 7 | [Bird photography](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e91b9e15d194) | 6.8K | 1 |
| 8 | [Warren Buffett dies at 96](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/be100b4545f9) | 4.5K | 1 |
| 9 | [Michael Caine dies](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/100e2bcf-4b4c-4726-8b69-c39c9449359d) | 4.6K | 3 |
| 10 | [Harry Potter crew flies trans flag](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/edc38b84271c) | 798 | 1 |


Last run: 2026-12-04T14:16:33.984Z, 8 datasets, 46 API credits.
<!-- snapshot:end -->

## Notes on the sources

- **Google trending searches**: Google Trends "Trending now", past 24 hours, sorted by search volume. Volumes are Google's own buckets (e.g. 200K+), not exact counts.
- **YouTube trending**: the music, gaming, news and sports shelves for the US. View counts on those shelves are rounded by YouTube.
- **TikTok**: the Creative Center top-videos board (US, past 7 days, views in that period) and the trending-hashtag board, plus the For You feed a new, logged-out visitor gets in the US and UK. The "sounds" list is counted from those For You videos, so it is a small sample (about 40 videos a day), not TikTok's own sound chart. TikTok's hashtag board shows only a few hashtags to logged-out visitors.
- **Apple Music**: the top 50 songs chart for the US and UK.
- **GitHub**: the daily trending page for all languages, Python, TypeScript and Rust. `metric` is stars gained today.
- **Hacker News**: top 30 stories at collection time.
- **Reddit**: top 10 posts of the past day in ten subreddits. Not affiliated with Reddit.
- **Bluesky**: the trending topics list with post counts.

None of these platforms is affiliated with this repo or with Groundsocial. The data is what each platform shows publicly; titles and names belong to their owners.

## Run it yourself

```sh
git clone https://github.com/shivanshmehendiratta/social-trends-daily && cd social-trends-daily
GROUNDSOCIAL_API_KEY=sd_live_... node scripts/update.mjs   # Node 20+, no dependencies
```

[Sign up at groundsocial.dev](https://groundsocial.dev/?ref=social-trends-daily) for a key (100 free credits, no card); a full run is under 50 credits. To track your own lists, add an entry to [`scripts/feeds.mjs`](scripts/feeds.mjs): any of the API's [~590 endpoints](https://groundsocial.dev/docs) works, and the [OpenAPI spec](https://api.groundsocial.dev/openapi.json) lists them all. `MAX_CREDITS` caps a run (default 60).

## License

Data (everything in `data/` and `charts/`): [CC BY 4.0](LICENSE-DATA). Credit "social-trends-daily, collected with Groundsocial" with a link to this repo. Code: [MIT](LICENSE).
