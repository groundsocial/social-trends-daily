# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--17-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-16-2a78d6)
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
_Snapshot from 2026-12-17 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [lakers vs timberwolves](https://trends.google.com/trends/explore?q=lakers%20vs%20timberwolves&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [knicks vs pelicans](https://trends.google.com/trends/explore?q=knicks%20vs%20pelicans&geo=US&date=now%201-d) | 100K | 1 |
| 3 | [spurs vs raptors](https://trends.google.com/trends/explore?q=spurs%20vs%20raptors&geo=US&date=now%201-d) | 100K | 1 |
| 4 | [warriors vs pacers](https://trends.google.com/trends/explore?q=warriors%20vs%20pacers&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [aaron gordon](https://trends.google.com/trends/explore?q=aaron%20gordon&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [liverpool vs bournemouth](https://trends.google.com/trends/explore?q=liverpool%20vs%20bournemouth&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [psg vs mamelodi sundowns](https://trends.google.com/trends/explore?q=psg%20vs%20mamelodi%20sundowns&geo=US&date=now%201-d) | 100K | 2 |
| 8 | [trump veto](https://trends.google.com/trends/explore?q=trump%20veto&geo=US&date=now%201-d) | 50K | 1 |
| 9 | [heat vs grizzlies](https://trends.google.com/trends/explore?q=heat%20vs%20grizzlies&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [survivor finale](https://trends.google.com/trends/explore?q=survivor%20finale&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [openai/plugins](https://github.com/openai/plugins) | 1.2K | 2 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.3K | 4 |
| 3 | [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 1.3K | 1 |
| 4 | [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | 242 | 1 |
| 5 | [danieldaeschle/rusty-teams](https://github.com/danieldaeschle/rusty-teams) | 669 | 2 |
| 6 | [gofiber/fiber](https://github.com/gofiber/fiber) | 388 | 1 |
| 7 | [commaai/openpilot](https://github.com/commaai/openpilot) | 359 | 1 |
| 8 | [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | 366 | 1 |
| 9 | [Zaneris/passenger](https://github.com/Zaneris/passenger) | 388 | 1 |
| 10 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 1.4K | 6 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 40.3M | 4 |
| 2 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 36.3M | 2 |
| 3 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 27.7M | 13 |
| 4 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 24M | 5 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - fliessurowk](https://www.tiktok.com/music/sound-0) | 3.5M | 1 |
| 2 | [âm thanh gốc - SAM SURVIVAL](https://www.tiktok.com/music/sound-7700168530821466910) | 73.1M | 3 |
| 3 | [original sound - f  ❤︎ ⊹.](https://www.tiktok.com/music/sound-7590410187065461506) | 27.6M | 1 |
| 4 | [audio originale - i just post](https://www.tiktok.com/music/sound-7700168461691652896) | 21.2M | 2 |
| 5 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 19.6M | 1 |
| 6 | [original sound - ichosesports](https://www.tiktok.com/music/sound-7644987840325110542) | 16.7M | 1 |
| 7 | [One piece OST Mother Sea - LiL « THE » BlacK](https://www.tiktok.com/music/sound-7020325398659517189) | 13.3M | 1 |
| 8 | [original sound - The Sun](https://www.tiktok.com/music/sound-7713125649191373601) | 8.9M | 2 |
| 9 | [Stop The Wedding! - Ashe](https://www.tiktok.com/music/sound-7670069535470848017) | 8.5M | 1 |
| 10 | [original sound - bunny](https://www.tiktok.com/music/sound-7704950174375807758) | 8.3M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 17M | 8 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.1M | 15 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.6M | 16 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.4M | 16 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 650K | 16 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 812K | 16 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 341K | 16 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 509K | 16 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 16 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.6M | 16 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 16 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 16 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 16 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 16 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 16 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 12 |
| 7 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 9 |
| 8 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 16 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 16 |
| 10 | [Last Christmas (Single Version) - Wham!](https://music.apple.com/us/album/last-christmas-single-version/202117886?i=202117984) | 16 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Tell HN: Canada just passed privacy-destroying Bill C-22, companies are leaving](https://news.ycombinator.com/item?id=50927980) | 1.8K | 1 |
| 2 | [The end of Anna's Archive](https://annas-archive.gl/) | 3.4K | 1 |
| 3 | [Opus5.5 safeguards trigger when asking about Huawei GPU and local models](https://news.ycombinator.com/item?id=50933107) | 190 | 1 |
| 4 | [Own Your Phone](https://www.ownyourphone.org/) | 1.4K | 1 |
| 5 | [2027 is prime year](https://community.wolfram.com/t/2027-is-prime-year/28811) | 151 | 1 |
| 6 | [Linux privilege escalation on every kernel from v4.20](https://seclists.org/oss-sec/2026/q4/1214) | 473 | 1 |
| 7 | [Windscribe Is Leaving Canada](https://windscribe.com/blog/windscribe-is-leaving-canada/) | 515 | 1 |
| 8 | [Typography of Neon Genesis Evangelion (2019)](https://fontsinuse.com/uses/28760/neon-genesis-evangelion) | 101 | 1 |
| 9 | [FreeBSD 15.2](https://www.freebsd.org/releases/15.2R/relnotes/) | 137 | 1 |
| 10 | [PgBouncer 1.26.2 fixes 10 CVEs, including login with the password 'MD5'](https://www.pgbouncer.org/changelog.html#pgbouncer-126x) | 217 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [We served DeepSeek V4 Pro (1.6T) across 11 GPUs in 7 countries over the public …](https://www.reddit.com/r/LocalLLaMA/comments/1ymnxkb/we_served_deepseek_v4_pro_16t_across_11_gpus_in_7/) | 734 | 1 |
| 2 | [\[Fine-Tune\] Qwen3.5 2B Tsundere](https://www.reddit.com/r/LocalLLaMA/comments/1ymc0l4/finetune_qwen35_2b_tsundere/) | 305 | 1 |
| 3 | [llama.cpp v1.2.0 released!](https://www.reddit.com/r/LocalLLaMA/comments/1ymkpxl/llamacpp_v120_released/) | 263 | 1 |
| 4 | [Strata devs in action](https://www.reddit.com/r/LocalLLaMA/comments/1ymp1p3/strata_devs_in_action/) | 237 | 1 |
| 5 | [Qwen4 35B has made me lose interest in Qwen4 27B](https://www.reddit.com/r/LocalLLaMA/comments/1ymlhbx/qwen4_35b_has_made_me_lose_interest_in_qwen4_27b/) | 185 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [How do you make a game bot bad on purpose?](https://www.reddit.com/r/programming/comments/1ymabh6/how_do_you_make_a_game_bot_bad_on_purpose/) | 77 | 1 |
| 2 | [From a 201M query to an automated fix, a lesson in hidden SQL costs](https://www.reddit.com/r/programming/comments/1ymzcdr/from_a_201m_query_to_an_automated_fix_a_lesson_in/) | 14 | 1 |
| 3 | [Julia's CI secrets were stolen after a sealing key was compromised in May.](https://www.reddit.com/r/programming/comments/1ymlysi/julias_ci_secrets_were_stolen_after_a_sealing_key/) | 11 | 1 |
| 4 | [Go vs Rust: What happens under the hood](https://www.reddit.com/r/programming/comments/1ymh50o/go_vs_rust_what_happens_under_the_hood/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Burnham unveils 10-year plan](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/ba77f5f17f19) | 949 | 1 |
| 2 | [Sara Duterte impeachment trial verdict](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c155432ae639) | 207 | 1 |
| 3 | [xkcd's "Internet Friends" comic](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/13aff805f7e2) | 3.9K | 1 |
| 4 | [Trump says Putin wants deal](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0d2190e27300) | 1.7K | 1 |
| 5 | [Nandy announces £150 BBC levy](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f7e6f222f9b4) | 1K | 1 |
| 6 | [Avengers: Doomsday anticipation](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d97df5adec52) | 1.1K | 1 |
| 7 | [Sam Altman proposes AI token income](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/fc689fc8ac42) | 2.7K | 1 |
| 8 | [Google FTC AI mode case](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/3e17c12cecd3) | 813 | 1 |
| 9 | [Falcom announces two Trails remakes](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/13a245288fe7) | 139 | 1 |
| 10 | [Favorite opening credits sequences](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e00caf680fbe) | 167 | 1 |


Last run: 2026-12-17T12:18:48.005Z, 8 datasets, 46 API credits.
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
