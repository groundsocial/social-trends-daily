# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--03-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-3-2a78d6)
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
_Snapshot from 2026-12-03 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [real sociedad vs real madrid](https://trends.google.com/trends/explore?q=real%20sociedad%20vs%20real%20madrid&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [chi mcbride](https://trends.google.com/trends/explore?q=chi%20mcbride&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [find my audio twin](https://trends.google.com/trends/explore?q=find%20my%20audio%20twin&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [barcelona vs atlético](https://trends.google.com/trends/explore?q=barcelona%20vs%20atl%C3%A9tico&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [barcelona - atlético madrid](https://trends.google.com/trends/explore?q=barcelona%20-%20atl%C3%A9tico%20madrid&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [knicks vs bucks](https://trends.google.com/trends/explore?q=knicks%20vs%20bucks&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [nuggets vs 76ers](https://trends.google.com/trends/explore?q=nuggets%20vs%2076ers&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [raptors vs spurs](https://trends.google.com/trends/explore?q=raptors%20vs%20spurs&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [lakers vs pelicans](https://trends.google.com/trends/explore?q=lakers%20vs%20pelicans&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [toluca vs cruz azul](https://trends.google.com/trends/explore?q=toluca%20vs%20cruz%20azul&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [elementalsouls/Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) | 1.6K | 3 |
| 2 | [obra/superpowers](https://github.com/obra/superpowers) | 973 | 3 |
| 3 | [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything) | 577 | 3 |
| 4 | [jingyaogong/minimind](https://github.com/jingyaogong/minimind) | 557 | 3 |
| 5 | [cursor/plugins](https://github.com/cursor/plugins) | 232 | 3 |
| 6 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 839 | 3 |
| 7 | [nginx/nginx](https://github.com/nginx/nginx) | 132 | 3 |
| 8 | [openvinotoolkit/openvino](https://github.com/openvinotoolkit/openvino) | 157 | 3 |
| 9 | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 809 | 3 |
| 10 | [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 693 | 3 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 65.1M | 2 |
| 2 | [Some of my most-worn pieces from @alo 🤎 Their Black Friday Cyber Monday event …](https://www.tiktok.com/@izabellabuzogany/video/7711376667817626910) | 51.5M | 2 |
| 3 | [#PayPalPartner #ad Three people, three completely different gift ideas 😂🎁 Che…](https://www.tiktok.com/@findjeremiah/video/7711797683454774558) | 36M | 1 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 34.7M | 2 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - 1evese](https://www.tiktok.com/music/sound-7683996993441680158) | 87.7M | 1 |
| 2 | [original sound - Benicio ⁶𓅓👑](https://www.tiktok.com/music/sound-7685976234618817294) | 72M | 1 |
| 3 | [original sound - Leinard_Vance🤓](https://www.tiktok.com/music/sound-7692690751859297031) | 68.8M | 1 |
| 4 | [original sound - reag☺️](https://www.tiktok.com/music/sound-7682596679362628366) | 37.2M | 1 |
| 5 | [original sound - Biscuit Johnson](https://www.tiktok.com/music/sound-7696718079053187871) | 31.2M | 1 |
| 6 | [original sound - Supersecretjohn](https://www.tiktok.com/music/sound-7701756222000745246) | 26.8M | 1 |
| 7 | [Tick tock kid - Tony the sharkboy](https://www.tiktok.com/music/sound-6729609169894148870) | 23.2M | 1 |
| 8 | [sonido original - Crls_vl ⟢](https://www.tiktok.com/music/sound-7269257033940732677) | 21.7M | 1 |
| 9 | [original sound - fairiebeth 🧚🏻✨](https://www.tiktok.com/music/sound-7685863956267338510) | 18.8M | 2 |
| 10 | [Night Wolf Sounds](https://www.tiktok.com/music/sound-7305698162303993858) | 18.7M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 816K | 2 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1M | 3 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2M | 3 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 619K | 3 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 752K | 3 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 283K | 3 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 450K | 3 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 3 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.2M | 3 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.2M | 3 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 3 |
| 2 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 3 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/720861443?i=720861445) | 3 |
| 4 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 3 |
| 5 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 3 |
| 6 | [Last Thing You Need - Morgan Wallen](https://music.apple.com/us/album/last-thing-you-need/6812476961?i=6812477290) | 3 |
| 7 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 3 |
| 8 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 3 |
| 9 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 3 |
| 10 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 3 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [NSA advises immediate transition to post-quantum cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) | 1.9K | 1 |
| 2 | [Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) | 629 | 1 |
| 3 | [Agent harnesses need their eBPF](https://ut-infraai.github.io/2026/12/01/agent-harnesses-need-their-ebpf/) | 62 | 1 |
| 4 | [What to Make of the NSA Advisory](https://words.filippo.io/nsa-advisory/) | 743 | 1 |
| 5 | [Jeff Dean's startup raises <!-- snapshot:start -->.2B Seed Round](https://www.discoveryloop.com/blog/our-seed-round/) | 28 | 1 |
| 6 | [Joint statement on transition to post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/) | 174 | 1 |
| 7 | [The E-ink Computing Challenge](https://riddle.press/the-e-ink-computing-challenge/) | 97 | 1 |
| 8 | [The end of freelance web development](https://marcarea.com/weblog/2026/11/04/ai-and-me) | 440 | 1 |
| 9 | [Nvidia partners with SpaceX to launch datacenters into space](https://www.nextplatform.com/compute/2026/12/02/nvidia-partners-with-spacex-to-launch-datacenters-into-space/5313880) | 395 | 1 |
| 10 | [We moved 1.7 TB off pgvector to our own Rust search engine](https://circleback.ai/blog/moving-meeting-search-off-postgres-and-pgvector) | 11 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [I trained a 1.51M parameter Transformer from scratch inside Ring-0 TempleOS V5.…](https://www.reddit.com/r/LocalLLaMA/comments/1yatthf/i_trained_a_151m_parameter_transformer_from/) | 722 | 1 |
| 2 | [AWS will let you run Claude on-prem so you don't have to trust Anthropic with y…](https://www.reddit.com/r/LocalLLaMA/comments/1yb76rp/aws_will_let_you_run_claude_onprem_so_you_dont/) | 546 | 1 |
| 3 | [Data point: Moderna says it doesn't trust cloud and is going local](https://www.reddit.com/r/LocalLLaMA/comments/1ybd6vd/data_point_moderna_says_it_doesnt_trust_cloud_and/) | 542 | 1 |
| 4 | [GLM 5.5 incoming?](https://www.reddit.com/r/LocalLLaMA/comments/1yb4d32/glm_55_incoming/) | 520 | 1 |
| 5 | [Qwen3.8-27B that learns without fine-tuning](https://www.reddit.com/r/LocalLLaMA/comments/1yasyak/qwen3827b_that_learns_without_finetuning/) | 455 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [JetBrains at 26: Our Priorities](https://www.reddit.com/r/programming/comments/1yauvec/jetbrains_at_26_our_priorities/) | 536 | 1 |
| 2 | [Proof-Oriented Programming in Verus vs. Lean](https://www.reddit.com/r/programming/comments/1ybfvq4/prooforiented_programming_in_verus_vs_lean/) | 33 | 1 |
| 3 | [What is a specification ? What KAOS teaches spec-driven development.](https://www.reddit.com/r/programming/comments/1ybbcoi/what_is_a_specification_what_kaos_teaches/) | 3 | 1 |
| 4 | [Connection Refused, Timeouts and Unreachable Hosts Explained](https://www.reddit.com/r/programming/comments/1ybf8w5/connection_refused_timeouts_and_unreachable_hosts/) | 2 | 1 |
| 5 | [Advent of Kernel Optimization](https://www.reddit.com/r/programming/comments/1yb54d3/advent_of_kernel_optimization/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Anthropic details AI cryptography attack](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9a8d3b89eaf4) | 2.3K | 2 |
| 2 | [Bluesky Wrapped 2026](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4f9ecd3d7ac5) | 5.2K | 1 |
| 3 | [Nvidia corruption allegations](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a4c1b75a716f) | 6.4K | 1 |
| 4 | [ICE plans social media monitoring](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e4478c87e2fc) | 3.5K | 2 |
| 5 | [First day of December](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/711a19a7a242) | 3K | 2 |
| 6 | [Boreen daily trivia scores](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6d6ef12d751f) | 1.5K | 1 |
| 7 | [Michael Caine dies](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/100e2bcf-4b4c-4726-8b69-c39c9449359d) | 4.2K | 2 |
| 8 | [Name a quote from Star Trek](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a3a60f1afccf) | 311 | 1 |
| 9 | [Congress energy permitting overhaul vote](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8da15c7389a2) | 2K | 1 |
| 10 | [Powerful storm hits Los Angeles](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/ded6426ab70c) | 2.7K | 2 |


Last run: 2026-12-03T06:09:10.700Z, 8 datasets, 46 API credits.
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
