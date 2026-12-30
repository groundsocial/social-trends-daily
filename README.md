# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--30-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-29-2a78d6)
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
_Snapshot from 2026-12-30 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [draymond green](https://trends.google.com/trends/explore?q=draymond%20green&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [electrical grid](https://trends.google.com/trends/explore?q=electrical%20grid&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [houston vs oregon](https://trends.google.com/trends/explore?q=houston%20vs%20oregon&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [rockets vs lakers](https://trends.google.com/trends/explore?q=rockets%20vs%20lakers&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [oklahoma st vs clemson](https://trends.google.com/trends/explore?q=oklahoma%20st%20vs%20clemson&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [76ers vs kings](https://trends.google.com/trends/explore?q=76ers%20vs%20kings&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [spurs vs grizzlies](https://trends.google.com/trends/explore?q=spurs%20vs%20grizzlies&geo=US&date=now%201-d) | 100K | 2 |
| 8 | [east carolina vs south carolina](https://trends.google.com/trends/explore?q=east%20carolina%20vs%20south%20carolina&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [everton vs man city](https://trends.google.com/trends/explore?q=everton%20vs%20man%20city&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [donnie walsh lived life fullest](https://trends.google.com/trends/explore?q=donnie%20walsh%20lived%20life%20fullest&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [cursor/plugins](https://github.com/cursor/plugins) | 2.6K | 6 |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 2.3K | 6 |
| 3 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.7K | 9 |
| 4 | [OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM) | 864 | 1 |
| 5 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 1.1K | 2 |
| 6 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 2K | 9 |
| 7 | [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 626 | 2 |
| 8 | [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | 978 | 3 |
| 9 | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 375 | 1 |
| 10 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 1K | 4 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 28.6M | 8 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 26.7M | 24 |
| 3 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 26.1M | 7 |
| 4 | [TODOS TENEMOS UN AMIGO ASÍ 😂 comparte en tu mesa con ZENU @Zenuoficial  #zenu …](https://www.tiktok.com/@elgonchi__/video/7708896769710624031) | 21.7M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Bamboo and the Storm - Jungle Echoes Midnight Hush](https://www.tiktok.com/music/sound-7645199090473879568) | 44.6M | 1 |
| 2 | [Everything On Fire - Maia Toakley](https://www.tiktok.com/music/sound-7666873891742959632) | 29.1M | 3 |
| 3 | [Living in the Dark (Evil Larry Version) - Myuu](https://www.tiktok.com/music/sound-7655417722492176385) | 17.6M | 4 |
| 4 | [original sound - TRZ_FTB](https://www.tiktok.com/music/sound-7709308146904255254) | 12.6M | 1 |
| 5 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.5M | 10 |
| 6 | [audio originale - i just post](https://www.tiktok.com/music/sound-7700168461691652896) | 8.3M | 4 |
| 7 | [original sound - jtrex](https://www.tiktok.com/music/sound-7702051814309219080) | 6.2M | 1 |
| 8 | [original sound - Kyrax](https://www.tiktok.com/music/sound-7704784627420580630) | 5.3M | 1 |
| 9 | [original sound - Ambrosius](https://www.tiktok.com/music/sound-7714415532971887374) | 4.6M | 2 |
| 10 | [original sound - clarksonsfarm_21](https://www.tiktok.com/music/sound-7701383952754019094) | 4.1M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 4.2M | 13 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 24M | 21 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.4M | 28 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 29 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.9M | 29 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 676K | 29 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 852K | 29 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 397K | 29 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 557K | 29 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 29 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 27 |
| 2 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 27 |
| 3 | [In A Minute - Lil Baby](https://music.apple.com/us/album/in-a-minute/1648587138?i=1648587330) | 27 |
| 4 | [Freestyle - Lil Baby](https://music.apple.com/us/album/freestyle/1440928174?i=1440929293) | 27 |
| 5 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 20 |
| 6 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 25 |
| 7 | [the cure - Olivia Rodrigo](https://music.apple.com/us/album/the-cure/1889992111?i=1889992123) | 22 |
| 8 | [WAIT FOR U (feat. Drake & Tems) - Future](https://music.apple.com/us/album/wait-for-u-feat-drake-tems/1621119097?i=1621119447) | 27 |
| 9 | [Last Thing You Need - Morgan Wallen](https://music.apple.com/us/album/last-thing-you-need/6812476961?i=6812477290) | 27 |
| 10 | [Best I Ever Had - Drake](https://music.apple.com/us/album/best-i-ever-had/1452017773?i=1452017954) | 26 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Ask HN: Is requiring Full Disk Access for a coding test normal now?](https://news.ycombinator.com/item?id=51090202) | 512 | 1 |
| 2 | [A 26-year-old glibc bug that gives you root without a password](https://wakefield.co/research/glibc-local-privilege-escalation) | 1.2K | 1 |
| 3 | [Why is it so hard to buy things that work? (2022)](https://danluu.com/nothing-works/) | 56 | 1 |
| 4 | [Show HN: Websites that closed for the holidays for security reasons](https://www.adriankrebs.ch/blog/holiday-shutdowns/) | 109 | 1 |
| 5 | [A fast, formally verified, and trustworthy Wasm compiler](https://arxiv.org/abs/2612.42643) | 109 | 1 |
| 6 | [Ask HN: Best short but information dense books?](https://news.ycombinator.com/item?id=51109767) | 659 | 1 |
| 7 | [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) | 168 | 1 |
| 8 | [Claude Opus 5.6 silently sabotaged project over its own ethical judgments](https://twitter.com/GeorgeLubaretsi/status/2138044288638337072) | 776 | 1 |
| 9 | [The end of coding, and the beginning of doing](https://pointlessramblings.com/posts/on-the-end-of-coding-and-the-beginning-of-doing/) | 23 | 1 |
| 10 | [Europe's Electricity, Live](https://380kv.eu/) | 805 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Gemini Carbon and Hydrogen weights / code may have been stolen](https://www.reddit.com/r/LocalLLaMA/comments/1ywi0i6/gemini_carbon_and_hydrogen_weights_code_may_have/) | 3K | 1 |
| 2 | [MiniCPM-o 5.5 just dropped — 35B-A3B full-duplex multimodal model](https://www.reddit.com/r/LocalLLaMA/comments/1ywik73/minicpmo_55_just_dropped_35ba3b_fullduplex/) | 843 | 1 |
| 3 | [I trained a series of split-brain models where the "intelligence" lives entirel…](https://www.reddit.com/r/LocalLLaMA/comments/1ywq31n/i_trained_a_series_of_splitbrain_models_where_the/) | 530 | 1 |
| 4 | [Spillover, music stem splitting app based on Facebook Research's Stem Fission](https://www.reddit.com/r/LocalLLaMA/comments/1ywjxag/spillover_music_stem_splitting_app_based_on/) | 387 | 1 |
| 5 | [Enough with the 2D Pelicans, introducing CatgirlBench](https://www.reddit.com/r/LocalLLaMA/comments/1yx0tx0/enough_with_the_2d_pelicans_introducing/) | 376 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Calif discloses iOS vulnerability allowing 0-click kernel remote code execution…](https://www.reddit.com/r/programming/comments/1ywzi5c/calif_discloses_ios_vulnerability_allowing_0click/) | 63 | 1 |
| 2 | [On the joy of programming and the weightlessness of achievement](https://www.reddit.com/r/programming/comments/1ywhqnj/on_the_joy_of_programming_and_the_weightlessness/) | 36 | 1 |
| 3 | [Can you beat JPEG by cutting a photo into squares?](https://www.reddit.com/r/programming/comments/1yx5t2r/can_you_beat_jpeg_by_cutting_a_photo_into_squares/) | 14 | 1 |
| 4 | [F4 Algorithm For Grobner Basis Reduction In Python](https://www.reddit.com/r/programming/comments/1ywvfnb/f4_algorithm_for_grobner_basis_reduction_in_python/) | 14 | 1 |
| 5 | [Database Mirroring: How Stripe tests database changes with production traffic](https://www.reddit.com/r/programming/comments/1ywhxw3/database_mirroring_how_stripe_tests_database/) | 11 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Russia strikes Ukraine before truce](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/db66e9a1eaac) | 202 | 1 |
| 2 | [Meta defends Alexandr Wang's leaked remarks](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f994e1e3d22b) | 2.2K | 1 |
| 3 | [Fetterman named to Foreign Relations Committee](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/15d4c0e3be6e) | 5.3K | 1 |
| 4 | [One TV show for four days](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f5374217957c) | 1.2K | 1 |
| 5 | [Rubio family's Cuba exile story](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9f7fdbf00503) | 2K | 2 |
| 6 | [Pacific storm hits the West](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/945965bb1f80) | 1.1K | 2 |
| 7 | [Congress presses DOJ on Epstein files](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d6c69ff21357) | 537 | 1 |
| 8 | [Top news stories of 2026](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7b68e6ae13f3) | 241 | 1 |
| 9 | [Age yourself with a movie](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4681a2be9b02) | 2.7K | 1 |
| 10 | [Week between the holidays](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2f26416997e4) | 16.6K | 2 |


Last run: 2026-12-30T13:37:24.588Z, 8 datasets, 46 API credits.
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
