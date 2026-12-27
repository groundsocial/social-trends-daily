# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--27-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-26-2a78d6)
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
_Snapshot from 2026-12-27 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [washington commanders vs minnesota vikings](https://trends.google.com/trends/explore?q=washington%20commanders%20vs%20minnesota%20vikings&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [samaje perine](https://trends.google.com/trends/explore?q=samaje%20perine&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [old farmer's almanac january forecast](https://trends.google.com/trends/explore?q=old%20farmer's%20almanac%20january%20forecast&geo=US&date=now%201-d) | 100K | 1 |
| 4 | [american dream mall shooting](https://trends.google.com/trends/explore?q=american%20dream%20mall%20shooting&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [minnesota vs ucf](https://trends.google.com/trends/explore?q=minnesota%20vs%20ucf&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [suns vs mavericks](https://trends.google.com/trends/explore?q=suns%20vs%20mavericks&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [illinois vs unc](https://trends.google.com/trends/explore?q=illinois%20vs%20unc&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [newcastle vs man city](https://trends.google.com/trends/explore?q=newcastle%20vs%20man%20city&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [trail blazers vs wizards](https://trends.google.com/trends/explore?q=trail%20blazers%20vs%20wizards&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [virginia vs northwestern](https://trends.google.com/trends/explore?q=virginia%20vs%20northwestern&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 1.6K | 2 |
| 2 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 770 | 3 |
| 3 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 1.9K | 1 |
| 4 | [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 679 | 2 |
| 5 | [google/or-tools](https://github.com/google/or-tools) | 645 | 2 |
| 6 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 962 | 2 |
| 7 | [google-gemini/demolab](https://github.com/google-gemini/demolab) | 505 | 4 |
| 8 | [openai/whisper](https://github.com/openai/whisper) | 148 | 1 |
| 9 | [HeyPuter/everything](https://github.com/HeyPuter/everything) | 1.5K | 1 |
| 10 | [agegr/pi-web](https://github.com/agegr/pi-web) | 196 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 29.9M | 22 |
| 2 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 26.1M | 5 |
| 3 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 24.7M | 5 |
| 4 | [Don’t let Monday ruin your Monday night @DiGiorno #DigiornoPartner](https://www.tiktok.com/@whathappenedln/video/7711475295164894478) | 20.6M | 5 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [som original - ⚡️](https://www.tiktok.com/music/sound-7698883118372326164) | 210.4M | 3 |
| 2 | [Mozart/Requiem "Lacrimosa"(1394506) - Mint](https://www.tiktok.com/music/sound-7200474975428577281) | 40.3M | 1 |
| 3 | [Fuk Yo Style -Prod Trendyy.v2 - RahDaGod](https://www.tiktok.com/music/sound-7634597253592254465) | 38.3M | 1 |
| 4 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 26.6M | 5 |
| 5 | [Dimensions - Arcade Fire & Owen Pallett](https://www.tiktok.com/music/sound-6927680911139932161) | 21.4M | 3 |
| 6 | [الصوت الأصلي - لهف](https://www.tiktok.com/music/sound-7499928193093094161) | 20.5M | 5 |
| 7 | [original sound - Zeno and Layla](https://www.tiktok.com/music/sound-7697148342177942286) | 18.9M | 1 |
| 8 | [spark - slowed - CASAP & CHIEF DORO](https://www.tiktok.com/music/sound-7704792094850336820) | 15.3M | 1 |
| 9 | [sonido original - fcbarcelona](https://www.tiktok.com/music/sound-7696584595445287682) | 14.7M | 1 |
| 10 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.2M | 8 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.9M | 10 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 22M | 18 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.3M | 25 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 26 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.8M | 26 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 670K | 26 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 843K | 26 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 384K | 26 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 546K | 26 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 26 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 26 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 26 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 26 |
| 4 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 26 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 26 |
| 6 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 26 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 26 |
| 8 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 22 |
| 9 | [Santa Tell Me - Ariana Grande](https://music.apple.com/us/album/santa-tell-me/1444319981?i=1444319982) | 26 |
| 10 | [A Holly Jolly Christmas (Single Version) - Burl Ives](https://music.apple.com/us/album/a-holly-jolly-christmas-single-version/1444213347?i=1444213351) | 24 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [New Collision Attacks on SHA-512 (37- and 38-step practical collisions)](https://eprint.iacr.org/2026/3595) | 89 | 1 |
| 2 | [Dav1d 1.6.0 Concorde](https://jbkempf.com/blog/2026/dav1d-1.6.0/) | 163 | 1 |
| 3 | [Asahi Linux Progress Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/) | 90 | 1 |
| 4 | [Frontier AI arrives in laptop-sized open models approximately 11 months later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) | 1.1K | 1 |
| 5 | [Filling arbitrary shapes with non-overlapping procedural floral patterns](https://www.media.mit.edu/projects/non-overlapping-floral-patterns/overview/) | 376 | 1 |
| 6 | [I spent 4 days trying to fake a human mouse](https://sylvestre.dev/blog/human-mouse-movement) | 48 | 1 |
| 7 | [Meta-review identifies what works and what doesn't, to reduce crime and violence](https://bsos.umd.edu/featured-content/largest-ever-meta-review-identifies-what-works-and-what-doesnt-reduce-crime-and) | 119 | 1 |
| 8 | [Japan's word of the year is 'gyurareru', a term for losing your job to AI](https://www.nippon.com/en/articles/-/58275) | 153 | 1 |
| 9 | [You Can't Force People to Fix Things: An Interview with Colin Percival](https://www.saasmag.com/you-cant-force-people-to-fix-things-colin-percival-tarsnap/) | 75 | 1 |
| 10 | [Dither is a programming language for creative coding](https://dither-lang.netlify.app/) | 108 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [New California law may force HuggingFace to delete certain image, video, or aud…](https://www.reddit.com/r/LocalLLaMA/comments/1yuka58/new_california_law_may_force_huggingface_to/) | 508 | 1 |
| 2 | [Qwen Flash Next ruined me.](https://www.reddit.com/r/LocalLLaMA/comments/1yud70d/qwen_flash_next_ruined_me/) | 500 | 1 |
| 3 | [Recursive Self Improvement is a huge threat……to Anthropic and OpenAI](https://www.reddit.com/r/LocalLLaMA/comments/1yuktf1/recursive_self_improvement_is_a_huge_threatto/) | 425 | 1 |
| 4 | [Welp... happened to me, Claude has been subtly building censorship rules into m…](https://www.reddit.com/r/LocalLLaMA/comments/1yul0nl/welp_happened_to_me_claude_has_been_subtly/) | 339 | 1 |
| 5 | [Tiny-ASR: A tiny model from Telegram](https://www.reddit.com/r/LocalLLaMA/comments/1yu4c59/tinyasr_a_tiny_model_from_telegram/) | 296 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Glibc cbrt is not monotonic](https://www.reddit.com/r/programming/comments/1yulzwx/glibc_cbrt_is_not_monotonic/) | 96 | 1 |
| 2 | [Task scheduling without concurrency](https://www.reddit.com/r/programming/comments/1yu0uyh/task_scheduling_without_concurrency/) | 23 | 1 |
| 3 | [What's happening with OpenJDK's Project Amber?](https://www.reddit.com/r/programming/comments/1yu03cl/whats_happening_with_openjdks_project_amber/) | 22 | 1 |
| 4 | [More Memory-Safe Than Rust - with Fil-C creator Fil Pizło](https://www.reddit.com/r/programming/comments/1yues13/more_memorysafe_than_rust_with_filc_creator_fil/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [China warns US over Cuba threats](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6434cd461d97) | 11.3K | 1 |
| 2 | [Boxing Day activities](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2f26416997e4) | 13.3K | 1 |
| 3 | [Year-end 2026 roundups](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0d5b9ea9de3b) | 2.7K | 3 |
| 4 | [Netanyahu calls antigovernment rally](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7cd4c4e3d45c) | 437 | 1 |
| 5 | [Russia strikes Kyiv after truce](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a1ded0ec886) | 4.3K | 2 |
| 6 | [Israeli strike targets Hezbollah commander](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a7a260ee16bc) | 175 | 1 |
| 7 | [Boreen daily trivia game](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f88af548d538) | 589 | 2 |
| 8 | [HBO Harry Potter boycott calls](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/326a054dba7e) | 3K | 3 |
| 9 | [Robert Eggers' Werwulf](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/be992ad021a7) | 778 | 2 |
| 10 | [Boxing Day football matches](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4483ef211c99) | 1.2K | 1 |


Last run: 2026-12-27T12:37:26.758Z, 8 datasets, 46 API credits.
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
