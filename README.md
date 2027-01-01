# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2027--01--01-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-31-2a78d6)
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
_Snapshot from 2027-01-01 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [new years countdown](https://trends.google.com/trends/explore?q=new%20years%20countdown&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [baltimore ravens vs bengals](https://trends.google.com/trends/explore?q=baltimore%20ravens%20vs%20bengals&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [baylor vs missouri](https://trends.google.com/trends/explore?q=baylor%20vs%20missouri&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [new year's day](https://trends.google.com/trends/explore?q=new%20year's%20day&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [kevin sobieski](https://trends.google.com/trends/explore?q=kevin%20sobieski&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [usc vs ole miss](https://trends.google.com/trends/explore?q=usc%20vs%20ole%20miss&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [rita ora](https://trends.google.com/trends/explore?q=rita%20ora&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [spurs vs hornets](https://trends.google.com/trends/explore?q=spurs%20vs%20hornets&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [knicks vs suns](https://trends.google.com/trends/explore?q=knicks%20vs%20suns&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [lakers vs pelicans](https://trends.google.com/trends/explore?q=lakers%20vs%20pelicans&geo=US&date=now%201-d) | 100K | 2 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) | 1.6K | 3 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.1K | 11 |
| 3 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 912 | 6 |
| 4 | [t8y2/motty](https://github.com/t8y2/motty) | 160 | 1 |
| 5 | [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | 37 | 3 |
| 6 | [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) | 365 | 2 |
| 7 | [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | 450 | 4 |
| 8 | [soxoj/maigret](https://github.com/soxoj/maigret) | 683 | 2 |
| 9 | [google/osv-scanner](https://github.com/google/osv-scanner) | 160 | 1 |
| 10 | [LadybirdBrowser/ladybird](https://github.com/LadybirdBrowser/ladybird) | 168 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 32.7M | 10 |
| 2 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 26.3M | 9 |
| 3 | [TODOS TENEMOS UN AMIGO ASÍ 😂 comparte en tu mesa con ZENU @Zenuoficial  #zenu …](https://www.tiktok.com/@elgonchi__/video/7708896769710624031) | 25.2M | 3 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 24.1M | 26 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Nasty Slowed Jersey Remix - prodbysaint](https://www.tiktok.com/music/sound-7613851493862542102) | 27.9M | 5 |
| 2 | [Living in the Dark (Evil Larry Version) - Myuu](https://www.tiktok.com/music/sound-7655417722492176385) | 17.7M | 6 |
| 3 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.5M | 12 |
| 4 | [original sound - BT Edits](https://www.tiktok.com/music/sound-7693897991328992032) | 9.5M | 2 |
| 5 | [original sound - 𝐕𝐢𝐛𝐞𝐗𝐦𝐮𝐬𝐢𝐜 🎧](https://www.tiktok.com/music/sound-7700360528745433908) | 9.4M | 1 |
| 6 | [original sound - onytinted](https://www.tiktok.com/music/sound-7725435176532347650) | 9.3M | 1 |
| 7 | [original sound - Florence Pugh](https://www.tiktok.com/music/sound-7723617560805083943) | 6M | 2 |
| 8 | [original sound - Robin](https://www.tiktok.com/music/sound-7711922760334838542) | 5M | 1 |
| 9 | [original sound - Miranda L-K](https://www.tiktok.com/music/sound-7722465314453211943) | 4.9M | 1 |
| 10 | [original sound - steveglover69](https://www.tiktok.com/music/sound-7689738532898638606) | 4.4M | 9 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 4.4M | 15 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 25M | 23 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.4M | 30 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 31 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 3M | 31 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 681K | 31 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 857K | 31 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 406K | 31 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 564K | 31 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 31 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 29 |
| 2 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 29 |
| 3 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 29 |
| 4 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 22 |
| 5 | [Freestyle - Lil Baby](https://music.apple.com/us/album/freestyle/1440928174?i=1440929293) | 29 |
| 6 | [In A Minute - Lil Baby](https://music.apple.com/us/album/in-a-minute/1648587138?i=1648587330) | 29 |
| 7 | [Best I Ever Had - Drake](https://music.apple.com/us/album/best-i-ever-had/1452017773?i=1452017954) | 28 |
| 8 | [LIKE ME (feat. 42 Dugg & Lil Baby) - Future](https://music.apple.com/us/album/like-me-feat-42-dugg-lil-baby/1621803882?i=1621803969) | 28 |
| 9 | [WAIT FOR U (feat. Drake & Tems) - Future](https://music.apple.com/us/album/wait-for-u-feat-drake-tems/1621119097?i=1621119447) | 29 |
| 10 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 27 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [localhost has automatic subdomains](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/) | 135 | 1 |
| 2 | [Codex Desktop sends raw Git diffs to analytics with analytics disabled](https://github.com/openai/codex/issues/71902) | 696 | 1 |
| 3 | [The Last Shelf – A Project to Decentralize Anna's Archive](https://thelastshelf.org/) | 767 | 1 |
| 4 | [Tell HN: You can't ever change your Anthropic email](https://news.ycombinator.com/item?id=51145835) | 132 | 1 |
| 5 | [A toy phone sold on Amazon had a hidden program in it to check in and send texts](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home) | 174 | 1 |
| 6 | [Dow dumped record amount of likely cancer-causing toxin into Mississippi River](https://floodlightnews.org/dow-dioxane-mississippi-river-louisiana/) | 325 | 1 |
| 7 | [How not to release historic source code (2024)](https://www.os2museum.com/wp/how-not-to-release-historic-source-code/) | 39 | 1 |
| 8 | [River-1-Base: 2.66T-parameter open-weight model](https://river.ai/river-1-base) | 942 | 1 |
| 9 | [Tell HN: Opus 5.5 is aggressively checking licenses](https://news.ycombinator.com/item?id=51139671) | 762 | 1 |
| 10 | [Lisp Interpreter in SQL (2025)](https://explainextended.com/2025/12/31/happy-new-year-17/) | 26 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Starting 2027 with 4x 512gb ram M5 Ultra Studio Cluster](https://www.reddit.com/r/LocalLLaMA/comments/1yyks8x/starting_2027_with_4x_512gb_ram_m5_ultra_studio/) | 2.5K | 1 |
| 2 | [Controversial: People that claim local models are on par with frontier models r…](https://www.reddit.com/r/LocalLLaMA/comments/1yy9l6r/controversial_people_that_claim_local_models_are/) | 1.2K | 1 |
| 3 | [River AI released a 2.66T open-weight foundation model](https://www.reddit.com/r/LocalLLaMA/comments/1yybnrj/river_ai_released_a_266t_openweight_foundation/) | 1.1K | 1 |
| 4 | [PewDiePie releases Ajax-9B on Hugging Face](https://www.reddit.com/r/LocalLLaMA/comments/1yyjxmt/pewdiepie_releases_ajax9b_on_hugging_face/) | 940 | 1 |
| 5 | [Hugging Face, GitHub, BFL, and Mozilla wrote a letter explaining why this new L…](https://www.reddit.com/r/LocalLLaMA/comments/1yyctor/hugging_face_github_bfl_and_mozilla_wrote_a/) | 460 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Cookies refreshed: RFC 10025](https://www.reddit.com/r/programming/comments/1yyjtbg/cookies_refreshed_rfc_10025/) | 161 | 1 |
| 2 | [Blog on how x86 works](https://www.reddit.com/r/programming/comments/1yy87ak/blog_on_how_x86_works/) | 44 | 1 |
| 3 | [Anchorsort: Simple Stable In-Place O(n log n) Sorting](https://www.reddit.com/r/programming/comments/1yybsx3/anchorsort_simple_stable_inplace_on_log_n_sorting/) | 18 | 1 |
| 4 | [Rattle: Dependent Types in Rust Clothing](https://www.reddit.com/r/programming/comments/1yyuqzj/rattle_dependent_types_in_rust_clothing/) | 0 | 1 |
| 5 | [Transceivers behind a load balancer](https://www.reddit.com/r/programming/comments/1yyk3xf/transceivers_behind_a_load_balancer/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Works from 1931 enter public domain](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e36112df7856) | 525 | 1 |
| 2 | [Israeli military campaign in Gaza](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7936adafb8bb) | 283 | 1 |
| 3 | [HBO's Harry Potter series premieres](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a391f4eaeae8) | 463 | 1 |
| 4 | [2026 year in reading](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2dc3f802c9fa) | 2.4K | 1 |
| 5 | [New year promosky introductions](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9678d5ad02d8) | 1.3K | 1 |
| 6 | [The 120th Congress prepares to start](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6d75722decff) | 669 | 1 |
| 7 | [Tesla humanoid robots video](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/1b3f1203af0c) | 1.7K | 1 |
| 8 | [Roberts year-end report urges respect](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/3820934b697c) | 2K | 1 |
| 9 | [UK generational tobacco ban takes effect](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/39046b9b3bb9) | 178 | 1 |
| 10 | [Yellow ice warnings across UK](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e0072428829a) | 1.2K | 1 |


Last run: 2027-01-01T14:27:34.546Z, 8 datasets, 46 API credits.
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
