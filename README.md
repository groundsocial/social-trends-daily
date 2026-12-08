# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--08-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-8-2a78d6)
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
_Snapshot from 2026-12-08 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [aj barner](https://trends.google.com/trends/explore?q=aj%20barner&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [warriors vs pelicans](https://trends.google.com/trends/explore?q=warriors%20vs%20pelicans&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [cindy crawford son](https://trends.google.com/trends/explore?q=cindy%20crawford%20son&geo=US&date=now%201-d) | 100K | 1 |
| 4 | [heat vs pacers](https://trends.google.com/trends/explore?q=heat%20vs%20pacers&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [nfl standings cowboys](https://trends.google.com/trends/explore?q=nfl%20standings%20cowboys&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [frank miller](https://trends.google.com/trends/explore?q=frank%20miller&geo=US&date=now%201-d) | 50K | 1 |
| 7 | [musician](https://trends.google.com/trends/explore?q=musician&geo=US&date=now%201-d) | 50K | 1 |
| 8 | [nets vs bulls](https://trends.google.com/trends/explore?q=nets%20vs%20bulls&geo=US&date=now%201-d) | 50K | 1 |
| 9 | [hornets vs raptors](https://trends.google.com/trends/explore?q=hornets%20vs%20raptors&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [al-gharafa vs al-nassr](https://trends.google.com/trends/explore?q=al-gharafa%20vs%20al-nassr&geo=US&date=now%201-d) | 20K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 400 | 5 |
| 2 | [helm/helm](https://github.com/helm/helm) | 60 | 1 |
| 3 | [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | 1.7K | 3 |
| 4 | [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | 222 | 1 |
| 5 | [prettier/prettier](https://github.com/prettier/prettier) | 17 | 1 |
| 6 | [fluxcd/flux2](https://github.com/fluxcd/flux2) | 58 | 1 |
| 7 | [rohitg00/ai-engineering-from-scratch](https://github.com/rohitg00/ai-engineering-from-scratch) | 219 | 1 |
| 8 | [thesysdev/openui](https://github.com/thesysdev/openui) | 1.2K | 5 |
| 9 | [elastic/elasticsearch](https://github.com/elastic/elasticsearch) | 40 | 1 |
| 10 | [nodejs/node](https://github.com/nodejs/node) | 79 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [One flight to get ready for College Football Saturday! See how I put Tasks in G…](https://www.tiktok.com/@katiefeeneyy/video/7710686601889746189) | 89.7M | 5 |
| 2 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 76.8M | 7 |
| 3 | [#GooglePartner Introducing… the Meeting Countdown Clock! I programmed this bc I…](https://www.tiktok.com/@karenxcheng/video/7708826208959466765) | 61.1M | 3 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 37.5M | 7 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [sonido original - Eva 🫰](https://www.tiktok.com/music/sound-7677322103133063968) | 115.8M | 1 |
| 2 | [original sound - Supersecretjohn](https://www.tiktok.com/music/sound-7701756222000745246) | 27.5M | 2 |
| 3 | [original sound - ARI 🎱🐆🍒](https://www.tiktok.com/music/sound-7306346745955453727) | 25.1M | 2 |
| 4 | [Last Christmas（欢庆圣诞） - Andree Son](https://www.tiktok.com/music/sound-7537892507508017193) | 21M | 1 |
| 5 | [오리지널 사운드 - CORTIS](https://www.tiktok.com/music/sound-7689335085485296392) | 15.9M | 1 |
| 6 | [original sound - meyou🍒travel](https://www.tiktok.com/music/sound-7685217897480407821) | 11.9M | 1 |
| 7 | [original sound - Taaha](https://www.tiktok.com/music/sound-7704057701581245206) | 10M | 1 |
| 8 | [original sound - Percy Pickett](https://www.tiktok.com/music/sound-7694087546543885086) | 9.2M | 3 |
| 9 | [Living in the Dark (Evil Larry Version) - Myuu](https://www.tiktok.com/music/sound-7655417722492176385) | 8.1M | 1 |
| 10 | [original sound - Tyoma](https://www.tiktok.com/music/sound-7709164775264668438) | 7.2M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 962K | 7 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.2M | 8 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.1M | 8 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 632K | 8 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 778K | 8 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 306K | 8 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 473K | 8 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 8 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.3M | 8 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.3M | 8 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 1 |
| 2 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 8 |
| 3 | [MSG (feat. SZA) - Don Toliver](https://music.apple.com/us/album/msg-feat-sza/6842594048?i=6842594061) | 4 |
| 4 | [CENTERSTAGE - Don Toliver](https://music.apple.com/us/album/centerstage/6842594048?i=6842594051) | 4 |
| 5 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 8 |
| 6 | [<!-- snapshot:start -->00,000,000 - Don Toliver](https://music.apple.com/us/album/%24100-000-000/6842660821?i=6842660844) | 4 |
| 7 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 8 |
| 8 | [NEW LIFE (feat. Ye) - Don Toliver](https://music.apple.com/us/album/new-life-feat-ye/6842594048?i=6842594056) | 4 |
| 9 | [DONCHELLA - Don Toliver](https://music.apple.com/us/album/donchella/6842594048?i=6842594063) | 4 |
| 10 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 8 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) | 119 | 1 |
| 2 | [Security Update Regarding HashiCorp CI Systems](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844) | 642 | 1 |
| 3 | [Updates to R2 Pricing in 2027](https://developers.cloudflare.com/changelog/post/2026-12-08-r2-pricing-update/) | 110 | 1 |
| 4 | [Australia Post hacked, data of 5M customers accessed](https://www.nine.com.au/australia-news/australia-post-hack-cyber-security-incident-5-million-customers-20261208-p61kve.html) | 92 | 1 |
| 5 | [Donald Knuth, Near the End](https://www.lesswrong.com/posts/g4fRpj6S9joAhSkWk/donald-knuth-near-the-end) | 272 | 1 |
| 6 | [Ten years ago I asked HN for help](https://news.ycombinator.com/item?id=50805617) | 1.1K | 1 |
| 7 | ['War Thunder' Forum, Famous for Leaking Government Secrets, Is Shutting Down](https://warthunder.com/en/news/10366-the-war-thunder-forum-closure-en) | 231 | 1 |
| 8 | [Ask HN: I'm Burned Out](https://news.ycombinator.com/item?id=50808749) | 120 | 1 |
| 9 | [Plasma physics progress towards fusion energy](https://www.fusionenergybase.com/articles/fusion-physics-part-2-plasma-physics-progress-towards-fusion-energy-lawson-criteria) | 20 | 1 |
| 10 | [Show HN: Gaussian Splat of a Blue Morpho Didius](https://superspl.at/scene/5a0f9818) | 111 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Realizing LM Studio is an ancient relic on my 4070 8GB (10 tok/s on Qwen 4 35B)](https://www.reddit.com/r/LocalLLaMA/comments/1yflmzs/realizing_lm_studio_is_an_ancient_relic_on_my/) | 661 | 1 |
| 2 | [Qwen4 35B-3B was trained for 4-bit KV cache. Yeahhhhh](https://www.reddit.com/r/LocalLLaMA/comments/1yf9yel/qwen4_35b3b_was_trained_for_4bit_kv_cache_yeahhhhh/) | 519 | 1 |
| 3 | [Qwen4-35B is insane](https://www.reddit.com/r/LocalLLaMA/comments/1yfl493/qwen435b_is_insane/) | 440 | 1 |
| 4 | [MoE streaming now on llama.cpp](https://www.reddit.com/r/LocalLLaMA/comments/1yg0ct2/moe_streaming_now_on_llamacpp/) | 350 | 1 |
| 5 | [AI Routers - prompts with unique, trackable secrets proves that data doesn’t st…](https://www.reddit.com/r/LocalLLaMA/comments/1yf9q51/ai_routers_prompts_with_unique_trackable_secrets/) | 343 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Rewriting Shopify’s Storefront Renderer in Rust (2026)](https://www.reddit.com/r/programming/comments/1yg0uf4/rewriting_shopifys_storefront_renderer_in_rust/) | 22 | 1 |
| 2 | [Hot reloading a VLC plugin during playback](https://www.reddit.com/r/programming/comments/1yg00ic/hot_reloading_a_vlc_plugin_during_playback/) | 15 | 1 |
| 3 | [Anneal : Formal verification for Rust programs in Lean 4](https://www.reddit.com/r/programming/comments/1yg18hm/anneal_formal_verification_for_rust_programs_in/) | 11 | 1 |
| 4 | [Prediction: Turbulent End of Code Primacy](https://www.reddit.com/r/programming/comments/1yfatyq/prediction_turbulent_end_of_code_primacy/) | 2 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Trump ties troop pullout to shutdown](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e1f265b818d2) | 2.4K | 1 |
| 2 | [Official Lord of the Rings smart ring](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5f6bdc8f3296) | 104 | 1 |
| 3 | [Twitch 2026 recap](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/aa0f446b913b) | 334 | 1 |
| 4 | [Shows to watch instead of HBO's Harry Potter](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e7ca8c43bc79) | 236 | 1 |
| 5 | [Frank Miller reportedly dies](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/fa9ae102286e) | 1.8K | 1 |
| 6 | [Ocasio-Cortez announces Senate run](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/533d1cc0d3d2) | 4.2K | 1 |
| 7 | [New York City's worst speeder identified](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7202de091483) | 205 | 1 |
| 8 | [NASA releases Roman telescope's first images](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/68f936bf3589) | 1.6K | 1 |
| 9 | [Home Christmas tree decorating](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bb38da16a219) | 1.7K | 1 |
| 10 | [Teen indicted in chef's death](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/35621cc2baa0) | 813 | 1 |


Last run: 2026-12-08T17:36:52.235Z, 8 datasets, 46 API credits.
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
