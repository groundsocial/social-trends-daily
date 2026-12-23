# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--23-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-22-2a78d6)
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
_Snapshot from 2026-12-23 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [christmas 2026](https://trends.google.com/trends/explore?q=christmas%202026&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [clint eastwood movies](https://trends.google.com/trends/explore?q=clint%20eastwood%20movies&geo=US&date=now%201-d) | 1M | 1 |
| 3 | [mavericks vs warriors](https://trends.google.com/trends/explore?q=mavericks%20vs%20warriors&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [legend of zelda movie](https://trends.google.com/trends/explore?q=legend%20of%20zelda%20movie&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [bam margera](https://trends.google.com/trends/explore?q=bam%20margera&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [arizona state vs washington](https://trends.google.com/trends/explore?q=arizona%20state%20vs%20washington&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [pistons vs thunder](https://trends.google.com/trends/explore?q=pistons%20vs%20thunder&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [raptors vs wizards](https://trends.google.com/trends/explore?q=raptors%20vs%20wizards&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [shannon brown](https://trends.google.com/trends/explore?q=shannon%20brown&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [ralphe armstrong](https://trends.google.com/trends/explore?q=ralphe%20armstrong&geo=US&date=now%201-d) | 20K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 3K | 2 |
| 2 | [google/GNM](https://github.com/google/GNM) | 1.1K | 5 |
| 3 | [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 494 | 3 |
| 4 | [google/skills](https://github.com/google/skills) | 430 | 2 |
| 5 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 539 | 5 |
| 6 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 744 | 5 |
| 7 | [NVIDIA/garak](https://github.com/NVIDIA/garak) | 508 | 3 |
| 8 | [google-research/harness2](https://github.com/google-research/harness2) | 839 | 2 |
| 9 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 419 | 2 |
| 10 | [openhackai/OpenHack](https://github.com/openhackai/OpenHack) | 821 | 3 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 43.8M | 8 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 29.3M | 18 |
| 3 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 21.2M | 1 |
| 4 | [Don’t let Monday ruin your Monday night @DiGiorno #DigiornoPartner](https://www.tiktok.com/@whathappenedln/video/7711475295164894478) | 20.8M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - Grant Fitz](https://www.tiktok.com/music/sound-0) | 1.3M | 4 |
| 2 | [оригинальный звук - тгк:zot110](https://www.tiktok.com/music/sound-7709552314251561742) | 124.2M | 2 |
| 3 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 105.3M | 5 |
| 4 | [Fine line (Instrumental) - Kapa Boy](https://www.tiktok.com/music/sound-7155038561467648002) | 51.2M | 2 |
| 5 | [I don't need a village - KARISSA BETH](https://www.tiktok.com/music/sound-7694499647231346740) | 37.2M | 3 |
| 6 | [All I Want for Christmas Is You - Mariah Carey](https://www.tiktok.com/music/sound-6696419964074592258) | 26.8M | 1 |
| 7 | [Nasty Slowed Jersey Remix - prodbysaint](https://www.tiktok.com/music/sound-7613851493862542102) | 26.1M | 4 |
| 8 | [الصوت الأصلي - لهف](https://www.tiktok.com/music/sound-7499928193093094161) | 20.2M | 2 |
| 9 | [orijinal ses - nis](https://www.tiktok.com/music/sound-7645416952588569365) | 14.3M | 4 |
| 10 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12M | 4 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.6M | 6 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 20M | 14 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.2M | 21 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.7M | 22 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.6M | 22 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 662K | 22 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 832K | 22 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 366K | 22 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 533K | 22 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 22 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 22 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 22 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 22 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 22 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 22 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 18 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 22 |
| 8 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 22 |
| 9 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 22 |
| 10 | [Last Christmas (Single Version) - Wham!](https://music.apple.com/us/album/last-christmas-single-version/202117886?i=202117984) | 22 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Tell HN: Claude Is Stopping My Everything](https://news.ycombinator.com/item?id=51019938) | 608 | 1 |
| 2 | [Moonshot Kimi 3.2 Flash](https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart) | 239 | 1 |
| 3 | [Ask HN: Will "AI Safety and Guardrails" ultimately lead us to a dystopia?](https://news.ycombinator.com/item?id=51020354) | 187 | 1 |
| 4 | [The PhD System in Mathematics](https://xenaproject.wordpress.com/2026/12/22/the-langlands-lab/) | 68 | 1 |
| 5 | [UTM 5 brings snapshots and disposable VMs to Apple Virtualization](https://github.com/utmapp/UTM/releases/tag/v5.0.8) | 245 | 1 |
| 6 | [Baldur's Gate II](https://www.filfre.net/2026/12/baldurs-gate-ii/) | 143 | 1 |
| 7 | [Microsoft's 1.4B Buildings](https://tech.marksblogg.com/ms-buildings-2026-11.html) | 105 | 1 |
| 8 | [Ask HN: What is your experience with DeepSeek harness?](https://news.ycombinator.com/item?id=51021542) | 36 | 1 |
| 9 | [Using GitHub from IPv6-only hosts](https://bitblueten.de/posts/2026-01-24-github-ipv6/) | 98 | 1 |
| 10 | [Show HN: Cubicles](https://karimmaassen.com/cubicles/) | 9 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Huggingface introduced a local LLM leaderboard and it's extremely promising](https://www.reddit.com/r/LocalLLaMA/comments/1yr9gjd/huggingface_introduced_a_local_llm_leaderboard/) | 2K | 1 |
| 2 | [I got qwen4-35B-A3B Q4 running on 2 phones at 115 tok/s prefill 25 tok/s gen](https://www.reddit.com/r/LocalLLaMA/comments/1yrgo3c/i_got_qwen435ba3b_q4_running_on_2_phones_at_115/) | 1.6K | 1 |
| 3 | [155k parameter tsundere model capable of multi-turn english conversation native…](https://www.reddit.com/r/LocalLLaMA/comments/1yr8ia6/155k_parameter_tsundere_model_capable_of/) | 947 | 1 |
| 4 | [What if we’ve been massively overestimating the difficulty of pre-training?](https://www.reddit.com/r/LocalLLaMA/comments/1yri5xv/what_if_weve_been_massively_overestimating_the/) | 545 | 1 |
| 5 | [China warns of countermeasures if US proceeds with AI export controls passed by…](https://www.reddit.com/r/LocalLLaMA/comments/1yr4juk/china_warns_of_countermeasures_if_us_proceeds/) | 502 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Turkish crypto exchange Paribu, which has its HR team writing code, just got ha…](https://www.reddit.com/r/programming/comments/1yrkqc4/turkish_crypto_exchange_paribu_which_has_its_hr/) | 500 | 1 |
| 2 | [How we optimized our graph search performance by 835x](https://www.reddit.com/r/programming/comments/1yrdh7w/how_we_optimized_our_graph_search_performance_by/) | 57 | 1 |
| 3 | [How to speed up the Rust compiler in December 2026](https://www.reddit.com/r/programming/comments/1yrjxjy/how_to_speed_up_the_rust_compiler_in_december_2026/) | 27 | 1 |
| 4 | [Faster ISO Week Date Algorithms](https://www.reddit.com/r/programming/comments/1yrfj5y/faster_iso_week_date_algorithms/) | 22 | 1 |
| 5 | [How the Fastest Data Platform on the Planet Leverages D](https://www.reddit.com/r/programming/comments/1yrnvbq/how_the_fastest_data_platform_on_the_planet/) | 4 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Clint Eastwood's Play Misty for Me](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b6b9a0226712) | 7.7K | 1 |
| 2 | [Report traces Trump crypto wallets](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/577aeab175b1) | 992 | 1 |
| 3 | [Kushner gives Europe Russia ultimatum](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/00a0b9052a76) | 3.1K | 2 |
| 4 | [Trump announces Red Cross sale](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/58c4c8c65754) | 8K | 1 |
| 5 | [YouTube blocks Verge AI video promotion](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/925f47362996) | 1.7K | 2 |
| 6 | [Non-religious holy pictures](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c6c23af2f258) | 1.2K | 1 |
| 7 | [Kerch Bridge overnight attack](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4b73c7918fd0) | 2.3K | 2 |
| 8 | [Tornado warnings in Oklahoma](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c6ea6a228b0a) | 717 | 1 |
| 9 | [Russo brothers on Avengers: Doomsday](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c1737bbacc1a) | 111 | 1 |
| 10 | [Best films of 2026 lists](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5333a6d72ec4) | 3.1K | 2 |


Last run: 2026-12-23T13:02:49.953Z, 8 datasets, 46 API credits.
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
