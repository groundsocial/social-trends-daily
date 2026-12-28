# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--28-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-27-2a78d6)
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
_Snapshot from 2026-12-28 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [cuba attack](https://trends.google.com/trends/explore?q=cuba%20attack&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [jaguars vs cowboys](https://trends.google.com/trends/explore?q=jaguars%20vs%20cowboys&geo=US&date=now%201-d) | 1M | 1 |
| 3 | [cade klubnik](https://trends.google.com/trends/explore?q=cade%20klubnik&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [49ers vs kansas city chiefs](https://trends.google.com/trends/explore?q=49ers%20vs%20kansas%20city%20chiefs&geo=US&date=now%201-d) | 500K | 1 |
| 5 | [titans vs raiders](https://trends.google.com/trends/explore?q=titans%20vs%20raiders&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [drew allar](https://trends.google.com/trends/explore?q=drew%20allar&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [paul anka](https://trends.google.com/trends/explore?q=paul%20anka&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [cardinals vs saints](https://trends.google.com/trends/explore?q=cardinals%20vs%20saints&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [palace vs arsenal](https://trends.google.com/trends/explore?q=palace%20vs%20arsenal&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [man utd vs nottm forest](https://trends.google.com/trends/explore?q=man%20utd%20vs%20nottm%20forest&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 1.5K | 4 |
| 2 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 1.9K | 3 |
| 3 | [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | 873 | 1 |
| 4 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 1.5K | 7 |
| 5 | [NVIDIA/warp](https://github.com/NVIDIA/warp) | 680 | 2 |
| 6 | [lusor-ai/lusor](https://github.com/lusor-ai/lusor) | 922 | 2 |
| 7 | [google/or-tools](https://github.com/google/or-tools) | 604 | 3 |
| 8 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 2.2K | 2 |
| 9 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 1.1K | 3 |
| 10 | [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 911 | 3 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 29M | 10 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 28.2M | 23 |
| 3 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 26.7M | 6 |
| 4 | [I just used Tasks in Gemini to build my dream parent tracker #googlepartner @go…](https://www.tiktok.com/@kanekallaway/video/7712166611398053150) | 25.3M | 6 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [som original - ⚡️](https://www.tiktok.com/music/sound-7698883118372326164) | 211.1M | 4 |
| 2 | [son original - Lenny](https://www.tiktok.com/music/sound-7718013987203795734) | 154.4M | 2 |
| 3 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 108.3M | 6 |
| 4 | [original sound - Toria Lynaee](https://www.tiktok.com/music/sound-7580190133405305631) | 34.3M | 1 |
| 5 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 27.1M | 6 |
| 6 | [оригинальный звук - 𝗣𝗥𝗜𝗢𝗥𝗔.𝗡𝗘𝗧](https://www.tiktok.com/music/sound-7710119918997392159) | 19.8M | 2 |
| 7 | [original sound - bunny](https://www.tiktok.com/music/sound-7704950174375807758) | 13.9M | 2 |
| 8 | [Coconut Water - Trim](https://www.tiktok.com/music/sound-7634624960262113281) | 12.7M | 1 |
| 9 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.3M | 9 |
| 10 | [original sound - Nicholas Bowling](https://www.tiktok.com/music/sound-7721038386001152798) | 12.3M | 6 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 4M | 11 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 23M | 19 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.4M | 26 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 27 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.8M | 27 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 672K | 27 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 846K | 27 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 388K | 27 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 550K | 27 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 27 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 27 |
| 2 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 25 |
| 3 | [In A Minute - Lil Baby](https://music.apple.com/us/album/in-a-minute/1648587138?i=1648587330) | 25 |
| 4 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 25 |
| 5 | [Freestyle - Lil Baby](https://music.apple.com/us/album/freestyle/1440928174?i=1440929293) | 25 |
| 6 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 18 |
| 7 | [WAIT FOR U (feat. Drake & Tems) - Future](https://music.apple.com/us/album/wait-for-u-feat-drake-tems/1621119097?i=1621119447) | 25 |
| 8 | [the cure - Olivia Rodrigo](https://music.apple.com/us/album/the-cure/1889992111?i=1889992123) | 20 |
| 9 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 27 |
| 10 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 25 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [OpenSSH 10.7 Released](https://www.openssh.org/releasenotes.html) | 182 | 1 |
| 2 | [SomebodyGPT – Humans Replace AI](https://somebodygpt.com/) | 185 | 1 |
| 3 | [I'm Exhausted](https://news.ycombinator.com/item?id=51083345) | 1.6K | 1 |
| 4 | [Anthropic is stealing researchers' work worldwide–and banning their accounts](https://twitter.com/centendwiz/status/2137249654743941211) | 384 | 1 |
| 5 | [A SpaceX Odyssey: Hacking the Starlink User Terminal](https://events.ccc.de/congress/2026/hub/en/event/40c3-3336-a-spacex-odyssey-hacking-the-starlink-user-terminal/) | 74 | 1 |
| 6 | [Writing Leads to Thinking](https://www.historians.org/perspectives-article/how-writing-leads-to-thinking-february-2010/) | 616 | 1 |
| 7 | [FastAPI now supports MCP (powered by FastMCP)](https://fastapi.tiangolo.com/tutorial/mcp/) | 66 | 1 |
| 8 | [A New A.I. Find in a 1968 Photo from Space: The Flash of a Nuclear Test](https://www.nytimes.com/2026/12/24/science/a-new-ai-find-in-a-1968-photo-from-space-the-flash-of-a-nuclear-test.html) | 25 | 1 |
| 9 | [M4 Max on Linux: up to 2.8× the battery life](https://axxzywastaken.github.io/aurora-feed/) | 648 | 1 |
| 10 | [Joining Thinking Machines](https://www.andyrdt.com/posts/joining-thinking-machines) | 124 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Qwen4-35B at 160.8 tok/s, 512K real filled context, and 96% speed off a SATA SS…](https://www.reddit.com/r/LocalLLaMA/comments/1yuz3ok/qwen435b_at_1608_toks_512k_real_filled_context/) | 371 | 1 |
| 2 | [Jeffrey Hinton: we should ban open weights](https://www.reddit.com/r/LocalLLaMA/comments/1yvlbd5/jeffrey_hinton_we_should_ban_open_weights/) | 359 | 1 |
| 3 | [NVIDIA's open draft PR names Nemotron 4 Lightning 95B-A7B and Super 422B-A24B](https://www.reddit.com/r/LocalLLaMA/comments/1yv96b6/nvidias_open_draft_pr_names_nemotron_4_lightning/) | 282 | 1 |
| 4 | [Asus server motherboard ditches onboard PCIe slots entirely for copper cables —…](https://www.reddit.com/r/LocalLLaMA/comments/1yuystp/asus_server_motherboard_ditches_onboard_pcie/) | 271 | 1 |
| 5 | [Warning, Muse-Glimmer-1.5's default chat template inserts the server date into …](https://www.reddit.com/r/LocalLLaMA/comments/1yv7e7f/warning_museglimmer15s_default_chat_template/) | 189 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [JSON Huang: an algorithm for parsing JSON on GPUs](https://www.reddit.com/r/programming/comments/1yuww9b/json_huang_an_algorithm_for_parsing_json_on_gpus/) | 952 | 1 |
| 2 | [ARMing Java: digging into an obscure hardware JVM](https://www.reddit.com/r/programming/comments/1yv57rl/arming_java_digging_into_an_obscure_hardware_jvm/) | 25 | 1 |
| 3 | [Spooky False Sharing at a Distance](https://www.reddit.com/r/programming/comments/1yvaypl/spooky_false_sharing_at_a_distance/) | 16 | 1 |
| 4 | [Why chrome://history kept jumping back to the top (and a 3-line fix to a 15-yea…](https://www.reddit.com/r/programming/comments/1yvl4b1/why_chromehistory_kept_jumping_back_to_the_top/) | 7 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Rubio calls Cuban drones a threat](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b11e964b081d) | 425 | 1 |
| 2 | [Rubio's blueprint for US imperialism](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/13b6478efd75) | 795 | 1 |
| 3 | [Justice Department withholds Epstein files](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/1a982283946d) | 5.5K | 3 |
| 4 | [Dream video game remakes](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f45102c1f8d8) | 261 | 1 |
| 5 | [Emergency protests against Cuba war](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c34a34374d3c) | 975 | 1 |
| 6 | [Films you'll never watch again](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/752121f09251) | 1.5K | 1 |
| 7 | [Donations to offset Harry Potter](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/326a054dba7e) | 4.1K | 1 |
| 8 | [First video game you remember](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/33447c2cfcc7) | 2.7K | 1 |
| 9 | [Word search omens for the year](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d991613384ee) | 762 | 1 |
| 10 | [Possible bomb cyclone threatens East Coast](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8f9ceb9b74da) | 2.8K | 1 |


Last run: 2026-12-28T15:29:57.729Z, 8 datasets, 46 API credits.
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
