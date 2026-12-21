# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--21-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-20-2a78d6)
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
_Snapshot from 2026-12-21 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [broncos vs raiders](https://trends.google.com/trends/explore?q=broncos%20vs%20raiders&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [detroit lions vs minnesota vikings](https://trends.google.com/trends/explore?q=detroit%20lions%20vs%20minnesota%20vikings&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [dallas cowboys vs los angeles rams](https://trends.google.com/trends/explore?q=dallas%20cowboys%20vs%20los%20angeles%20rams&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [frankie valli](https://trends.google.com/trends/explore?q=frankie%20valli&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [dolphins vs packers](https://trends.google.com/trends/explore?q=dolphins%20vs%20packers&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [jets vs cardinals](https://trends.google.com/trends/explore?q=jets%20vs%20cardinals&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [falcons vs commanders](https://trends.google.com/trends/explore?q=falcons%20vs%20commanders&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [saints vs buccaneers](https://trends.google.com/trends/explore?q=saints%20vs%20buccaneers&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [baltimore ravens vs pittsburgh steelers](https://trends.google.com/trends/explore?q=baltimore%20ravens%20vs%20pittsburgh%20steelers&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [giants vs browns](https://trends.google.com/trends/explore?q=giants%20vs%20browns&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 752 | 3 |
| 2 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 1.9K | 4 |
| 3 | [google/GNM](https://github.com/google/GNM) | 1.8K | 3 |
| 4 | [openhackai/OpenHack](https://github.com/openhackai/OpenHack) | 1.2K | 1 |
| 5 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 1.7K | 2 |
| 6 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 791 | 4 |
| 7 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 302 | 3 |
| 8 | [NVIDIA/garak](https://github.com/NVIDIA/garak) | 647 | 1 |
| 9 | [scenario-labs/skills](https://github.com/scenario-labs/skills) | 102 | 1 |
| 10 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 630 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 45.4M | 6 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 28M | 17 |
| 3 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 25.7M | 9 |
| 4 | [My dream lunch is a burger, fries, and an ice cold Coca-Cola Zero Sugar. This n…](https://www.tiktok.com/@broccyourbody/video/7709601782481063199) | 21M | 4 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [som original - ⚡️](https://www.tiktok.com/music/sound-7698883118372326164) | 205M | 2 |
| 2 | [оригинальный звук - тгк:zot110](https://www.tiktok.com/music/sound-7709552314251561742) | 124M | 1 |
| 3 | [Forever (Single Version) - The Little Dippers](https://www.tiktok.com/music/sound-6701997149992798210) | 110.9M | 3 |
| 4 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 103.8M | 3 |
| 5 | [son original - Lenny](https://www.tiktok.com/music/sound-7712950908962835222) | 98.3M | 1 |
| 6 | [original sound - Uncle Jimbo 🍟](https://www.tiktok.com/music/sound-7710990446712949534) | 61.2M | 1 |
| 7 | [son original - Weird Dude](https://www.tiktok.com/music/sound-7699203262993484576) | 38.9M | 3 |
| 8 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 22.6M | 3 |
| 9 | [original sound - houston.usa.new](https://www.tiktok.com/music/sound-7712955162689538830) | 21.5M | 2 |
| 10 | [original sound - tleBot](https://www.tiktok.com/music/sound-7689314587900103454) | 19.9M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.4M | 4 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 19M | 12 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.2M | 19 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.7M | 20 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.6M | 20 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 658K | 20 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 826K | 20 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 358K | 20 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 525K | 20 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 20 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 20 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 20 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 20 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 20 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 20 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 16 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 20 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 20 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 20 |
| 10 | [Like It's Christmas - Jonas Brothers](https://music.apple.com/us/album/like-its-christmas/1485796557?i=1485796558) | 20 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Brain adapts to robotic 'Third Thumb' almost instantly, study finds](https://www.cam.ac.uk/research/news/brain-adapts-to-robotic-third-thumb-almost-instantly-study-finds) | 42 | 1 |
| 2 | [Working on Servo and improving the web platform for everyone](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) | 223 | 1 |
| 3 | [ActionMeshV2: Self-Supervised 3D Shape Factorization for Long 4D Generation](https://actionmeshv2.rsabathier.com/) | 61 | 1 |
| 4 | [To Anthropic: "Not a great way for paying back what you learned from others"](https://twitter.com/arthurmensch/status/2134902728568774739) | 689 | 1 |
| 5 | [Formal Methods Theater](https://buttondown.com/hillelwayne/archive/formal-methods-theater/) | 230 | 1 |
| 6 | [Meta Spies on Muse Conversations](https://www.schneier.com/blog/archives/2026/12/meta-spies-on-muse-conversations.html) | 100 | 1 |
| 7 | [Good Rag: Typography details and meticulous typesetting](https://goodrag.design/) | 39 | 1 |
| 8 | [Japan's smartphone act at one year: app fees fall, 4% switched browser or search](https://tokyobrief.com/articles/japan-smartphone-act-one-year-app-fees-choice-screens) | 246 | 1 |
| 9 | [Ask HN: What are your predictions for 2027?](https://news.ycombinator.com/item?id=50977627) | 674 | 1 |
| 10 | [The digital library of inscriptions and calligraphies](https://inscriptionslibrary.bibalex.org/presentation/MainPage.aspx?lang=en) | 4 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [This is how small a TTS can be. Entire model fits in a single QR . It's 9000 nu…](https://www.reddit.com/r/LocalLLaMA/comments/1ypiq8v/this_is_how_small_a_tts_can_be_entire_model_fits/) | 1.9K | 1 |
| 2 | [I still think about Gemma 4 124b](https://www.reddit.com/r/LocalLLaMA/comments/1ypgqk3/i_still_think_about_gemma_4_124b/) | 1.1K | 1 |
| 3 | [Claude sabotaged my benchmark. Cheated to make local models look worse.](https://www.reddit.com/r/LocalLLaMA/comments/1ypkfny/claude_sabotaged_my_benchmark_cheated_to_make/) | 750 | 1 |
| 4 | [looked into Claude Code CLI after the Strata 0.2.35 incident (and other sabotag…](https://www.reddit.com/r/LocalLLaMA/comments/1ypk7s2/looked_into_claude_code_cli_after_the_strata_0235/) | 311 | 1 |
| 5 | [Claude also sabotaged the way Opencode uses my API keys](https://www.reddit.com/r/LocalLLaMA/comments/1ypgb76/claude_also_sabotaged_the_way_opencode_uses_my/) | 309 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [A 17 year old macOS bug](https://www.reddit.com/r/programming/comments/1ypomui/a_17_year_old_macos_bug/) | 210 | 1 |
| 2 | [Deezer is shutting down public API access in January 2027 with no formal announ…](https://www.reddit.com/r/programming/comments/1yprnxv/deezer_is_shutting_down_public_api_access_in/) | 208 | 1 |
| 3 | [Benchmarking every JDK 25 garbage collector (on a real application)](https://www.reddit.com/r/programming/comments/1yq6csh/benchmarking_every_jdk_25_garbage_collector_on_a/) | 4 | 1 |
| 4 | [How Redis Store Data, Do Networking & Process Commands - Redis Decode 3](https://www.reddit.com/r/programming/comments/1yphflo/how_redis_store_data_do_networking_process/) | 3 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Epstein files disclosure](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e9132e700a53) | 574 | 1 |
| 2 | [Ruin a movie with "fart"](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8a81a393e8ea) | 468 | 1 |
| 3 | [Home Christmas tree decorating](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bb38da16a219) | 8.7K | 7 |
| 4 | [Russia's war in Ukraine](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d0bc07fa4f1b) | 2K | 4 |
| 5 | [OpenAI halts experimental EIM1 model](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b17da9ee3499) | 820 | 1 |
| 6 | [Lance Henriksen dies at 86](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8cb8f9c0087d) | 1.8K | 1 |
| 7 | [Frankie Valli dies](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/39080e997408) | 1.5K | 1 |
| 8 | [MAGA boycott of New York City](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/50b07cd3ea75) | 545 | 1 |
| 9 | [Avengers: Doomsday opening weekend](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d97df5adec52) | 11.6K | 1 |
| 10 | [Burnham condemns briefings against King](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/929bdb51ef06) | 4K | 2 |


Last run: 2026-12-21T14:08:08.430Z, 8 datasets, 46 API credits.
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
