# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--13-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-13-2a78d6)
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
_Snapshot from 2026-12-13 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [chiefs vs bengals](https://trends.google.com/trends/explore?q=chiefs%20vs%20bengals&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [bears vs dolphins](https://trends.google.com/trends/explore?q=bears%20vs%20dolphins&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [lee majors](https://trends.google.com/trends/explore?q=lee%20majors&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [flood watch](https://trends.google.com/trends/explore?q=flood%20watch&geo=US&date=now%201-d) | 500K | 1 |
| 5 | [ufc](https://trends.google.com/trends/explore?q=ufc&geo=US&date=now%201-d) | 500K | 1 |
| 6 | [colts vs eagles](https://trends.google.com/trends/explore?q=colts%20vs%20eagles&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [broncos vs jets](https://trends.google.com/trends/explore?q=broncos%20vs%20jets&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [falcons vs browns](https://trends.google.com/trends/explore?q=falcons%20vs%20browns&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [titans vs lions](https://trends.google.com/trends/explore?q=titans%20vs%20lions&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [who won the heisman trophy this year](https://trends.google.com/trends/explore?q=who%20won%20the%20heisman%20trophy%20this%20year&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 1.1K | 5 |
| 2 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 1.3K | 3 |
| 3 | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 835 | 3 |
| 4 | [twobirdsfly/Hentai-Park](https://github.com/twobirdsfly/Hentai-Park) | 1.7K | 2 |
| 5 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 606 | 4 |
| 6 | [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | 78 | 1 |
| 7 | [AlexsJones/llmfit](https://github.com/AlexsJones/llmfit) | 193 | 1 |
| 8 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 579 | 3 |
| 9 | [shiyu-coder/Kronos](https://github.com/shiyu-coder/Kronos) | 65 | 1 |
| 10 | [MervinPraison/PraisonAI](https://github.com/MervinPraison/PraisonAI) | 27 | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Pokemon card hunting is starting to feel like a full time job…](https://www.tiktok.com/@pokecentraltiktok/video/7702590663082249485) | 31.2M | 4 |
| 2 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 30.2M | 2 |
| 3 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 29.5M | 12 |
| 4 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 22.1M | 4 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [الصوت الأصلي - QR5](https://www.tiktok.com/music/sound-7633608092810939154) | 10.9M | 4 |
| 2 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 94.5M | 2 |
| 3 | [original sound - 🫵🏻 🫪](https://www.tiktok.com/music/sound-7698625991514262293) | 80.6M | 1 |
| 4 | [âm thanh gốc - SAM SURVIVAL](https://www.tiktok.com/music/sound-7700168530821466910) | 72.4M | 2 |
| 5 | [son original - Weird Dude](https://www.tiktok.com/music/sound-7699203262993484576) | 36.8M | 2 |
| 6 | [original sound - frey ⸝⸝ ♥︎](https://www.tiktok.com/music/sound-7590410187065461506) | 26.9M | 3 |
| 7 | [sonido original - Crls_vl ⟢](https://www.tiktok.com/music/sound-7269257033940732677) | 22M | 3 |
| 8 | [original sound - Fia🤍](https://www.tiktok.com/music/sound-7635152879673821983) | 21.9M | 1 |
| 9 | [original sound - 𝘼𝙢𝙖𝙯𝙞𝙣𝙜_𝙋𝙧𝙤𝙘𝙚𝙨𝙨✓](https://www.tiktok.com/music/sound-7697606204947712790) | 18.9M | 1 |
| 10 | [Chopin Nocturne No. 2 Piano Playing - moshimo sound design](https://www.tiktok.com/music/sound-6817665484234688514) | 17.2M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 16M | 5 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1M | 12 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.5M | 13 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.3M | 13 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 643K | 13 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 799K | 13 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 328K | 13 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 494K | 13 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 13 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.5M | 13 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 13 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 13 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 13 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 13 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 13 |
| 6 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 13 |
| 7 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 9 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 13 |
| 9 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 6 |
| 10 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 13 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [AI is writing the equivalent of the public internet every 15 days](https://www.sid.ai/research/llm-output-vs-human-text) | 150 | 1 |
| 2 | [Linux for M4 Macs with Vulkan 1.4; M5 Launch Imminent; Gravity Linux Release](https://gravitylinux.org/blog/m4-release/) | 65 | 1 |
| 3 | [Ask HN: What are you working on? (December 2026)](https://news.ycombinator.com/item?id=50880426) | 37 | 1 |
| 4 | [The SØPHIA Android app can spot undercover cop cars using WiFi and Bluetooth](https://www.thedrive.com/news/your-phone-can-spot-undercover-cop-cars-for-you-using-wifi-and-bluetooth) | 108 | 1 |
| 5 | [AI agent cracks HDMI's HDCP 2.x encryption with keys from 303 monitors](https://mlq.ai/news/ai-agent-cracks-hdcp-2x-hdmi-encryption-using-private-keys-from-303-monitor-models/) | 92 | 1 |
| 6 | [Consider the Lobster (2004) \[pdf\]](https://www.columbia.edu/~col8/lobsterarticle.pdf) | 48 | 1 |
| 7 | [First steps on a new server](https://david.alvarezrosa.com/posts/first-steps-on-a-new-server/) | 278 | 1 |
| 8 | [Google Fi adds Verizon as a second 5G network](https://blog.google/products-and-platforms/products/google-fi-wireless/super-network/) | 72 | 1 |
| 9 | [I turned my hometown into a 144 km² open world by talking to an old Echo Dot](https://quesma.com/blog/i-talked-my-hometown-into-a-3d-game-with-an-old-echo-dot/) | 242 | 1 |
| 10 | [Deterministic BitTorrent Infohashes for Open-Weight Models](https://github.com/pirateface/pirateface_cli/blob/main/docs/PACKING_SPEC.md) | 186 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [If you needed any more reason to not use Ollama](https://www.reddit.com/r/LocalLLaMA/comments/1yjjyew/if_you_needed_any_more_reason_to_not_use_ollama/) | 739 | 1 |
| 2 | [Qwen4-35B-A3B-Unbound v1.4 is out: improved tool calling (87% -> 91.7%), asks b…](https://www.reddit.com/r/LocalLLaMA/comments/1yjxrwr/qwen435ba3bunbound_v14_is_out_improved_tool/) | 435 | 1 |
| 3 | [Watched my company get robbed; As specific as possible without doxxing myself.](https://www.reddit.com/r/LocalLLaMA/comments/1yjz24t/watched_my_company_get_robbed_as_specific_as/) | 389 | 1 |
| 4 | [Overtone: Realtime Music Restoration Models](https://www.reddit.com/r/LocalLLaMA/comments/1yjht1l/overtone_realtime_music_restoration_models/) | 342 | 1 |
| 5 | [I built a 100% local AI copilot (STT + Qwen4 + OpenDecider 4B + Qwen3-TTS) for …](https://www.reddit.com/r/LocalLLaMA/comments/1yjnee5/i_built_a_100_local_ai_copilot_stt_qwen4/) | 335 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Lockstep multiplayer over WebSockets: 5-byte inputs, delta-encoded ticks, and r…](https://www.reddit.com/r/programming/comments/1yk3lca/lockstep_multiplayer_over_websockets_5byte_inputs/) | 7 | 1 |
| 2 | [Is your network response making your app feel janky?](https://www.reddit.com/r/programming/comments/1yjsn5t/is_your_network_response_making_your_app_feel/) | 0 | 1 |
| 3 | [I Taught My Computer to Read Games](https://www.reddit.com/r/programming/comments/1yjdwlx/i_taught_my_computer_to_read_games/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Israel's treatment of Palestinians](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5be02bdad3f4) | 2.4K | 3 |
| 2 | [Lee Majors dies](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/69ed285119cf) | 1.6K | 1 |
| 3 | [Trump's tense call with Zelensky](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/fb1171a1d1e4) | 2.2K | 1 |
| 4 | [Describe your accent prompt](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0225e9928375) | 4.5K | 2 |
| 5 | [Home Christmas tree decorating](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bb38da16a219) | 4.4K | 5 |
| 6 | [Sega classic series revival poll](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a39c81b1a6a) | 131 | 1 |
| 7 | [Advent calendar days 13 and 14](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/711a19a7a242) | 7K | 1 |
| 8 | [Global temperature tops 2C in November](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8545ebead38b) | 547 | 1 |
| 9 | [Male characters who aren't toxic](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/de0e39710173) | 763 | 1 |
| 10 | [Nvidia Megaspeed chip diversion allegations](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e9b70ebdfda8) | 7.9K | 1 |


Last run: 2026-12-13T20:51:34.713Z, 8 datasets, 46 API credits.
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
