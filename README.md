# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--10-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-10-2a78d6)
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
_Snapshot from 2026-12-10 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [netanyahu](https://trends.google.com/trends/explore?q=netanyahu&geo=US&date=now%201-d) | 100K | 1 |
| 2 | [milan vs sunderland](https://trends.google.com/trends/explore?q=milan%20vs%20sunderland&geo=US&date=now%201-d) | 50K | 1 |
| 3 | [kelsey grammer](https://trends.google.com/trends/explore?q=kelsey%20grammer&geo=US&date=now%201-d) | 50K | 1 |
| 4 | [aba](https://trends.google.com/trends/explore?q=aba&geo=US&date=now%201-d) | 50K | 1 |
| 5 | [dune 3](https://trends.google.com/trends/explore?q=dune%203&geo=US&date=now%201-d) | 50K | 1 |
| 6 | [pitt basketball](https://trends.google.com/trends/explore?q=pitt%20basketball&geo=US&date=now%201-d) | 50K | 1 |
| 7 | [don mclean](https://trends.google.com/trends/explore?q=don%20mclean&geo=US&date=now%201-d) | 20K | 1 |
| 8 | [jonbenet ramsey](https://trends.google.com/trends/explore?q=jonbenet%20ramsey&geo=US&date=now%201-d) | 20K | 1 |
| 9 | [game awards 2026 time](https://trends.google.com/trends/explore?q=game%20awards%202026%20time&geo=US&date=now%201-d) | 20K | 1 |
| 10 | [dario amodei](https://trends.google.com/trends/explore?q=dario%20amodei&geo=US&date=now%201-d) | 20K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [langbot-app/LangBot](https://github.com/langbot-app/LangBot) | 845 | 2 |
| 2 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | 1.8K | 4 |
| 3 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 438 | 2 |
| 4 | [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills) | 4 | 1 |
| 5 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 376 | 1 |
| 6 | [hindsightai/hindsight](https://github.com/hindsightai/hindsight) | 2.2K | 2 |
| 7 | [XiaomingX/ai-money-maker-handbook](https://github.com/XiaomingX/ai-money-maker-handbook) | 1.2K | 2 |
| 8 | [zed-industries/gpui](https://github.com/zed-industries/gpui) | 918 | 1 |
| 9 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 357 | 1 |
| 10 | [MiniMax-AI/minimax-code](https://github.com/MiniMax-AI/minimax-code) | 200 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 34.7M | 9 |
| 2 | [Pokemon card hunting is starting to feel like a full time job…](https://www.tiktok.com/@pokecentraltiktok/video/7702590663082249485) | 27.4M | 1 |
| 3 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 26.3M | 1 |
| 4 | [Five years ago, I started my small business with no idea what it would grow int…](https://www.tiktok.com/@megannco/video/7678479724896587038) | 25.9M | 2 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - khang khang](https://www.tiktok.com/music/sound-7578793274295601931) | 7.6M | 1 |
| 2 | [Forever (Single Version) - The Little Dippers](https://www.tiktok.com/music/sound-6701997149992798210) | 105.3M | 1 |
| 3 | [original sound - Clipz🎬](https://www.tiktok.com/music/sound-7639941544329349901) | 23.9M | 1 |
| 4 | [original sound - houston.usa.new](https://www.tiktok.com/music/sound-7712955162689538830) | 17.5M | 1 |
| 5 | [original sound - Body cam USA](https://www.tiktok.com/music/sound-7699512972250483487) | 11.8M | 2 |
| 6 | [original sound - CrazyLittleWorld](https://www.tiktok.com/music/sound-7716922004972014366) | 10M | 1 |
| 7 | [оригинальный звук - polyzero](https://www.tiktok.com/music/sound-7538717733433789206) | 8.3M | 1 |
| 8 | [Flower In A Hurricane (feat. Tame Impala, SZA, King Gizzard & the Lizard Wizard…](https://www.tiktok.com/music/sound-7693697225445246977) | 6.8M | 2 |
| 9 | [original sound - Vino](https://www.tiktok.com/music/sound-7715410353487661832) | 6.3M | 2 |
| 10 | [الصوت الأصلي - QR5](https://www.tiktok.com/music/sound-7633608092810939154) | 6M | 3 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 14M | 2 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1M | 9 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.3M | 10 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.2M | 10 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 637K | 10 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 788K | 10 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 315K | 10 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 483K | 10 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 10 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.4M | 10 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/1439640317?i=1439640318) | 10 |
| 2 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 3 |
| 3 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 10 |
| 4 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 10 |
| 5 | [MSG (feat. SZA) - Don Toliver](https://music.apple.com/us/album/msg-feat-sza/6842594048?i=6842594061) | 6 |
| 6 | [CENTERSTAGE - Don Toliver](https://music.apple.com/us/album/centerstage/6842594048?i=6842594051) | 6 |
| 7 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 10 |
| 8 | [<!-- snapshot:start -->00,000,000 - Don Toliver](https://music.apple.com/us/album/%24100-000-000/6842594048?i=6842594054) | 6 |
| 9 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 10 |
| 10 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 10 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Worst. Car Rental. Ever.](http://blog.rongarret.info/2026/12/worst-car-rental-ever.html) | 325 | 1 |
| 2 | [GitLab Pushes a Prompt Injection to Every Instance](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) | 202 | 1 |
| 3 | [Gemini Transcribe 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) | 311 | 1 |
| 4 | [Benjamin Netanyahu Ousted As Gadi Eisenkot Becomes Prime Minister Of Israel](https://deadline.com/2026/12/gadi-eisenkot-israel-prime-minister-netanyahu-ousted-1237246527/) | 90 | 1 |
| 5 | [DeepSeek reportedly seeks a <!-- snapshot:end -->50B valuation in a Shanghai IPO](https://maccus.fr/en/deepseek-ipo-250-billion/) | 288 | 1 |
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
