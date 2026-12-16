# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--16-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-15-2a78d6)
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
_Snapshot from 2026-12-16 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [doomsday](https://trends.google.com/trends/explore?q=doomsday&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [bucky irving](https://trends.google.com/trends/explore?q=bucky%20irving&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [real zaragoza - barcelona](https://trends.google.com/trends/explore?q=real%20zaragoza%20-%20barcelona&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [real zaragoza vs barcelona](https://trends.google.com/trends/explore?q=real%20zaragoza%20vs%20barcelona&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [weather](https://trends.google.com/trends/explore?q=weather&geo=US&date=now%201-d) | 200K | 3 |
| 6 | [spurs vs cavaliers](https://trends.google.com/trends/explore?q=spurs%20vs%20cavaliers&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [bread recall aluminum contamination](https://trends.google.com/trends/explore?q=bread%20recall%20aluminum%20contamination&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [man city vs bradford city](https://trends.google.com/trends/explore?q=man%20city%20vs%20bradford%20city&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [alex pretti](https://trends.google.com/trends/explore?q=alex%20pretti&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [who won the voice](https://trends.google.com/trends/explore?q=who%20won%20the%20voice&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 1.7K | 5 |
| 2 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 3.2K | 2 |
| 3 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 672 | 5 |
| 4 | [horizon-rust/horizon](https://github.com/horizon-rust/horizon) | 1.2K | 2 |
| 5 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 2.7K | 4 |
| 6 | [obra/superpowers](https://github.com/obra/superpowers) | 588 | 4 |
| 7 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 968 | 7 |
| 8 | [shiyu-coder/Kronos](https://github.com/shiyu-coder/Kronos) | 76 | 2 |
| 9 | [mattpocock/skills](https://github.com/mattpocock/skills) | 953 | 3 |
| 10 | [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 621 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 40.1M | 4 |
| 2 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 31.8M | 2 |
| 3 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 27.5M | 13 |
| 4 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 25.2M | 5 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [som original - ⚡️](https://www.tiktok.com/music/sound-7698883118372326164) | 200.6M | 2 |
| 2 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 97.7M | 3 |
| 3 | [original sound - Natalie Reynolds](https://www.tiktok.com/music/sound-7718089570809547534) | 35M | 1 |
| 4 | [original sound - ARI 🎱🐆🍒](https://www.tiktok.com/music/sound-7306346745955453727) | 25.2M | 4 |
| 5 | [original sound - malo](https://www.tiktok.com/music/sound-7704147783497812768) | 25.1M | 2 |
| 6 | [original sound - lyricloo](https://www.tiktok.com/music/sound-7480517843638651670) | 24.1M | 1 |
| 7 | [Nigth - igor g](https://www.tiktok.com/music/sound-7392258120754513936) | 22.8M | 1 |
| 8 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 17.9M | 1 |
| 9 | [original sound - mnds](https://www.tiktok.com/music/sound-7711335038180477726) | 16.5M | 4 |
| 10 | [sonido original - lucas.790](https://www.tiktok.com/music/sound-7691294861143673622) | 15.3M | 2 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 17M | 7 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.1M | 14 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.6M | 15 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.4M | 15 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 648K | 15 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 807K | 15 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 336K | 15 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 503K | 15 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 15 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.6M | 15 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 15 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 15 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 15 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 15 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 15 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 11 |
| 7 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 8 |
| 8 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 15 |
| 9 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 15 |
| 10 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 15 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [An Open Letter and Public Petition to the United States Congress](https://openintelligence.foundation/protect-open-models/) | 217 | 1 |
| 2 | [Rtings discovers TV firmware mentioning their name, used to cheat during testin…](https://www.youtube.com/watch?v=1Lka-hNXP74) | 126 | 1 |
| 3 | [Researcher releases iOS zero-day after no response from Apple](https://github.com/lostfnm/hotd0g) | 1.8K | 1 |
| 4 | [Privacy and Security Notice: Health100 Personal Health Records Privacy Policy](https://www.health100.com/phr_privacy_policy) | 334 | 1 |
| 5 | [OpenPilot 1.0](https://blog.comma.ai/openpilot1.0/) | 591 | 1 |
| 6 | [Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) | 181 | 1 |
| 7 | [Hospital closures cut patient mortality by shifting patients to better hospitals](https://www.aeaweb.org/articles?id=10.1257/aer.20231366) | 35 | 1 |
| 8 | [Can AI Models Think Creatively? Scientists Fed Them Fake Universes to Find Out](https://www.simonsfoundation.org/news/can-ai-models-think-creatively-scientists-fed-them-fake-universes-to-find-out/) | 16 | 1 |
| 9 | [Go Contributions in the LLM Era](https://go.dev/blog/llm-era) | 327 | 1 |
| 10 | [Principles of Loop Engineering](https://jonathannen.com/principles-of-loop-engineering/) | 529 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Guys, for the Love of God, Stop Advertising Running Deepseek-v4.1-Flash with 12…](https://www.reddit.com/r/LocalLLaMA/comments/1ylirh7/guys_for_the_love_of_god_stop_advertising_running/) | 1.3K | 1 |
| 2 | [Uncensored DeepSeek V4.1 Flash 1214 on 12GB VRAM](https://www.reddit.com/r/LocalLLaMA/comments/1yl7m4d/uncensored_deepseek_v41_flash_1214_on_12gb_vram/) | 501 | 1 |
| 3 | [Engram tables can transfer across models, and doing so can cut local LLM traini…](https://www.reddit.com/r/LocalLLaMA/comments/1ylj5qa/engram_tables_can_transfer_across_models_and/) | 386 | 1 |
| 4 | [DeepSeek V4.1 Flash 1214 ranks higher than Grok 4.7 and Amazon Ergo on Artifici…](https://www.reddit.com/r/LocalLLaMA/comments/1ylo3cm/deepseek_v41_flash_1214_ranks_higher_than_grok_47/) | 380 | 1 |
| 5 | [Strata is a nightmare, do not use it!](https://www.reddit.com/r/LocalLLaMA/comments/1yl4k5l/strata_is_a_nightmare_do_not_use_it/) | 368 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [How a 13-byte addition to our logs increased the size of our gzipped log archiv…](https://www.reddit.com/r/programming/comments/1ylujlu/how_a_13byte_addition_to_our_logs_increased_the/) | 39 | 1 |
| 2 | [Disjoint-additive functions](https://www.reddit.com/r/programming/comments/1ylqplq/disjointadditive_functions/) | 25 | 1 |
| 3 | [Early days of debugging and testing: from the 1940s to the present](https://www.reddit.com/r/programming/comments/1ylu6pj/early_days_of_debugging_and_testing_from_the/) | 6 | 1 |
| 4 | [An Abbreviated History of Value Types and Operator Overloading in JavaScript](https://www.reddit.com/r/programming/comments/1yltr1t/an_abbreviated_history_of_value_types_and/) | 2 | 1 |
| 5 | [A slightly crazy way to report errors from a desktop app while keeping privacy …](https://www.reddit.com/r/programming/comments/1yl7bh5/a_slightly_crazy_way_to_report_errors_from_a/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Scott gives Feeding America <!-- snapshot:start -->B](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2b28ecc42d7d) | 426 | 1 |
| 2 | [Trump calls Kaitlan Collins corrupt](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0a8fd9c5acb2) | 544 | 1 |
| 3 | [Arrest warrant for Border Patrol agent](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a7fcc7269bd7) | 2.4K | 1 |
| 4 | [Putin sets terms for Ukraine peace](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0d2190e27300) | 173 | 1 |
| 5 | [Jensen Huang discloses more affairs](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6432f154b888) | 552 | 1 |
| 6 | [Rubio and Vance party with Lavrov](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e7bad2760108) | 665 | 1 |
| 7 | [Doomsday post-credits scene exclusivity](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2c119c84e51e) | 100 | 1 |
| 8 | [Bluesky launches post editing beta](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/751b390d9951) | 1.7K | 1 |
| 9 | [Avengers: Doomsday world premiere](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7707f6e335ab) | 5.4K | 1 |
| 10 | [Dow falls below 50,000](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/dbb7c0a7ce79) | 2K | 2 |


Last run: 2026-12-16T01:52:08.387Z, 8 datasets, 46 API credits.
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
