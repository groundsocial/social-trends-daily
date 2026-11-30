# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--11--30-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-1-2a78d6)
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
_Snapshot from 2026-11-30 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [seahawks](https://trends.google.com/trends/explore?q=seahawks&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [raiders vs browns](https://trends.google.com/trends/explore?q=raiders%20vs%20browns&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [mike love](https://trends.google.com/trends/explore?q=mike%20love&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [falcons vs vikings](https://trends.google.com/trends/explore?q=falcons%20vs%20vikings&geo=US&date=now%201-d) | 500K | 1 |
| 5 | [giants vs colts](https://trends.google.com/trends/explore?q=giants%20vs%20colts&geo=US&date=now%201-d) | 500K | 1 |
| 6 | [flood watch](https://trends.google.com/trends/explore?q=flood%20watch&geo=US&date=now%201-d) | 500K | 1 |
| 7 | [guadalajara - pachuca](https://trends.google.com/trends/explore?q=guadalajara%20-%20pachuca&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [patriots vs chargers](https://trends.google.com/trends/explore?q=patriots%20vs%20chargers&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [commanders vs cardinals](https://trends.google.com/trends/explore?q=commanders%20vs%20cardinals&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [ravens vs texans](https://trends.google.com/trends/explore?q=ravens%20vs%20texans&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 1.2K | 1 |
| 2 | [obra/superpowers](https://github.com/obra/superpowers) | 826 | 1 |
| 3 | [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 622 | 1 |
| 4 | [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 353 | 1 |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 175 | 1 |
| 6 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 655 | 1 |
| 7 | [nginx/nginx](https://github.com/nginx/nginx) | 94 | 1 |
| 8 | [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | 101 | 1 |
| 9 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 530 | 1 |
| 10 | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 552 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [AD sparkling through the city, as part of #thediamondcollective @The Diamond Co…](https://www.tiktok.com/@deathstatequilibrium/video/7691731357294152974) | 38.1M | 1 |
| 2 | [Five years ago, I started my small business with no idea what it would grow int…](https://www.tiktok.com/@megannco/video/7678479724896587038) | 30.5M | 1 |
| 3 | [I’m a very important piece of my wife’s entrepreneurial life. I help her by dis…](https://www.tiktok.com/@matthyams/video/7608671292362935566) | 26.4M | 1 |
| 4 | [The final episode of #ThePaper Season 2 has me concerned about a Season 3 happe…](https://www.tiktok.com/@minisuperheroestoday/video/7684672957888711949) | 23.9M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - chen951](https://www.tiktok.com/music/sound-0) | 1.7M | 1 |
| 2 | [original sound - Kylie Jenner](https://www.tiktok.com/music/sound-7698601135443725087) | 86.2M | 1 |
| 3 | [Sey Mami - Cinco Suave](https://www.tiktok.com/music/sound-7648818707803753229) | 54.2M | 1 |
| 4 | [McDonalds Beeping Sound - Matthew Barrie](https://www.tiktok.com/music/sound-7214099323673791238) | 35.5M | 1 |
| 5 | [origineel geluid - Abu Shalab](https://www.tiktok.com/music/sound-7691017837464259361) | 35.5M | 1 |
| 6 | [original sound - trixitrix](https://www.tiktok.com/music/sound-7691563527194135326) | 29.4M | 1 |
| 7 | [original sound - Olivia Rodrigo](https://www.tiktok.com/music/sound-7686561848350640909) | 27.3M | 1 |
| 8 | [Candyland - WOOTEN](https://www.tiktok.com/music/sound-6878756929699579906) | 16.8M | 1 |
| 9 | [original sound - ❀](https://www.tiktok.com/music/sound-7263612827293125409) | 12.6M | 1 |
| 10 | [my dAwG - 5TRXVv💫](https://www.tiktok.com/music/sound-7276818859339025198) | 12.5M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 911K | 1 |
| 2 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 1.9M | 1 |
| 3 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 610K | 1 |
| 4 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 735K | 1 |
| 5 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 271K | 1 |
| 6 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 435K | 1 |
| 7 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.2M | 1 |
| 8 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.1M | 1 |
| 9 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.2M | 1 |
| 10 | [pupsies- misery. (Official Visualizer)](https://www.youtube.com/watch?v=TNjRdugYuy8) | 10M | 1 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 1 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 1 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/720861443?i=720861445) | 1 |
| 4 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 1 |
| 5 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 1 |
| 6 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 1 |
| 7 | [Last Thing You Need - Morgan Wallen](https://music.apple.com/us/album/last-thing-you-need/6812476961?i=6812477290) | 1 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 1 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 1 |
| 10 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 1 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Claude and I found a dwarf planet candidate](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate) | 161 | 1 |
| 2 | [Post-Quantum Encryption Adoption](https://radar.cloudflare.com/post-quantum) | 97 | 1 |
| 3 | [Cyanobacterium can adapt to simulated Martian conditions](https://bioengineer.org/simulated-martian-conditions-reshape-cyanobacterial-growth-and-lipid-metabolism-for-space-missions/) | 53 | 1 |
| 4 | [Anthropic has made a major breakthrough in theoretical cryptanalysis](https://twitter.com/AndrewCurran_/status/2127127873802911864) | 241 | 1 |
| 5 | [If you want failover to work well, use it often](https://bencane.com/posts/2026-11-25-failover-often/) | 308 | 1 |
| 6 | [Banned from Google?](https://bannedfromgoogle.com/) | 293 | 1 |
| 7 | [So, I rewrote my game in C3](https://www.madrigalgames.com/blog/so-i-rewrote-my-game-in-c3/) | 67 | 1 |
| 8 | [TrojanMaxxing: One-shotting VLM backdoors with weight-space programming](https://arxiv.org/abs/2611.27425) | 198 | 1 |
| 9 | [Self-hosted software development factory](https://kudmitry.com/articles/self-hosted-software-development-factory/) | 49 | 1 |
| 10 | [How to Brew Solar Powered Coffee](https://solar.lowtechmagazine.com/2025/11/how-to-brew-solar-powered-coffee/) | 18 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [This PCIe 5.0 Expansion Card Turns A Single x16 Slot Into Four GPU Connections,…](https://www.reddit.com/r/LocalLLaMA/comments/1y8bk3b/this_pcie_50_expansion_card_turns_a_single_x16/) | 472 | 1 |
| 2 | [Qwat's happening? Qwhy the qwait?](https://www.reddit.com/r/LocalLLaMA/comments/1y8ifrq/qwats_happening_qwhy_the_qwait/) | 410 | 1 |
| 3 | [Hugging Face disables five poisoned models but a copy stayed on Ollama](https://www.reddit.com/r/LocalLLaMA/comments/1y8939x/hugging_face_disables_five_poisoned_models_but_a/) | 347 | 1 |
| 4 | [Looped Qwen3.8-27B: Retrofitting Recurrent Depth onto a Frozen Open Model](https://www.reddit.com/r/LocalLLaMA/comments/1y8t2wh/looped_qwen3827b_retrofitting_recurrent_depth/) | 168 | 1 |
| 5 | [Wake up babe, new 2-bit inkling checkpoints just dropped](https://www.reddit.com/r/LocalLLaMA/comments/1y8l0q6/wake_up_babe_new_2bit_inkling_checkpoints_just/) | 88 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [A Better UTF-8 Automaton](https://www.reddit.com/r/programming/comments/1y8oul1/a_better_utf8_automaton/) | 103 | 1 |
| 2 | [Making 3D engine for original Game Boy (not Color) technical details](https://www.reddit.com/r/programming/comments/1y88z2m/making_3d_engine_for_original_game_boy_not_color/) | 57 | 1 |
| 3 | [CoW B+ Trees are Fun](https://www.reddit.com/r/programming/comments/1y8chni/cow_b_trees_are_fun/) | 45 | 1 |
| 4 | [Fractal Cluster](https://www.reddit.com/r/programming/comments/1y8gqri/fractal_cluster/) | 7 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Spain heads to snap election](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/248b96e13014) | 2.8K | 1 |
| 2 | [Mike Love dies at 85](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2917eb4fd266) | 3.1K | 1 |
| 3 | [Trump family crypto token crash](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6cd529504917) | 1.8K | 1 |
| 4 | [AI may threaten encryption](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9a8d3b89eaf4) | 258 | 1 |
| 5 | [Thanksgiving Day celebrations](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b30e2b26d3d6) | 23K | 1 |
| 6 | [Macy's Thanksgiving Day Parade](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/049763533cfe) | 4.5K | 1 |
| 7 | [Blade Runner 2099 on Prime Video](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/40b3fbb40d6b) | 756 | 1 |
| 8 | [Flash flood risk for Southern California](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/ded6426ab70c) | 175 | 1 |
| 9 | [Man secretly records dates for AI](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/75f15cb115b2) | 507 | 1 |
| 10 | [NFL Week 12 Sunday games](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5dc4a32df54a) | 176 | 1 |


Last run: 2026-11-30T02:43:25.464Z, 8 datasets, 46 API credits.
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
