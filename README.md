# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2027--01--02-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-32-2a78d6)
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
_Snapshot from 2027-01-02 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [georgia football](https://trends.google.com/trends/explore?q=georgia%20football&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [moab](https://trends.google.com/trends/explore?q=moab&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [marcus freeman](https://trends.google.com/trends/explore?q=marcus%20freeman&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [76ers vs bucks](https://trends.google.com/trends/explore?q=76ers%20vs%20bucks&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [spurs vs wizards](https://trends.google.com/trends/explore?q=spurs%20vs%20wizards&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [rose bowl postponement](https://trends.google.com/trends/explore?q=rose%20bowl%20postponement&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [college football today](https://trends.google.com/trends/explore?q=college%20football%20today&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [costco](https://trends.google.com/trends/explore?q=costco&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [celtics vs jazz](https://trends.google.com/trends/explore?q=celtics%20vs%20jazz&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [jetblue plane crash fort lauderdale](https://trends.google.com/trends/explore?q=jetblue%20plane%20crash%20fort%20lauderdale&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) | 2K | 4 |
| 2 | [soxoj/maigret](https://github.com/soxoj/maigret) | 832 | 3 |
| 3 | [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | 783 | 2 |
| 4 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 1.1K | 7 |
| 5 | [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | 403 | 3 |
| 6 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.5K | 12 |
| 7 | [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | 1K | 3 |
| 8 | [LadybirdBrowser/ladybird](https://github.com/LadybirdBrowser/ladybird) | 399 | 2 |
| 9 | [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | 385 | 4 |
| 10 | [anefzaoui/misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) | 383 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#ad @Progressive Little me had a vision 🏠💗 Grown me has the keys. Now that th…](https://www.tiktok.com/@olandria_carthen/video/7722546835402788109) | 32.7M | 1 |
| 2 | [Samir's must-haves on set: seaweed snacks, protein bars and an energy drink. We…](https://www.tiktok.com/@colinandsamir/video/7714851495564414222) | 30.9M | 3 |
| 3 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 30.1M | 11 |
| 4 | [#TheraBreathPartner Nine years together and we’re still finding ways to get clo…](https://www.tiktok.com/@taylorjphillips/video/7714017222276042015) | 28.8M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - BO Reacts](https://www.tiktok.com/music/sound-7706162306394721044) | 41.8M | 1 |
| 2 | [Living in the Dark (Evil Larry Version) - Myuu](https://www.tiktok.com/music/sound-7655417722492176385) | 17.8M | 7 |
| 3 | [Wear & Tear - Cruz Beckham](https://www.tiktok.com/music/sound-7655434187437443089) | 13.7M | 1 |
| 4 | [original sound - The Uncensored Clips](https://www.tiktok.com/music/sound-7715475140791896845) | 9.1M | 1 |
| 5 | [original sound - Robert  Wakeland](https://www.tiktok.com/music/sound-7698926398454369037) | 8.1M | 1 |
| 6 | [original sound - Florence Pugh](https://www.tiktok.com/music/sound-7723617560805083943) | 6.3M | 3 |
| 7 | [Originalton - cultural.popculture](https://www.tiktok.com/music/sound-7725207674492635937) | 5.5M | 1 |
| 8 | [original sound - InfinEli](https://www.tiktok.com/music/sound-7710654278365039373) | 4M | 3 |
| 9 | [original sound - emily](https://www.tiktok.com/music/sound-7708847986361862934) | 3.6M | 1 |
| 10 | [Gobble Gobble Ashlee Ruth x House of Evo Remix - CasaDi](https://www.tiktok.com/music/sound-7442108384289688362) | 3.4M | 2 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 4.5M | 16 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 25M | 24 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.5M | 31 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.9M | 32 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 3.1M | 32 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 683K | 32 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 860K | 32 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 410K | 32 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 567K | 32 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 32 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 30 |
| 2 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 30 |
| 3 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 30 |
| 4 | [In A Minute - Lil Baby](https://music.apple.com/us/album/in-a-minute/1648587138?i=1648587330) | 30 |
| 5 | [Freestyle - Lil Baby](https://music.apple.com/us/album/freestyle/1440928174?i=1440929293) | 30 |
| 6 | [Best I Ever Had - Drake](https://music.apple.com/us/album/best-i-ever-had/1452017773?i=1452017954) | 29 |
| 7 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 28 |
| 8 | [WAIT FOR U (feat. Drake & Tems) - Future](https://music.apple.com/us/album/wait-for-u-feat-drake-tems/1621119097?i=1621119447) | 30 |
| 9 | [LIKE ME (feat. 42 Dugg & Lil Baby) - Future](https://music.apple.com/us/album/like-me-feat-42-dugg-lil-baby/1621803882?i=1621803969) | 29 |
| 10 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 23 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Stewart Brand has died](https://www.nytimes.com/2027/01/01/us/stewart-brand-dead.html) | 621 | 1 |
| 2 | [Ajax is a fine-tuned Qwen 3.5 9B from pewdiepie](https://data.pewdiepie.com/) | 67 | 1 |
| 3 | [Blood language: More sweat and tears than proper benchmarking](https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1) | 398 | 1 |
| 4 | [Maple Mono 8: open-source rounded monospace font with variable weight](https://font.subf.dev/?v=8) | 127 | 1 |
| 5 | [Teaching Novice Computing and Programming in the Agentic AI Era](https://cacm.acm.org/opinion/teaching-novice-computing-and-programming-in-the-agentic-ai-era/) | 21 | 1 |
| 6 | [Ask HN: What tools are you using to avoid AI lock in?](https://news.ycombinator.com/item?id=51147014) | 609 | 1 |
| 7 | [StarCraft Ghost Full Game Restored (Mostly)](https://ghost.hack.build) | 216 | 1 |
| 8 | [3D printing: How we print our own server parts](https://www.hetzner.com/blog/3-d-printing-how-we-print-our-own-server-parts/) | 178 | 1 |
| 9 | [2026 in LLMs: The year of tools in a loop](https://simonwillison.net/2027/Jan/1/2026-in-llms/) | 314 | 1 |
| 10 | [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) | 828 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [SkyDive from Alibaba](https://www.reddit.com/r/LocalLLaMA/comments/1yz50xo/skydive_from_alibaba/) | 916 | 1 |
| 2 | [Web searches without getting banned?](https://www.reddit.com/r/LocalLLaMA/comments/1yz8toi/web_searches_without_getting_banned/) | 614 | 1 |
| 3 | [How to tell if your agent sandbox is actually a sandbox](https://www.reddit.com/r/LocalLLaMA/comments/1yyzko9/how_to_tell_if_your_agent_sandbox_is_actually_a/) | 358 | 1 |
| 4 | [arcee-ai/Neo-Lite-Base · Hugging Face](https://www.reddit.com/r/LocalLLaMA/comments/1yyzl9u/arceeaineolitebase_hugging_face/) | 231 | 1 |
| 5 | [Rumor : Nemotron 4 announcement Jan 5](https://www.reddit.com/r/LocalLLaMA/comments/1yzhu1u/rumor_nemotron_4_announcement_jan_5/) | 202 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Futhark 1.0 released](https://www.reddit.com/r/programming/comments/1yyz5lp/futhark_10_released/) | 110 | 1 |
| 2 | [The Topos of Trees — An introduction to topos theory for computer scientists an…](https://www.reddit.com/r/programming/comments/1yyz8vu/the_topos_of_trees_an_introduction_to_topos/) | 24 | 1 |
| 3 | [DuckDB, PostgreSQL and one keynote demo](https://www.reddit.com/r/programming/comments/1yzgndz/duckdb_postgresql_and_one_keynote_demo/) | 15 | 1 |
| 4 | [Palladium part 2:  it was all an illusion](https://www.reddit.com/r/programming/comments/1yz2zp4/palladium_part_2_it_was_all_an_illusion/) | 15 | 1 |
| 5 | [Dependent types on the JVM with Idris](https://www.reddit.com/r/programming/comments/1yz0pyo/dependent_types_on_the_jvm_with_idris/) | 13 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Congress presses DOJ on Epstein files](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d6c69ff21357) | 2.2K | 3 |
| 2 | [Attack on Baghdad US embassy](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6cb8f6596ba6) | 153 | 1 |
| 3 | [Miller claims Iran assassination plot](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c0c956a00f7c) | 1.5K | 1 |
| 4 | [Schumer vows to rein in Trump's Iran war](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/559811d32cc7) | 1.4K | 1 |
| 5 | [2026 year in reading](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2dc3f802c9fa) | 6.8K | 2 |
| 6 | [2027 game face meme](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/697c97546e82) | 44.7K | 1 |
| 7 | [Ipswich appoints Rafa Benitez](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/040c50514158) | 208 | 1 |
| 8 | [Derek Guy's Gucci quality thread](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/73c242acf73a) | 173 | 1 |
| 9 | [Musk's plan for automated factories](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b85243226849) | 783 | 1 |
| 10 | [Viral AI-generated gameplay video](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5117c676cc41) | 704 | 1 |


Last run: 2027-01-02T12:58:13.205Z, 8 datasets, 46 API credits.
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
