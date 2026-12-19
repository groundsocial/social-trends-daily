# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--19-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-18-2a78d6)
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
_Snapshot from 2026-12-19 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [indiana vs byu](https://trends.google.com/trends/explore?q=indiana%20vs%20byu&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [cincinnati vs alabama](https://trends.google.com/trends/explore?q=cincinnati%20vs%20alabama&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [luigi mangione](https://trends.google.com/trends/explore?q=luigi%20mangione&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [chi mcbride hawaii five-0 actor](https://trends.google.com/trends/explore?q=chi%20mcbride%20hawaii%20five-0%20actor&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [bulls vs spurs](https://trends.google.com/trends/explore?q=bulls%20vs%20spurs&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [knicks vs wizards](https://trends.google.com/trends/explore?q=knicks%20vs%20wizards&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [warriors vs raptors](https://trends.google.com/trends/explore?q=warriors%20vs%20raptors&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [mls cup final](https://trends.google.com/trends/explore?q=mls%20cup%20final&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [grant](https://trends.google.com/trends/explore?q=grant&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [jazz vs celtics](https://trends.google.com/trends/explore?q=jazz%20vs%20celtics&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [google/GNM](https://github.com/google/GNM) | 329 | 1 |
| 2 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 1.3K | 2 |
| 3 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 83 | 1 |
| 4 | [HiveForensics-AI/knolo-core](https://github.com/HiveForensics-AI/knolo-core) | 12 | 1 |
| 5 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.2K | 6 |
| 6 | [commaai/openpilot](https://github.com/commaai/openpilot) | 383 | 3 |
| 7 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 598 | 2 |
| 8 | [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | 305 | 2 |
| 9 | [antirez/ds4](https://github.com/antirez/ds4) | 75 | 1 |
| 10 | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | 654 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 44.9M | 4 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 28M | 15 |
| 3 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 23.5M | 7 |
| 4 | [My dream lunch is a burger, fries, and an ice cold Coca-Cola Zero Sugar. This n…](https://www.tiktok.com/@broccyourbody/video/7709601782481063199) | 22.1M | 2 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - 🫵🏻 🫪](https://www.tiktok.com/music/sound-7698625991514262293) | 81.8M | 2 |
| 2 | [original sound - f  ❤︎ ⊹.](https://www.tiktok.com/music/sound-7590410187065461506) | 27.9M | 3 |
| 3 | [original sound - chachaslide](https://www.tiktok.com/music/sound-6855717969654319877) | 24.3M | 1 |
| 4 | [original sound - Untold Facts](https://www.tiktok.com/music/sound-7704461371613776641) | 23.1M | 1 |
| 5 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 21.2M | 2 |
| 6 | [original sound - darkparadiise](https://www.tiktok.com/music/sound-7638337664638274336) | 15.5M | 1 |
| 7 | [original sound - meiwooni](https://www.tiktok.com/music/sound-7705086972095662878) | 15.2M | 1 |
| 8 | [original sound - Homeofclips](https://www.tiktok.com/music/sound-7710319351517940493) | 14.4M | 1 |
| 9 | [original sound - Prince_k_3766](https://www.tiktok.com/music/sound-7690156697751030550) | 12.1M | 1 |
| 10 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 11.5M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.3M | 2 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 18M | 10 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.2M | 17 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.7M | 18 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.5M | 18 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 654K | 18 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 819K | 18 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 350K | 18 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 517K | 18 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 18 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 18 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 18 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 18 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 18 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 18 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 14 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 18 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 18 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 18 |
| 10 | [Last Christmas (Single Version) - Wham!](https://music.apple.com/us/album/last-christmas-single-version/202117886?i=202117984) | 18 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Wix refunded my com domain transfer, locked my account, and now claims ownership](https://news.ycombinator.com/item?id=50962809) | 139 | 1 |
| 2 | [Anna's Archive Torrent Swarm Triage](https://project-elyx.github.io/ATor/) | 1.2K | 1 |
| 3 | [Muse Glimmer 1.5](https://dev.meta.ai/models/muse-glimmer) | 575 | 1 |
| 4 | [Cyberpunk 2077 playable at 70fps on Linux on M5 Max MacBook](https://weirdware.io/aurora/cyberpunk-performance.html) | 269 | 1 |
| 5 | [The Missing IBM Slides](https://mylesmarino.com/posts/ibm) | 63 | 1 |
| 6 | [PureDarwin 2026.12: A Fresh Start](https://puredarwin.org/news/PureDarwin-2026-12-A-Fresh-Start.html) | 24 | 1 |
| 7 | [GTA VI Now Playable at 30 FPS on Linux](https://portwatch-vi.xyz/) | 472 | 1 |
| 8 | [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) | 719 | 1 |
| 9 | [Ask HN: How can one help improve open models?](https://news.ycombinator.com/item?id=50960937) | 269 | 1 |
| 10 | [Redis confirms GitHub breach: Hijacked accounts hit signing key](https://knoxcall.com/blog/article/redis-github-breach-package-signing-key) | 284 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Nvidia RTX 5090 shipments reportedly increase tenfold at US retailer, RTX 5070 …](https://www.reddit.com/r/LocalLLaMA/comments/1yo2viv/nvidia_rtx_5090_shipments_reportedly_increase/) | 1.1K | 1 |
| 2 | [8x Pro 6000 or how i learned to vaporize my savings](https://www.reddit.com/r/LocalLLaMA/comments/1yob3ww/8x_pro_6000_or_how_i_learned_to_vaporize_my/) | 1.1K | 1 |
| 3 | [muse-glimmer-1.5](https://www.reddit.com/r/LocalLLaMA/comments/1yo6cp1/museglimmer15/) | 790 | 1 |
| 4 | [Glimmer 1.5 30B. New local king?](https://www.reddit.com/r/LocalLLaMA/comments/1yo9b6v/glimmer_15_30b_new_local_king/) | 723 | 1 |
| 5 | [Artificial Analysis releases Intelligence Index v5.1](https://www.reddit.com/r/LocalLLaMA/comments/1ynwwtw/artificial_analysis_releases_intelligence_index/) | 578 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [If you type near a microphone, you're thinking out loud](https://www.reddit.com/r/programming/comments/1yog557/if_you_type_near_a_microphone_youre_thinking_out/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Avengers: Doomsday reviews](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d97df5adec52) | 7.7K | 2 |
| 2 | [2026 year in review](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/19e2f1de0dd3) | 904 | 1 |
| 3 | [Epstein files](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/668fa4c26afa) | 1.1K | 1 |
| 4 | [AI avatars of dead loved ones](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d999d1a239e5) | 1.1K | 1 |
| 5 | [Hegseth misspeaks at Turning Point](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e7c277cc37c5) | 1.4K | 1 |
| 6 | [Burnham's House of Lords plan](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/929bdb51ef06) | 3.2K | 2 |
| 7 | [Last sky photo in camera roll](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f65fc1f5d1f8) | 1.2K | 1 |
| 8 | [Boreen daily trivia scores](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6d6ef12d751f) | 5.1K | 3 |
| 9 | [Advent calendar days 18 and 19](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/711a19a7a242) | 8.3K | 1 |
| 10 | [John Travolta's GQ photoshoot](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2df879c8288a) | 493 | 1 |


Last run: 2026-12-19T11:27:31.671Z, 8 datasets, 46 API credits.
<!-- snapshot:end -->50B valuation in a Shanghai IPO](https://maccus.fr/en/deepseek-ipo-250-billion/) | 288 | 1 |
| 6 | [Attention (Really) Is All You Need](https://nickalexander.org/attention-really-is-all-you-need.html) | 121 | 1 |
| 7 | [Multifactor (YC F25) is hiring an agent infrastructure engineer in San Francisco](https://www.ycombinator.com/companies/multifactor/jobs/JR7YPJD-senior-software-engineer-agent-infrastructure) | 1 | 1 |
| 8 | [Danish nonprofit Facebook alternative passed its two-year user goal in two days](https://maccus.fr/en/theta-danish-social-network/) | 832 | 1 |
| 9 | [MyTcl Is a Tcl/Tk IDE](https://wiki.tcl-lang.org/page/MyTcl+2) | 42 | 1 |
| 10 | [Qwen-SVG](https://github.com/QwenLM/Qwen-SVG) | 569 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [I’m doing my part…](https://www.reddit.com/r/LocalLLaMA/comments/1yhsneb/im_doing_my_part/) | 2K | 1 |
| 2 | [New US bill to put local models behind identity verification](https://www.reddit.com/r/LocalLLaMA/comments/1yh7a5s/new_us_bill_to_put_local_models_behind_identity/) | 1.8K | 1 |
| 3 | [Google Research Teases 72.6B 4.1A MoE Model](https://www.reddit.com/r/LocalLLaMA/comments/1yhjrsp/google_research_teases_726b_41a_moe_model/) | 956 | 1 |
| 4 | [Nvidia dire warnings about its Hugging Face platform acquisition](https://www.reddit.com/r/LocalLLaMA/comments/1yh96h8/nvidia_dire_warnings_about_its_hugging_face/) | 869 | 1 |
| 5 | [NAND prices fell for the first time in nearly two years, and analysts now expec…](https://www.reddit.com/r/LocalLLaMA/comments/1yh7vzy/nand_prices_fell_for_the_first_time_in_nearly_two/) | 548 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [GitHub Sponsors took a <!-- snapshot:start -->,000 fee on a <!-- snapshot:start -->,000 donation](https://www.reddit.com/r/programming/comments/1yhngr8/github_sponsors_took_a_1000_fee_on_a_1000_donation/) | 1.3K | 1 |
| 2 | [Researchers escaped a rented GPU container in Runpod and gained access to 164 T…](https://www.reddit.com/r/programming/comments/1yhjrc8/researchers_escaped_a_rented_gpu_container_in/) | 290 | 1 |
| 3 | [VS Code finally supports SHA-256 git repositories](https://www.reddit.com/r/programming/comments/1yh41e9/vs_code_finally_supports_sha256_git_repositories/) | 183 | 1 |
| 4 | [Postgres 19: JIT Defaults Are Flip-Flopping](https://www.reddit.com/r/programming/comments/1yhoshg/postgres_19_jit_defaults_are_flipflopping/) | 13 | 1 |
| 5 | [Why write engineering blog posts?](https://www.reddit.com/r/programming/comments/1yhki0c/why_write_engineering_blog_posts/) | 12 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Don McLean dies at 81](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b1a7d46a7792) | 471 | 1 |
| 2 | [Game Awards reveals and rumors](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/87021b3c3acd) | 1.3K | 1 |
| 3 | [ICE detention and enforcement](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/aa4f6dc8e333) | 721 | 1 |
| 4 | [Dow falls below 50,000](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/dbb7c0a7ce79) | 394 | 1 |
| 5 | [Israeli government formation](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/43e155ffb555) | 3.8K | 1 |
| 6 | [Kelsey Grammer's second job advice](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f861cd2457da) | 941 | 1 |
| 7 | [Nvidia cuts Jensen Huang's pay to <!-- snapshot:start -->](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e9b70ebdfda8) | 6.6K | 1 |
| 8 | [Brookline may have caught wrong owl](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8d24d2858648) | 444 | 1 |
| 9 | [Home Christmas tree decorating](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bb38da16a219) | 2.8K | 2 |
| 10 | [TIME names Dario Amodei Person of the Year](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/16fc289dcad3) | 1.4K | 1 |


Last run: 2026-12-10T21:55:28.328Z, 8 datasets, 46 API credits.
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
