# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--18-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-17-2a78d6)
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
_Snapshot from 2026-12-18 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [chargers](https://trends.google.com/trends/explore?q=chargers&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [real ávila vs real madrid](https://trends.google.com/trends/explore?q=real%20%C3%A1vila%20vs%20real%20madrid&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [tommy tuberville](https://trends.google.com/trends/explore?q=tommy%20tuberville&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [mavericks vs 76ers](https://trends.google.com/trends/explore?q=mavericks%20vs%2076ers&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [is there a post credit scene in doomsday](https://trends.google.com/trends/explore?q=is%20there%20a%20post%20credit%20scene%20in%20doomsday&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [nfl standings 49ers](https://trends.google.com/trends/explore?q=nfl%20standings%2049ers&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [pitt volleyball](https://trends.google.com/trends/explore?q=pitt%20volleyball&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [real ávila - real madrid](https://trends.google.com/trends/explore?q=real%20%C3%A1vila%20-%20real%20madrid&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [doomsday box office](https://trends.google.com/trends/explore?q=doomsday%20box%20office&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [michael durrell](https://trends.google.com/trends/explore?q=michael%20durrell&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.2K | 5 |
| 2 | [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | 812 | 1 |
| 3 | [openai/plugins](https://github.com/openai/plugins) | 1.1K | 3 |
| 4 | [php/php-src](https://github.com/php/php-src) | 17 | 1 |
| 5 | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | 711 | 2 |
| 6 | [commaai/openpilot](https://github.com/commaai/openpilot) | 715 | 2 |
| 7 | [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 1.2K | 2 |
| 8 | [obra/superpowers](https://github.com/obra/superpowers) | 715 | 6 |
| 9 | [unitycatalog/unitycatalog](https://github.com/unitycatalog/unitycatalog) | 137 | 1 |
| 10 | [fastrepl/anarlog](https://github.com/fastrepl/anarlog) | 16 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 39.6M | 3 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 27.3M | 14 |
| 3 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 23.3M | 6 |
| 4 | [My dream lunch is a burger, fries, and an ice cold Coca-Cola Zero Sugar. This n…](https://www.tiktok.com/@broccyourbody/video/7709601782481063199) | 20.5M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Forever (Single Version) - The Little Dippers](https://www.tiktok.com/music/sound-6701997149992798210) | 109.1M | 2 |
| 2 | [original sound - 𝐀𝐗𝐄𝐋](https://www.tiktok.com/music/sound-7715697218983889703) | 78.9M | 2 |
| 3 | [original sound - Untamed Core](https://www.tiktok.com/music/sound-7714285309323660054) | 47.5M | 1 |
| 4 | [original sound - Mentalist](https://www.tiktok.com/music/sound-7695884496238922499) | 34.8M | 1 |
| 5 | [original sound - René Remsik](https://www.tiktok.com/music/sound-7709184044932254486) | 31.1M | 1 |
| 6 | [original sound - Ross Smith](https://www.tiktok.com/music/sound-7707335824324774670) | 28.5M | 1 |
| 7 | [original sound - f  ❤︎ ⊹.](https://www.tiktok.com/music/sound-7590410187065461506) | 27.8M | 2 |
| 8 | [original sound - Bunker Mind.](https://www.tiktok.com/music/sound-7709182098812324621) | 26.1M | 1 |
| 9 | [original sound - itgetssworseೀ](https://www.tiktok.com/music/sound-7587346947594291981) | 22.1M | 1 |
| 10 | [sonido original - Crls_vl ⟢](https://www.tiktok.com/music/sound-7269257033940732677) | 22.1M | 4 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.2M | 1 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 18M | 9 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.1M | 16 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.6M | 17 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.5M | 17 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 652K | 17 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 816K | 17 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 345K | 17 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 513K | 17 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 17 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 17 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 17 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 17 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 17 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 17 |
| 6 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 17 |
| 7 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 13 |
| 8 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 17 |
| 9 | [Last Christmas (Single Version) - Wham!](https://music.apple.com/us/album/last-christmas-single-version/202117886?i=202117984) | 17 |
| 10 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 10 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [IP address retention by ISPs approved in Germany](https://www.bundestag.de/dokumente/textarchiv/2026/kw51-de-ip-adressspeicherung-1245328) | 49 | 1 |
| 2 | [The Hacker News community in your city](https://meet.hn) | 481 | 1 |
| 3 | [Lies, Damned Lies, and AI Benchmarks](https://hamel.dev/blog/posts/benchmarks/) | 103 | 1 |
| 4 | [NoModem – LTE on a $5 ESP32-S3: no modem chip, no SIM card](https://github.com/jonathanmuller/NoModem) | 306 | 1 |
| 5 | [Mistral 5 Nano and Flash](https://mistral.ai/news/mistral-5/) | 1.4K | 1 |
| 6 | [Bill C-22's passage is a generational mistake](https://openmedia.org/press/item/bill-c-22s-passage-is-a-generational-mistake) | 1.5K | 1 |
| 7 | [Open-source ~30 MB Go alternative to OpenAI Skydive](https://github.com/web-casa/divemakeup) | 143 | 1 |
| 8 | [Gmail "Send as" for third-party accounts is staying](https://support.google.com/mail/answer/17101213?hl=en) | 340 | 1 |
| 9 | [Goodbye Electron: Native desktop and web on Rune](https://opencode.ai/changelog/v2.6.0) | 953 | 1 |
| 10 | [Keycloak authentication bypass/account takeover vulnerability](https://nvd.nist.gov/vuln/detail/cve-2026-127227) | 391 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Mistral NemoChonk 95B A6.7B](https://www.reddit.com/r/LocalLLaMA/comments/1yn7sde/mistral_nemochonk_95b_a67b/) | 1.6K | 1 |
| 2 | [Mistral NemoChonk 95BA7B & 422BA24B](https://www.reddit.com/r/LocalLLaMA/comments/1yn4xut/mistral_nemochonk_95ba7b_422ba24b/) | 1.2K | 1 |
| 3 | [Mistral NemoChonk Nano 95B A7B Uncensored](https://www.reddit.com/r/LocalLLaMA/comments/1yn9kbm/mistral_nemochonk_nano_95b_a7b_uncensored/) | 718 | 1 |
| 4 | [https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview](https://www.reddit.com/r/LocalLLaMA/comments/1yn7c5u/httpshuggingfacecomistralainemochonkflash422ba24bp/) | 367 | 1 |
| 5 | [What do we think Skydive is, and when could an open source alternative emerge?](https://www.reddit.com/r/LocalLLaMA/comments/1yndlc9/what_do_we_think_skydive_is_and_when_could_an/) | 316 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Announcing TypeScript 7.1](https://www.reddit.com/r/programming/comments/1yndzwk/announcing_typescript_71/) | 175 | 1 |
| 2 | [The case of the bug that caused network cards to catch fire, literally - The Ol…](https://www.reddit.com/r/programming/comments/1yn7x9t/the_case_of_the_bug_that_caused_network_cards_to/) | 74 | 1 |
| 3 | [Recalculating How We Use WebAssembly](https://www.reddit.com/r/programming/comments/1yn22ar/recalculating_how_we_use_webassembly/) | 68 | 1 |
| 4 | [PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in I…](https://www.reddit.com/r/programming/comments/1yngs7v/php_patches_5_critical_flaws_including_decadesold/) | 60 | 1 |
| 5 | [40 Years of Postgres: An Illustrated History, 1986–2026](https://www.reddit.com/r/programming/comments/1yn2ajp/40_years_of_postgres_an_illustrated_history/) | 48 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Epstein files release](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/01222edc9c98) | 5.3K | 1 |
| 2 | [Avengers: Doomsday reviews](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d97df5adec52) | 4.8K | 1 |
| 3 | [Zelensky calls Trump claim nonsense](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0d2190e27300) | 2.6K | 1 |
| 4 | [Burnham's House of Lords plan](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/929bdb51ef06) | 2.6K | 1 |
| 5 | [Bluesky launches post editing beta](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/751b390d9951) | 5.3K | 2 |
| 6 | [Senators question Howard Lutnick](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/1adf8c1917e7) | 569 | 1 |
| 7 | [Boreen daily trivia scores](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6d6ef12d751f) | 4.8K | 2 |
| 8 | [Elder millennials meme](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/63e7baf5793b) | 442 | 1 |
| 9 | [Tom Holland's "Umbrella" lip sync](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0095dde5d04a) | 127 | 1 |
| 10 | [Daniela Amodei richest self-made woman](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/adddeadb8d19) | 232 | 1 |


Last run: 2026-12-18T11:56:19.904Z, 8 datasets, 46 API credits.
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
