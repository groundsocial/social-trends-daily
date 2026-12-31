# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--31-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-30-2a78d6)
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
_Snapshot from 2026-12-31 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [new year's eve](https://trends.google.com/trends/explore?q=new%20year's%20eve&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [devon dampier](https://trends.google.com/trends/explore?q=devon%20dampier&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [rockets vs warriors](https://trends.google.com/trends/explore?q=rockets%20vs%20warriors&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [knicks vs jazz](https://trends.google.com/trends/explore?q=knicks%20vs%20jazz&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [penn state vs kentucky](https://trends.google.com/trends/explore?q=penn%20state%20vs%20kentucky&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [louisville vs auburn](https://trends.google.com/trends/explore?q=louisville%20vs%20auburn&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [aston villa vs liverpool](https://trends.google.com/trends/explore?q=aston%20villa%20vs%20liverpool&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [76ers vs suns](https://trends.google.com/trends/explore?q=76ers%20vs%20suns&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [nikita kucherov](https://trends.google.com/trends/explore?q=nikita%20kucherov&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [celtics vs bulls](https://trends.google.com/trends/explore?q=celtics%20vs%20bulls&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 1.3K | 7 |
| 2 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.5K | 10 |
| 3 | [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) | 178 | 3 |
| 4 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 971 | 5 |
| 5 | [soxoj/maigret](https://github.com/soxoj/maigret) | 134 | 1 |
| 6 | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | 1.2K | 5 |
| 7 | [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | 1.5K | 2 |
| 8 | [hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet) | 22 | 1 |
| 9 | [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | 329 | 1 |
| 10 | [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker) | 1.8K | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 31.1M | 9 |
| 2 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 26.2M | 8 |
| 3 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 25.6M | 25 |
| 4 | [TODOS TENEMOS UN AMIGO ASÍ 😂 comparte en tu mesa con ZENU @Zenuoficial  #zenu …](https://www.tiktok.com/@elgonchi__/video/7708896769710624031) | 22.9M | 2 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Bamboo and the Storm - Jungle Echoes Midnight Hush](https://www.tiktok.com/music/sound-7645199090473879568) | 44.9M | 2 |
| 2 | [Living in the Dark (Evil Larry Version) - Myuu](https://www.tiktok.com/music/sound-7655417722492176385) | 17.7M | 5 |
| 3 | [original sound - nick](https://www.tiktok.com/music/sound-7720467538542480142) | 17M | 1 |
| 4 | [original sound - ܓܓܛܓ](https://www.tiktok.com/music/sound-7721227928029268749) | 15.1M | 2 |
| 5 | [original sound - Emoji Rants](https://www.tiktok.com/music/sound-7724688998714608406) | 13M | 1 |
| 6 | [original sound - TRZ_FTB](https://www.tiktok.com/music/sound-7709308146904255254) | 12.7M | 2 |
| 7 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.5M | 11 |
| 8 | [original sound - jeremiahboolin](https://www.tiktok.com/music/sound-7722357340401371918) | 11.9M | 1 |
| 9 | [original sound - Elise Ecklund](https://www.tiktok.com/music/sound-7713266992387558174) | 7.8M | 1 |
| 10 | [original sound - L_TRANSLATOR7](https://www.tiktok.com/music/sound-7386704043206298374) | 6.6M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 4.3M | 14 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 24M | 22 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.4M | 29 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 30 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 3M | 30 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 678K | 30 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 854K | 30 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 401K | 30 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 561K | 30 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 30 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 28 |
| 2 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 28 |
| 3 | [In A Minute - Lil Baby](https://music.apple.com/us/album/in-a-minute/1648587138?i=1648587330) | 28 |
| 4 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 28 |
| 5 | [Freestyle - Lil Baby](https://music.apple.com/us/album/freestyle/1440928174?i=1440929293) | 28 |
| 6 | [Best I Ever Had - Drake](https://music.apple.com/us/album/best-i-ever-had/1452017773?i=1452017954) | 27 |
| 7 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 21 |
| 8 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 26 |
| 9 | [WAIT FOR U (feat. Drake & Tems) - Future](https://music.apple.com/us/album/wait-for-u-feat-drake-tems/1621119097?i=1621119447) | 28 |
| 10 | [the cure - Olivia Rodrigo](https://music.apple.com/us/album/the-cure/1889992111?i=1889992123) | 23 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Claude Sift Beacon Evidence](https://github.com/DavidBellamy/claude-sift-beacon-evidence) | 673 | 1 |
| 2 | [Tell HN: Happy New Year](https://news.ycombinator.com/item?id=51130763) | 287 | 1 |
| 3 | [Performance Prompts](https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html) | 48 | 1 |
| 4 | [4chan has now banned real pornography site-wide](https://news.ycombinator.com/item?id=51131916) | 44 | 1 |
| 5 | [Chromium, The open-source web browser Google Chrome is built from, is in F-Droid](https://f-droid.org/packages/org.chromium.chrome.fdroid/) | 123 | 1 |
| 6 | [ARTEX attacks and how to stop them](https://stopartex.com/ttps) | 73 | 1 |
| 7 | [Cryptographic Algorithm Transitions](https://csrc.nist.gov/projects/crypto-transitions) | 634 | 1 |
| 8 | [Ladybird is now available for Windows](https://ladybird.org/posts/windows-alpha/) | 1.2K | 1 |
| 9 | [Show HN: Picgrep – ripgrep for images: cat{2} on sofa -dog, OCR, CLIP](https://github.com/sunmodza/picgrep) | 97 | 1 |
| 10 | [Sri Lankan 'academy' trains hundreds to flood Britain with AI-generated hate](https://www.tamilguardian.com/content/sri-lankan-academy-continues-training-hundreds-spread-racist-ai-content-britain-despite) | 298 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Kimi K3.2 Is A 335B MoE Model](https://www.reddit.com/r/LocalLLaMA/comments/1yxjjo8/kimi_k32_is_a_335b_moe_model/) | 1.3K | 1 |
| 2 | [Cai Zefan, the Chinese researcher who claimed to have completely solved the KV …](https://www.reddit.com/r/LocalLLaMA/comments/1yxzezk/cai_zefan_the_chinese_researcher_who_claimed_to/) | 603 | 1 |
| 3 | [PSA: Check your offline dumps for hidden Unicode tag-block prompt injections (O…](https://www.reddit.com/r/LocalLLaMA/comments/1yxtyf7/psa_check_your_offline_dumps_for_hidden_unicode/) | 493 | 1 |
| 4 | [Meet Unsloth Creative Studio](https://www.reddit.com/r/LocalLLaMA/comments/1yxc53x/meet_unsloth_creative_studio/) | 441 | 1 |
| 5 | [Agnes-AI/Agnes-3.1-Pro (MoE 147B, A8.3B)](https://www.reddit.com/r/LocalLLaMA/comments/1yy0yab/agnesaiagnes31pro_moe_147b_a83b/) | 251 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [An optimizing Python compiler for a 4-bit computer with 16 bytes of memory](https://www.reddit.com/r/programming/comments/1yxn2fy/an_optimizing_python_compiler_for_a_4bit_computer/) | 89 | 1 |
| 2 | [Cryptographic Algorithm Transitions](https://www.reddit.com/r/programming/comments/1yxqw4f/cryptographic_algorithm_transitions/) | 71 | 1 |
| 3 | [Wirth's classic Project Oberon 2013 book available in a new remastered edition](https://www.reddit.com/r/programming/comments/1yy1r4u/wirths_classic_project_oberon_2013_book_available/) | 11 | 1 |
| 4 | [Contributing to Firefox in 2026](https://www.reddit.com/r/programming/comments/1yy31ff/contributing_to_firefox_in_2026/) | 4 | 1 |
| 5 | [When Swift Actors Are Not Enough: Preventing Stale Results and Cancellation Rac…](https://www.reddit.com/r/programming/comments/1yy1o8x/when_swift_actors_are_not_enough_preventing_stale/) | 3 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Trump signs Chinese car ban](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/fc23c9a6846a) | 248 | 1 |
| 2 | [Happy New Year 2027](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c886fe9a635f) | 2.3K | 1 |
| 3 | [Will Stancil leaves Bluesky](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/aecde157352f) | 357 | 1 |
| 4 | [Personal 2026 year in review](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a9aa481a353f) | 7.9K | 1 |
| 5 | [New Mexico report on Epstein ranch](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a946edea646b) | 736 | 1 |
| 6 | [Fetterman named to Foreign Relations Committee](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/15d4c0e3be6e) | 8.3K | 2 |
| 7 | [Cold, wet New Year's Eve weather](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e0072428829a) | 304 | 1 |
| 8 | [What book are you currently reading?](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2dc3f802c9fa) | 475 | 1 |
| 9 | [Week between the holidays](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2f26416997e4) | 18.2K | 3 |
| 10 | [Boreen daily trivia game](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/83893ab4ce7f) | 538 | 4 |


Last run: 2026-12-31T13:51:43.859Z, 8 datasets, 46 API credits.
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
