# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--15-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-14-2a78d6)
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
_Snapshot from 2026-12-15 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [buffalo bills vs green bay packers](https://trends.google.com/trends/explore?q=buffalo%20bills%20vs%20green%20bay%20packers&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [weather florida tornado warning](https://trends.google.com/trends/explore?q=weather%20florida%20tornado%20warning&geo=US&date=now%201-d) | 1M | 1 |
| 3 | [is instagram down](https://trends.google.com/trends/explore?q=is%20instagram%20down&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [guadalajara - cruz azul](https://trends.google.com/trends/explore?q=guadalajara%20-%20cruz%20azul&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [chivas vs cruz azul](https://trends.google.com/trends/explore?q=chivas%20vs%20cruz%20azul&geo=US&date=now%201-d) | 200K | 2 |
| 6 | [clima](https://trends.google.com/trends/explore?q=clima&geo=US&date=now%201-d) | 100K | 2 |
| 7 | [cruz azul](https://trends.google.com/trends/explore?q=cruz%20azul&geo=US&date=now%201-d) | 100K | 2 |
| 8 | [the hunt for gollum](https://trends.google.com/trends/explore?q=the%20hunt%20for%20gollum&geo=US&date=now%201-d) | 50K | 1 |
| 9 | [nissan skyline](https://trends.google.com/trends/explore?q=nissan%20skyline&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [hull vs spurs](https://trends.google.com/trends/explore?q=hull%20vs%20spurs&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 1.5K | 1 |
| 2 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 1.5K | 6 |
| 3 | [abhinavxd/libredesk](https://github.com/abhinavxd/libredesk) | 768 | 2 |
| 4 | [horizon-rust/horizon](https://github.com/horizon-rust/horizon) | 85 | 1 |
| 5 | [openai/skills](https://github.com/openai/skills) | 95 | 1 |
| 6 | [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) | 496 | 2 |
| 7 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 3.4K | 3 |
| 8 | [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | 547 | 2 |
| 9 | [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | 673 | 2 |
| 10 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 671 | 4 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Sister Stocking Stuffers from @Sephora! Get 20% off 12/4-12/13 + free same …](https://www.tiktok.com/@kamiecrawford/video/7715516662589443359) | 48.7M | 1 |
| 2 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 37.2M | 3 |
| 3 | [#TargetPartner Hot cocoa + Christmas movies are hands down one of our six kids'…](https://www.tiktok.com/@thebateskitchen/video/7714793243086523661) | 29.7M | 1 |
| 4 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 28.3M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Cooking Mama - LHONTHAY SQUAD](https://www.tiktok.com/music/sound-7409242131595118609) | 25.1M | 5 |
| 2 | [som original - ⚡️](https://www.tiktok.com/music/sound-7698883118372326164) | 200M | 1 |
| 3 | [Fine line (Instrumental) - Kapa Boy](https://www.tiktok.com/music/sound-7155038561467648002) | 47.1M | 1 |
| 4 | [original sound - Ryan VanSkiver](https://www.tiktok.com/music/sound-7691039693776947981) | 24.4M | 1 |
| 5 | [Nasty Slowed Jersey Remix - prodbysaint](https://www.tiktok.com/music/sound-7613851493862542102) | 24.4M | 3 |
| 6 | [suara asli - Nichol🦕](https://www.tiktok.com/music/sound-7673372004921789192) | 22M | 1 |
| 7 | [original sound - courtandnate](https://www.tiktok.com/music/sound-7718212720562211597) | 16.9M | 1 |
| 8 | [A New Kind Of Love (Demo) (feat. Imogen Heap & Guy Sigsworth) - Frou Frou](https://www.tiktok.com/music/sound-7094757924949460993) | 14.1M | 1 |
| 9 | [original sound - bethrogg](https://www.tiktok.com/music/sound-7474385575303236383) | 11.6M | 2 |
| 10 | [original sound - user71887797jjjjjwaw](https://www.tiktok.com/music/sound-7692760366949894925) | 10.6M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 16M | 6 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.1M | 13 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.5M | 14 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.3M | 14 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 646K | 14 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 803K | 14 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 332K | 14 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 498K | 14 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 14 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.6M | 14 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 14 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 14 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 14 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 14 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 14 |
| 6 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 14 |
| 7 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 10 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 14 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 14 |
| 10 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 7 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Skydive](https://openai.com/index/meet-skydive/) | 950 | 1 |
| 2 | [DeepSeek-v4.1-Flash-1214](https://api-docs.deepseek.com/zh-cn/updates/) | 1.8K | 1 |
| 3 | [Technical Review at Oxide](https://rfd.shared.oxide.computer/rfd/0801) | 135 | 1 |
| 4 | [Unauthorized access to the information system of France's Ministry of Finance](https://presse.economie.gouv.fr/acces-illegitime-au-systeme-dinformation-de-la-direction-generale-du-tresor/) | 95 | 1 |
| 5 | [MacBooks can feel what you type: read keystrokes from the built-in motion sensor](https://github.com/ds-kimi/keytremor) | 145 | 1 |
| 6 | [Why the Vulnerability Flood Is 40 Years of Willful Technical Debt](https://ieeexplore.ieee.org/document/11839121) | 38 | 1 |
| 7 | [No home](https://ethanmarcotte.com/wrote/no-home/) | 286 | 1 |
| 8 | [Gemini Agent](https://gemini.google/overview/agent/) | 377 | 1 |
| 9 | [I cut GTA Online loading times by 70% (2021)](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/) | 239 | 1 |
| 10 | [US cybersecurity firm Kryptos Logic provided code which powered Predator spyware](https://www.lighthousereports.com/investigation/hidden-exploits/) | 201 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [DeepSeek-V4.1-Flash-1214 have been released.](https://www.reddit.com/r/LocalLLaMA/comments/1ykl0uz/deepseekv41flash1214_have_been_released/) | 2.1K | 1 |
| 2 | [DeepSeek V4.1 Flash 1214 Uncensored](https://www.reddit.com/r/LocalLLaMA/comments/1ykn43c/deepseek_v41_flash_1214_uncensored/) | 756 | 1 |
| 3 | [Deepseek Boeing Bench](https://www.reddit.com/r/LocalLLaMA/comments/1ykqs6h/deepseek_boeing_bench/) | 722 | 1 |
| 4 | [guys - please check your ssd wear](https://www.reddit.com/r/LocalLLaMA/comments/1ykvws2/guys_please_check_your_ssd_wear/) | 569 | 1 |
| 5 | [Qwen4-35B-A3B running on a 2020 OnePlus Nord at 12 tok/s, CPU only](https://www.reddit.com/r/LocalLLaMA/comments/1ykgrob/qwen435ba3b_running_on_a_2020_oneplus_nord_at_12/) | 542 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Optimizing pattern scanner with SIMD and some compiler shenanigans 147ms -> 6ms](https://www.reddit.com/r/programming/comments/1ykbheb/optimizing_pattern_scanner_with_simd_and_some/) | 143 | 1 |
| 2 | [Free Pascal v3.2.4 is released](https://www.reddit.com/r/programming/comments/1ykozru/free_pascal_v324_is_released/) | 122 | 1 |
| 3 | [OnlySpans: The advanced C# I used to make TinyFFR fast](https://www.reddit.com/r/programming/comments/1ykwwoq/onlyspans_the_advanced_c_i_used_to_make_tinyffr/) | 10 | 1 |
| 4 | [Should You Formally Verify Your Code? Tests vs. Lean Proofs](https://www.reddit.com/r/programming/comments/1ykwmhd/should_you_formally_verify_your_code_tests_vs/) | 6 | 1 |
| 5 | [Two Undocumented DiskANN Tricks That Fixed My Vector Search Accuracy](https://www.reddit.com/r/programming/comments/1ykozoe/two_undocumented_diskann_tricks_that_fixed_my/) | 4 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Severe storms sweep the Southeast](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2cddcfd75a0f) | 143 | 1 |
| 2 | [Trump appears to fall asleep at events](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/1101dfcd105e) | 815 | 1 |
| 3 | [Trump sells branded water at G20](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a00e1f103bf6) | 712 | 1 |
| 4 | [Vance's kitchen staff Miller joke](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8b1c08784926) | 736 | 1 |
| 5 | [Golden Trump statue greets G20 leaders](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c80eb5ff7a65) | 184 | 1 |
| 6 | [NYT story on online instructor](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d8d5237e4503) | 558 | 1 |
| 7 | [Terminator 7 to retcon sequels](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6c54d878ac8c) | 201 | 1 |
| 8 | [Alex Kurtzman leaves Star Trek](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b467465f72d8) | 159 | 1 |
| 9 | [MultiPail bucket account goes viral](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4a75b9bb-f737-4a36-bcea-3ce3aa77f6b1) | 3.7K | 1 |
| 10 | [ChatGPT ad about child's allergy](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/ddcd45154941) | 521 | 1 |


Last run: 2026-12-15T00:23:46.762Z, 8 datasets, 46 API credits.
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
