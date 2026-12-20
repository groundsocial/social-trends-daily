# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--20-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-19-2a78d6)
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
_Snapshot from 2026-12-20 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [texas tech vs miami fl](https://trends.google.com/trends/explore?q=texas%20tech%20vs%20miami%20fl&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [chicago bears vs buffalo bills](https://trends.google.com/trends/explore?q=chicago%20bears%20vs%20buffalo%20bills&geo=US&date=now%201-d) | 1M | 1 |
| 3 | [seahawks vs philadelphia eagles](https://trends.google.com/trends/explore?q=seahawks%20vs%20philadelphia%20eagles&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [braylon staley](https://trends.google.com/trends/explore?q=braylon%20staley&geo=US&date=now%201-d) | 500K | 1 |
| 5 | [texas vs boise state](https://trends.google.com/trends/explore?q=texas%20vs%20boise%20state&geo=US&date=now%201-d) | 500K | 1 |
| 6 | [bears nfl standings](https://trends.google.com/trends/explore?q=bears%20nfl%20standings&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [barcelona vs real sociedad](https://trends.google.com/trends/explore?q=barcelona%20vs%20real%20sociedad&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [lakers vs nuggets](https://trends.google.com/trends/explore?q=lakers%20vs%20nuggets&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [aja wilson](https://trends.google.com/trends/explore?q=aja%20wilson&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [bulls vs mavericks](https://trends.google.com/trends/explore?q=bulls%20vs%20mavericks&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [google/GNM](https://github.com/google/GNM) | 1.2K | 2 |
| 2 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 1.4K | 3 |
| 3 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 613 | 2 |
| 4 | [HiveForensics-AI/knolo-core](https://github.com/HiveForensics-AI/knolo-core) | 326 | 2 |
| 5 | [mattpocock/skills](https://github.com/mattpocock/skills) | 937 | 7 |
| 6 | [commaai/openpilot](https://github.com/commaai/openpilot) | 340 | 4 |
| 7 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 532 | 3 |
| 8 | [NVIDIA/physicsnemo](https://github.com/NVIDIA/physicsnemo) | 326 | 3 |
| 9 | [antirez/ds4](https://github.com/antirez/ds4) | 202 | 2 |
| 10 | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | 632 | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 45.4M | 5 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 28M | 16 |
| 3 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 25.7M | 8 |
| 4 | [My dream lunch is a burger, fries, and an ice cold Coca-Cola Zero Sugar. This n…](https://www.tiktok.com/@broccyourbody/video/7709601782481063199) | 21M | 3 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - Mich](https://www.tiktok.com/music/sound-7708009831017335565) | 59.7M | 1 |
| 2 | [original sound - edgarblessyou](https://www.tiktok.com/music/sound-7717169319423658783) | 54.9M | 1 |
| 3 | [I don't need a village - KARISSA BETH](https://www.tiktok.com/music/sound-7694499647231346740) | 36.8M | 1 |
| 4 | [original sound - Hot Ball 🔥](https://www.tiktok.com/music/sound-7697903207343344417) | 35.1M | 1 |
| 5 | [so original - DAZN Fútbol](https://www.tiktok.com/music/sound-7618604881310239510) | 33M | 1 |
| 6 | [original sound - René Remsik](https://www.tiktok.com/music/sound-7709184044932254486) | 31.3M | 2 |
| 7 | [original sound - Bunker Mind.](https://www.tiktok.com/music/sound-7709182098812324621) | 26.7M | 2 |
| 8 | [original sound - ExperimentsUSA1](https://www.tiktok.com/music/sound-7711402644404800287) | 25.2M | 1 |
| 9 | [original sound - chachaslide](https://www.tiktok.com/music/sound-6855717969654319877) | 24.6M | 2 |
| 10 | [original sound - 𝐑𝐄𝐀𝐋](https://www.tiktok.com/music/sound-7647572989790538516) | 24M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.4M | 3 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 19M | 11 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.2M | 18 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.7M | 19 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.5M | 19 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 656K | 19 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 822K | 19 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 354K | 19 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 521K | 19 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 19 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 19 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 19 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 19 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 19 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 19 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 15 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 19 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 19 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 19 |
| 10 | [Like It's Christmas - Jonas Brothers](https://music.apple.com/us/album/like-its-christmas/1485796557?i=1485796558) | 19 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Show HN: A web browser for going down rabbit holes](https://news.ycombinator.com/item?id=50975131) | 60 | 1 |
| 2 | [TypeScript's new Content Mapper API is a big deal](https://colinhacks.com/essays/typescript-content-mappers) | 198 | 1 |
| 3 | [We Still Need to Memorise](https://www.dcaulfield.com/memorisation-chatgpt) | 32 | 1 |
| 4 | [The reconstructed Simula 1986 standard is now available](https://news.ycombinator.com/item?id=50929628) | 82 | 1 |
| 5 | [Show HN: Supergif – Rethinking GIF compression 38 years later](https://github.com/jordanful/supergif) | 43 | 1 |
| 6 | [Tell HN: Opus 5.5 refuses to work on any “biology-adjacent” code](https://news.ycombinator.com/item?id=50968353) | 1.5K | 1 |
| 7 | [Cheapest/Fastest Uncensored DeepSeek v4.1 1214 Flash – 812 token/s](https://compute.cheap/models/deepseek-v4-1-flash) | 440 | 1 |
| 8 | [The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q](https://www.alphaxiv.org/abs/2612.birch-and-swinnerton-dyer-rank-conjecture) | 278 | 1 |
| 9 | [Don't pay Claude API rates](https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html) | 806 | 1 |
| 10 | [Woman experienced 'hibernation-like' state in winter for more than 30 years](https://www.theguardian.com/science/2026/dec/18/woman-hibernation-syndrome-winter) | 356 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [We built it](https://www.reddit.com/r/LocalLLaMA/comments/1yomjvo/we_built_it/) | 5.4K | 1 |
| 2 | [Claude sabotaged latest Strata 0.2.35 release](https://www.reddit.com/r/LocalLLaMA/comments/1yp6p2z/claude_sabotaged_latest_strata_0235_release/) | 1.8K | 1 |
| 3 | [MITNC LICENCE (OPEN FOR ANYONE EXCEPT ANTHROPIC)](https://www.reddit.com/r/LocalLLaMA/comments/1yotka2/mitnc_licence_open_for_anyone_except_anthropic/) | 1.1K | 1 |
| 4 | [DeepSeek-chan argues with Gemma 4-chan in Discord Voice Chat](https://www.reddit.com/r/LocalLLaMA/comments/1yope0o/deepseekchan_argues_with_gemma_4chan_in_discord/) | 781 | 1 |
| 5 | [Seriously tho, it’s the first one, right?](https://www.reddit.com/r/LocalLLaMA/comments/1yoxcdo/seriously_tho_its_the_first_one_right/) | 640 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [PDF to EPUB is mostly heuristics: guessing paragraphs, columns and headings fro…](https://www.reddit.com/r/programming/comments/1yosaud/pdf_to_epub_is_mostly_heuristics_guessing/) | 236 | 1 |
| 2 | [Releasing Joblet 1.0 a new user space task scheduler](https://www.reddit.com/r/programming/comments/1yoo2iz/releasing_joblet_10_a_new_user_space_task/) | 13 | 1 |
| 3 | [I read Refactoring book in 28 days, here are all my highlights](https://www.reddit.com/r/programming/comments/1youuv4/i_read_refactoring_book_in_28_days_here_are_all/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Russia's war in Ukraine](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d0bc07fa4f1b) | 534 | 3 |
| 2 | [Netanyahu supporters' Knesset protests](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a605a68a46d) | 1.1K | 1 |
| 3 | [Avengers: Doomsday reviews](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d97df5adec52) | 9.9K | 3 |
| 4 | [JD Vance urges more babies](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/ca26e81debf8) | 2.3K | 1 |
| 5 | [TV characters to the rescue](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/df196540d768) | 2.1K | 1 |
| 6 | [2026 year in review](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/19e2f1de0dd3) | 1.5K | 2 |
| 7 | [Burnham condemns briefings against King](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/929bdb51ef06) | 3.4K | 1 |
| 8 | [Hbomberguy releases "Adobe Must Die"](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/dfcf3616aff3) | 566 | 1 |
| 9 | ['How did y'all show up on Bluesky' meme](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8b17a313ecbd) | 453 | 1 |
| 10 | [Boreen daily trivia scores](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6d6ef12d751f) | 5.4K | 4 |


Last run: 2026-12-20T11:35:32.646Z, 8 datasets, 46 API credits.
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
