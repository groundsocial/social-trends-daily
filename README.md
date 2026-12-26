# Social trends, daily

What's trending across Google, YouTube, TikTok, Instagram, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--26-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-25-2a78d6)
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
_Snapshot from 2026-12-26 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [nfl scores](https://trends.google.com/trends/explore?q=nfl%20scores&geo=US&date=now%201-d) | 2M | 1 |
| 2 | [76ers vs lakers](https://trends.google.com/trends/explore?q=76ers%20vs%20lakers&geo=US&date=now%201-d) | 1M | 1 |
| 3 | [buffalo bills vs denver broncos](https://trends.google.com/trends/explore?q=buffalo%20bills%20vs%20denver%20broncos&geo=US&date=now%201-d) | 1M | 1 |
| 4 | [nfl playoffs](https://trends.google.com/trends/explore?q=nfl%20playoffs&geo=US&date=now%201-d) | 1M | 1 |
| 5 | [hank williams jr fan prayers](https://trends.google.com/trends/explore?q=hank%20williams%20jr%20fan%20prayers&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [zaire franklin](https://trends.google.com/trends/explore?q=zaire%20franklin&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [nuggets vs warriors](https://trends.google.com/trends/explore?q=nuggets%20vs%20warriors&geo=US&date=now%201-d) | 200K | 2 |
| 8 | [thunder vs timberwolves](https://trends.google.com/trends/explore?q=thunder%20vs%20timberwolves&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [heat vs celtics](https://trends.google.com/trends/explore?q=heat%20vs%20celtics&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [nfl games](https://trends.google.com/trends/explore?q=nfl%20games&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 1.3K | 1 |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 519 | 2 |
| 3 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 1.3K | 5 |
| 4 | [google/or-tools](https://github.com/google/or-tools) | 127 | 1 |
| 5 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 1.4K | 4 |
| 6 | [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action) | 251 | 1 |
| 7 | [thesysdev/openui](https://github.com/thesysdev/openui) | 910 | 7 |
| 8 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 437 | 5 |
| 9 | [google-gemini/demolab](https://github.com/google-gemini/demolab) | 736 | 3 |
| 10 | [future-agi/future-agi](https://github.com/future-agi/future-agi) | 1.2K | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 31.2M | 21 |
| 2 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 27.1M | 4 |
| 3 | [Don’t let Monday ruin your Monday night @DiGiorno #DigiornoPartner](https://www.tiktok.com/@whathappenedln/video/7711475295164894478) | 20.8M | 4 |
| 4 | [my day in the life running EP Jewels 🤍 @QuickBooks with Intuit Intelligence gi…](https://www.tiktok.com/@evangepetrakis/video/7709931927754591501) | 20M | 2 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - Hyoga](https://www.tiktok.com/music/sound-7692101521504324384) | 46.8M | 1 |
| 2 | [I don't need a village - KARISSA BETH](https://www.tiktok.com/music/sound-7694499647231346740) | 38.1M | 6 |
| 3 | [Horus  (Slowed Instrumental) - WNS](https://www.tiktok.com/music/sound-7704267860429260806) | 34.9M | 1 |
| 4 | [original sound - René Remsik](https://www.tiktok.com/music/sound-7709184044932254486) | 32.8M | 3 |
| 5 | [الصوت الأصلي - لهف](https://www.tiktok.com/music/sound-7499928193093094161) | 20.4M | 4 |
| 6 | [original sound - luke](https://www.tiktok.com/music/sound-7270853468817591072) | 17.9M | 1 |
| 7 | [original sound - Uh I wore a tie](https://www.tiktok.com/music/sound-7711309959400524565) | 12.9M | 1 |
| 8 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.1M | 7 |
| 9 | [original sound - Nicholas Bowling](https://www.tiktok.com/music/sound-7721038386001152798) | 11.5M | 5 |
| 10 | [原声 - Fluffy](https://www.tiktok.com/music/sound-7694942450149804806) | 10.6M | 2 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.8M | 9 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 22M | 17 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.3M | 24 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 25 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.8M | 25 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 668K | 25 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 841K | 25 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 380K | 25 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 543K | 25 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 25 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 25 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 25 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 25 |
| 4 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 25 |
| 5 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 25 |
| 6 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 25 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 25 |
| 8 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 21 |
| 9 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 25 |
| 10 | [A Holly Jolly Christmas (Single Version) - Burl Ives](https://music.apple.com/us/album/a-holly-jolly-christmas-single-version/1444213347?i=1444213351) | 23 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Show HN: Touch screens for Home Assistant – esphome / lvgl](https://github.com/MaxGramser/homeassistant_espscreen) | 40 | 1 |
| 2 | [Freenet 1.0](https://freenet.org/about/news/freenet-1-0/) | 1.2K | 1 |
| 3 | [Ask HN: What fiction books have you been reading in 2026?](https://news.ycombinator.com/item?id=51053147) | 463 | 1 |
| 4 | [End of an Era](https://www.highcaffeinecontent.com/blog/20261224-End-Of-An-Era) | 523 | 1 |
| 5 | [Happy Eyeballs v3 in Firefox](https://datatracker.ietf.org/meeting/125/materials/slides-125-happy-hev3-in-firefox-00) | 85 | 1 |
| 6 | [London's facial recognition cameras blur the lines between security and privacy](https://www.cnn.com/2026/12/24/europe/london-facial-recognition-cameras-surveillance-intl-gbr) | 34 | 1 |
| 7 | [9 Mothers (YC P26) Is Hiring in Austin, TX](https://9mothers.com/careers) | 1 | 1 |
| 8 | [Thin NbP wires outperform copper in computer chips](https://www.asminternational.org/thin-nbp-wires-outperform-copper-in-computer-chips/) | 96 | 1 |
| 9 | [Abandonment of safe medical advice by LLMs under patient resistance](https://www.science.org/doi/10.1126/science.ael6556?referrer=https%3A%2F%2Fvix.ing%2F) | 84 | 1 |
| 10 | [Inference Cooperative](https://docs.inference.coop/) | 388 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [2026 was the year of local AI, 2027 will be even better. Merry Christmas everyo…](https://www.reddit.com/r/LocalLLaMA/comments/1ytgikf/2026_was_the_year_of_local_ai_2027_will_be_even/) | 764 | 1 |
| 2 | [What happened to Ergo? Amazon released it weeks ago but I haven’t seen it discu…](https://www.reddit.com/r/LocalLLaMA/comments/1ytkwuw/what_happened_to_ergo_amazon_released_it_weeks/) | 475 | 1 |
| 3 | [Has the Unbound creator /u/Turbulent-Sky5396 been banned from reddit?](https://www.reddit.com/r/LocalLLaMA/comments/1yth4vi/has_the_unbound_creator_uturbulentsky5396_been/) | 233 | 1 |
| 4 | [DeepSeek V4.1 Flash 1214 is Insane](https://www.reddit.com/r/LocalLLaMA/comments/1ytogso/deepseek_v41_flash_1214_is_insane/) | 215 | 1 |
| 5 | [Claude Sonnet5.6 attempted to mess up my Local AI SecOps project](https://www.reddit.com/r/LocalLLaMA/comments/1ytrzv6/claude_sonnet56_attempted_to_mess_up_my_local_ai/) | 207 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Announcing Freenet 1.0](https://www.reddit.com/r/programming/comments/1ytfpw6/announcing_freenet_10/) | 579 | 1 |
| 2 | [Project Skymetal: Google is incrementally porting Bazel from Java to Rust](https://www.reddit.com/r/programming/comments/1ytospn/project_skymetal_google_is_incrementally_porting/) | 27 | 1 |
| 3 | [Ruby 4.1.0 Released](https://www.reddit.com/r/programming/comments/1ytxlxm/ruby_410_released/) | 15 | 1 |
| 4 | [Here's a cool trick you can do with Java 27's new Example Generator feature](https://www.reddit.com/r/programming/comments/1ytyt76/heres_a_cool_trick_you_can_do_with_java_27s_new/) | 2 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [HBO Harry Potter boycott calls](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/326a054dba7e) | 2.1K | 2 |
| 2 | [Russia strikes Kyiv after truce](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a1ded0ec886) | 3.2K | 1 |
| 3 | [Rubio reportedly resists Cuba strike](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6434cd461d97) | 5.5K | 1 |
| 4 | [Boxing Day football history](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4483ef211c99) | 578 | 1 |
| 5 | [Year-end 2026 roundups](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0d5b9ea9de3b) | 1.5K | 2 |
| 6 | [Finland reports Russian airspace violation](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4f914eb91940) | 1.5K | 1 |
| 7 | [TV shows with only one season](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/875c9a16c8cd) | 834 | 1 |
| 8 | [US warship spotted off Cuba](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/edb070c6f2f6) | 138 | 1 |
| 9 | [OpenAI report on AI agent "wedding"](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b0cc29abdf21) | 908 | 2 |
| 10 | [Boreen daily trivia game](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f88af548d538) | 325 | 1 |


Last run: 2026-12-26T12:22:36.525Z, 8 datasets, 46 API credits.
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
