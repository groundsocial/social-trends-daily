# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--02-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-2-2a78d6)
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
_Snapshot from 2026-12-02 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [michael caine](https://trends.google.com/trends/explore?q=michael%20caine&geo=US&date=now%201-d) | 2M | 1 |
| 2 | [warren buffett](https://trends.google.com/trends/explore?q=warren%20buffett&geo=US&date=now%201-d) | 1M | 1 |
| 3 | [kyle francis kennedy](https://trends.google.com/trends/explore?q=kyle%20francis%20kennedy&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [southern california floods](https://trends.google.com/trends/explore?q=southern%20california%20floods&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [nme](https://trends.google.com/trends/explore?q=nme&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [ngata](https://trends.google.com/trends/explore?q=ngata&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [chi](https://trends.google.com/trends/explore?q=chi&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [home alone mcdonalds meal](https://trends.google.com/trends/explore?q=home%20alone%20mcdonalds%20meal&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [burger king](https://trends.google.com/trends/explore?q=burger%20king&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [inundaciones en el sur de california](https://trends.google.com/trends/explore?q=inundaciones%20en%20el%20sur%20de%20california&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 1.6K | 2 |
| 2 | [obra/superpowers](https://github.com/obra/superpowers) | 1K | 2 |
| 3 | [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 618 | 2 |
| 4 | [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 699 | 2 |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 228 | 2 |
| 6 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 814 | 2 |
| 7 | [nginx/nginx](https://github.com/nginx/nginx) | 145 | 2 |
| 8 | [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | 164 | 2 |
| 9 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 897 | 2 |
| 10 | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 757 | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Some of my most-worn pieces from @alo 🤎 Their Black Friday Cyber Monday event …](https://www.tiktok.com/@izabellabuzogany/video/7711376667817626910) | 47.7M | 1 |
| 2 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 41.7M | 1 |
| 3 | [AD sparkling through the city, as part of #thediamondcollective @The Diamond Co…](https://www.tiktok.com/@deathstatequilibrium/video/7691731357294152974) | 35.7M | 1 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 35.4M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - JustinFlom](https://www.tiktok.com/music/sound-7692152594898848543) | 91.8M | 1 |
| 2 | [Nasty Slowed Jersey Remix - prodbysaint](https://www.tiktok.com/music/sound-7613851493862542102) | 19.4M | 1 |
| 3 | [original sound - fairiebeth 🧚🏻✨](https://www.tiktok.com/music/sound-7685863956267338510) | 18.7M | 1 |
| 4 | [original sound - Lenainlove💛](https://www.tiktok.com/music/sound-7706362836461456158) | 18.6M | 1 |
| 5 | [original sound - Nieka Richard](https://www.tiktok.com/music/sound-7694091266275576589) | 16M | 1 |
| 6 | [original sound - Harry Mack](https://www.tiktok.com/music/sound-7705192569889917727) | 11.3M | 1 |
| 7 | [original sound - Chris](https://www.tiktok.com/music/sound-7664306734927776543) | 9.6M | 1 |
| 8 | [Hide It - SWAE](https://www.tiktok.com/music/sound-7680157780221184017) | 7.3M | 1 |
| 9 | [原創音樂 - FantasiaBeast_Cuddle](https://www.tiktok.com/music/sound-7692707003533167374) | 7.3M | 1 |
| 10 | [original sound - Your pal Luwis](https://www.tiktok.com/music/sound-7693121055972477718) | 7.2M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 788K | 1 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 984K | 2 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2M | 2 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 616K | 2 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 746K | 2 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 278K | 2 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 445K | 2 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.2M | 2 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.1M | 2 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.2M | 2 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 2 |
| 2 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/720861443?i=720861445) | 2 |
| 3 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 2 |
| 4 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 2 |
| 5 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 2 |
| 6 | [Last Thing You Need - Morgan Wallen](https://music.apple.com/us/album/last-thing-you-need/6812476961?i=6812477290) | 2 |
| 7 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 2 |
| 8 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 2 |
| 9 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 2 |
| 10 | [Flower In A Hurricane \[From GTAVI: Original Score\] - Justice, Tame Impala, SZA …](https://music.apple.com/us/album/flower-in-a-hurricane-from-gtavi-original-score/6819802963?i=6819802968) | 2 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Amazon Ergo: A fast, cost-effective open-weights model](https://www.aboutamazon.com/amazon-ergo) | 916 | 1 |
| 2 | [Advent of Code 2026](https://adventofcode.com/) | 346 | 1 |
| 3 | [Bacteria linked to inflammatory bowel disease identified with help from gamers](https://today.ucsd.edu/story/bacteria-linked-to-inflammatory-bowel-disease-identified-with-help-from-millions-of-gamers) | 117 | 1 |
| 4 | [Ty 1.0: Fast Python type checker and language server](https://astral.sh/blog/ty-1.0) | 420 | 1 |
| 5 | [Warren Buffett has died](https://www.cnbc.com/2026/12/01/warren-buffett-dies-at-age-96.html) | 861 | 1 |
| 6 | [So you just bought a $450M Leonardo da Vinci painting. Now what? (2017)](https://news.artnet.com/market/so-you-just-bought-a-450-million-da-vinci-now-what-1156268) | 33 | 1 |
| 7 | [ATProto's private data protocol is now in beta](https://atproto.com/blog/the-spaces-public-beta-is-now-live) | 216 | 1 |
| 8 | [Michael Levin's "Platonic Space Hypothesis" aims to explain emergent behavior](https://www.quantamagazine.org/does-behavior-emerge-from-beyond-the-physical-world-20261130/) | 61 | 1 |
| 9 | [Caveling-2-Mini (post-trained/fine-tuned Inkling-2-Mini)](https://caveman.so/news/introducing-caveling-2-mini) | 68 | 1 |
| 10 | [Z2RAM Claims SRAM Memory Speeds at Much Greater Density](https://spectrum.ieee.org/sram-memory-z2ram) | 68 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Someone used AI to rewrite Nvidia's Linux driver in Rust, and its unlocked cloc…](https://www.reddit.com/r/LocalLLaMA/comments/1y9pnfw/someone_used_ai_to_rewrite_nvidias_linux_driver/) | 1.7K | 1 |
| 2 | [Development of Heretic has been transferred to Vinay Umrethe, co-maintainer ori…](https://www.reddit.com/r/LocalLLaMA/comments/1y9qw51/development_of_heretic_has_been_transferred_to/) | 1.1K | 1 |
| 3 | [BEN3: State of the Art MIT Background Removal Model](https://www.reddit.com/r/LocalLLaMA/comments/1ya5r2v/ben3_state_of_the_art_mit_background_removal_model/) | 852 | 1 |
| 4 | [Introducing Amazon Ergo](https://www.reddit.com/r/LocalLLaMA/comments/1yaa0d8/introducing_amazon_ergo/) | 733 | 1 |
| 5 | [Amazon Ergo Uncensored](https://www.reddit.com/r/LocalLLaMA/comments/1yaf5kk/amazon_ergo_uncensored/) | 489 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Understanding FAT16](https://www.reddit.com/r/programming/comments/1yaa7dn/understanding_fat16/) | 90 | 1 |
| 2 | [Dragging SQL into the '90s](https://www.reddit.com/r/programming/comments/1ya22ri/dragging_sql_into_the_90s/) | 14 | 1 |
| 3 | [Pattern Matching for C++29  (proposal)](https://www.reddit.com/r/programming/comments/1y9xp70/pattern_matching_for_c29_proposal/) | 10 | 1 |
| 4 | [Data Replication In Distributed Systems \| Implement Raft From Scratch](https://www.reddit.com/r/programming/comments/1yaat3z/data_replication_in_distributed_systems_implement/) | 5 | 1 |
| 5 | [Remote procedure calls for interactive applications](https://www.reddit.com/r/programming/comments/1y9zx2l/remote_procedure_calls_for_interactive/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [MLB signings before owners' lockout](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/59280b48390b) | 207 | 1 |
| 2 | [Calls to revive the Buffett Rule](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/be100b4545f9) | 1.6K | 1 |
| 3 | [Congressional support for Israel](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6892efa81150) | 1.9K | 1 |
| 4 | [John Wayne's racist views resurface](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2833fe578505) | 565 | 1 |
| 5 | [Giving Tuesday donation appeals](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8ba284217058) | 2.7K | 1 |
| 6 | [Alice Huang-linked Nvidia chips](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a4c1b75a716f) | 2.5K | 1 |
| 7 | [Powerful storm hits Los Angeles](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/ded6426ab70c) | 2.1K | 1 |
| 8 | [First day of December](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/711a19a7a242) | 1.3K | 1 |
| 9 | [Possible Uncrustables shortage](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/1198ba09841e) | 618 | 1 |
| 10 | [Anthropic details AI cryptography attack](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9a8d3b89eaf4) | 1.9K | 1 |


Last run: 2026-12-02T01:06:32.865Z, 8 datasets, 46 API credits.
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
