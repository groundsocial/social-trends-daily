# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--12-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-12-2a78d6)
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
_Snapshot from 2026-12-12 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [army navy game](https://trends.google.com/trends/explore?q=army%20navy%20game&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [málaga vs barcelona](https://trends.google.com/trends/explore?q=m%C3%A1laga%20vs%20barcelona&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [man city vs chelsea](https://trends.google.com/trends/explore?q=man%20city%20vs%20chelsea&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [celtics](https://trends.google.com/trends/explore?q=celtics&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [tyson fury age](https://trends.google.com/trends/explore?q=tyson%20fury%20age&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [heisman trophy](https://trends.google.com/trends/explore?q=heisman%20trophy&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [nebraska volleyball](https://trends.google.com/trends/explore?q=nebraska%20volleyball&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [cheers actor tim cunningham passes](https://trends.google.com/trends/explore?q=cheers%20actor%20tim%20cunningham%20passes&geo=US&date=now%201-d) | 50K | 1 |
| 9 | [howe oklahoma police resign](https://trends.google.com/trends/explore?q=howe%20oklahoma%20police%20resign&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [serbia](https://trends.google.com/trends/explore?q=serbia&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 1.3K | 4 |
| 2 | [zed-industries/gpui](https://github.com/zed-industries/gpui) | 648 | 3 |
| 3 | [langbot-app/LangBot](https://github.com/langbot-app/LangBot) | 926 | 4 |
| 4 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 1.1K | 1 |
| 5 | [PathOfBuildingCommunity/PathOfBuilding-PoE2](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) | 108 | 2 |
| 6 | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 1.4K | 2 |
| 7 | [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 608 | 3 |
| 8 | [CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot) | 223 | 1 |
| 9 | [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | 336 | 2 |
| 10 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 1.1K | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Pokemon card hunting is starting to feel like a full time job…](https://www.tiktok.com/@pokecentraltiktok/video/7702590663082249485) | 31.2M | 3 |
| 2 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 30.2M | 1 |
| 3 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 29.5M | 11 |
| 4 | [Yesterday, I spent the day cooking over 100 Thanksgiving meals for NYC’s delive…](https://www.tiktok.com/@eitan/video/7712879569245588766) | 22.1M | 3 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Cooking Mama - LHONTHAY SQUAD](https://www.tiktok.com/music/sound-7409242131595118609) | 24.9M | 4 |
| 2 | [son original - Weird Dude](https://www.tiktok.com/music/sound-7699203262993484576) | 31.9M | 1 |
| 3 | [original sound - LILO ❤️‍🔥](https://www.tiktok.com/music/sound-7687959609781062414) | 31.3M | 1 |
| 4 | [som original - Músicas Legendadas](https://www.tiktok.com/music/sound-7430125123153251077) | 27.4M | 1 |
| 5 | [original sound - Tash](https://www.tiktok.com/music/sound-7713704214433762070) | 19.4M | 1 |
| 6 | [original sound - 😂😂.](https://www.tiktok.com/music/sound-7711852698689227551) | 17.1M | 1 |
| 7 | [original sound - mnds](https://www.tiktok.com/music/sound-7711335038180477726) | 15.2M | 3 |
| 8 | [original sound - NolaVibes](https://www.tiktok.com/music/sound-7713376325263821581) | 11M | 1 |
| 9 | [Meme Bounce - Martha Kelp](https://www.tiktok.com/music/sound-7677678657019742234) | 9.9M | 1 |
| 10 | [orijinal ses - tekno_edits_](https://www.tiktok.com/music/sound-7656541638294014728) | 9.4M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 15M | 4 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1M | 11 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.4M | 12 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.3M | 12 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 641K | 12 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 796K | 12 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 323K | 12 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 491K | 12 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 12 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.5M | 12 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 12 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 12 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 12 |
| 4 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 5 |
| 5 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 12 |
| 6 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 12 |
| 7 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 12 |
| 8 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 12 |
| 9 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 8 |
| 10 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 12 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [The abc conjecture \[pdf\]](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) | 362 | 1 |
| 2 | [TableTop-Beamer: Atmospheric projection mapping for tabletop board games](https://github.com/McFredward/TableTop-Beamer) | 186 | 1 |
| 3 | [MediaTek AP driver: WPA2/WPA3 auth bypass, SAE key recovery, pre-auth DoS, more](https://www.openwall.com/lists/oss-security/2026/12/12/5) | 187 | 1 |
| 4 | [Is your son giving his computer an allowance?](https://dennis.text-incubation.com/) | 31 | 1 |
| 5 | [A Brain Tumor Patient's Journey](https://www.denizcemonduygu.com/2026/12/a-brain-tumor-patients-journey/) | 23 | 1 |
| 6 | [Critical security update in Home Assistant 2026.12.2](https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/) | 78 | 1 |
| 7 | [Acorn Computers co-founder Chris Curry dies aged 80](https://www.bbc.co.uk/news/articles/cw62p1pevy79o) | 39 | 1 |
| 8 | [Search smuggling: AI rigs its research to prove its point](https://www.danshapiro.com/blog/2026/12/search-smuggling/) | 643 | 1 |
| 9 | [Ask HN: What are your favorite niche books?](https://news.ycombinator.com/item?id=50865757) | 119 | 1 |
| 10 | [Show HN: Turning an old iPad into an always-on wall dashboard](https://hzqtc.github.io/2026/11/turn-an-old-ipad-into-a-wall-dashboard-with-glance.html) | 41 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [DommyMommy-12B - Gemma 4 12B that gives orders](https://www.reddit.com/r/LocalLLaMA/comments/1yiui63/dommymommy12b_gemma_4_12b_that_gives_orders/) | 1.2K | 1 |
| 2 | [So when ChatGPT assists a school shooter, giving advice on when it's best to st…](https://www.reddit.com/r/LocalLLaMA/comments/1yiz57j/so_when_chatgpt_assists_a_school_shooter_giving/) | 1.1K | 1 |
| 3 | [OpenFace — The Permanent Archive for Open-Source AI](https://www.reddit.com/r/LocalLLaMA/comments/1yin14v/openface_the_permanent_archive_for_opensource_ai/) | 830 | 2 |
| 4 | [Open Models Are Free Speech](https://www.reddit.com/r/LocalLLaMA/comments/1yiuuxi/open_models_are_free_speech/) | 775 | 1 |
| 5 | [TRACE Act could demand your phone number for a Qwen download](https://www.reddit.com/r/LocalLLaMA/comments/1yiyudc/trace_act_could_demand_your_phone_number_for_a/) | 605 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Internal Is Not Private - Why people keep asking a language to do what should b…](https://www.reddit.com/r/programming/comments/1yj6lge/internal_is_not_private_why_people_keep_asking_a/) | 39 | 1 |
| 2 | [wxWidgets 3.4.0, the first stable release of the free and open source C++ libra…](https://www.reddit.com/r/programming/comments/1yj7zjs/wxwidgets_340_the_first_stable_release_of_the/) | 23 | 1 |
| 3 | [Why Exceptions need to be processed with care first before storage](https://www.reddit.com/r/programming/comments/1yis7av/why_exceptions_need_to_be_processed_with_care/) | 22 | 1 |
| 4 | [Why is Python called Python? The story of a 1989 Christmas hobby project](https://www.reddit.com/r/programming/comments/1yin5ad/why_is_python_called_python_the_story_of_a_1989/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Trump attends Army-Navy game](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6e86ff2f7307) | 174 | 1 |
| 2 | [Describe your accent prompt](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0225e9928375) | 1.7K | 1 |
| 3 | [NYT headline on mosque shooting suspect](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/1f03f9fcc6fa) | 3.9K | 1 |
| 4 | [Al Leong dies at 74](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b418223cb060) | 675 | 1 |
| 5 | [Influencers and vitamin K shot refusals](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/544e25cedad1) | 349 | 1 |
| 6 | [Ethel Caterham dies at 117](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/42f8201ec061) | 148 | 1 |
| 7 | [Western Michigan hires Brian Kelly](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9ae1f8473872) | 107 | 1 |
| 8 | [Home Christmas tree decorating](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bb38da16a219) | 3.8K | 4 |
| 9 | [The Game Awards 2026](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/feb6e080e573) | 449 | 1 |
| 10 | [Advent calendar day 12](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/711a19a7a242) | 6.6K | 1 |


Last run: 2026-12-12T21:30:15.640Z, 8 datasets, 46 API credits.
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
