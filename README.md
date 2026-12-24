# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--24-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-23-2a78d6)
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
_Snapshot from 2026-12-24 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [weather](https://trends.google.com/trends/explore?q=weather&geo=US&date=now%201-d) | 500K | 4 |
| 2 | [walmart hours christmas eve](https://trends.google.com/trends/explore?q=walmart%20hours%20christmas%20eve&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [nuggets vs lakers](https://trends.google.com/trends/explore?q=nuggets%20vs%20lakers&geo=US&date=now%201-d) | 100K | 1 |
| 4 | [warriors vs clippers](https://trends.google.com/trends/explore?q=warriors%20vs%20clippers&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [spurs vs nets](https://trends.google.com/trends/explore?q=spurs%20vs%20nets&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [rockets vs 76ers](https://trends.google.com/trends/explore?q=rockets%20vs%2076ers&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [trail blazers vs celtics](https://trends.google.com/trends/explore?q=trail%20blazers%20vs%20celtics&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [werwulf](https://trends.google.com/trends/explore?q=werwulf&geo=US&date=now%201-d) | 100K | 2 |
| 9 | [al-ahli vs al-nassr](https://trends.google.com/trends/explore?q=al-ahli%20vs%20al-nassr&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [2027 prime-time tv lineup changes](https://trends.google.com/trends/explore?q=2027%20prime-time%20tv%20lineup%20changes&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 1.3K | 3 |
| 2 | [google-gemini/demolab](https://github.com/google-gemini/demolab) | 550 | 1 |
| 3 | [google/skills](https://github.com/google/skills) | 265 | 3 |
| 4 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 1.7K | 3 |
| 5 | [earendil-works/pi](https://github.com/earendil-works/pi) | 424 | 3 |
| 6 | [stablyai/orca](https://github.com/stablyai/orca) | 3K | 1 |
| 7 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 851 | 2 |
| 8 | [f/prompts.chat](https://github.com/f/prompts.chat) | 146 | 1 |
| 9 | [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam) | 447 | 3 |
| 10 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 440 | 3 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 42.9M | 9 |
| 2 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 30M | 19 |
| 3 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 24.9M | 2 |
| 4 | [Don’t let Monday ruin your Monday night @DiGiorno #DigiornoPartner](https://www.tiktok.com/@whathappenedln/video/7711475295164894478) | 21.1M | 2 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [I don't need a village - KARISSA BETH](https://www.tiktok.com/music/sound-7694499647231346740) | 37.5M | 4 |
| 2 | [الصوت الأصلي - لهف](https://www.tiktok.com/music/sound-7499928193093094161) | 20.3M | 3 |
| 3 | [Dimensions - Arcade Fire & Owen Pallett](https://www.tiktok.com/music/sound-6927680911139932161) | 19.8M | 2 |
| 4 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12M | 5 |
| 5 | [original sound - Nicholas Bowling](https://www.tiktok.com/music/sound-7721038386001152798) | 11M | 3 |
| 6 | [original sound - Changing Edit](https://www.tiktok.com/music/sound-7700651537525426957) | 10.4M | 4 |
| 7 | [original sound - Premzy](https://www.tiktok.com/music/sound-7675711147873438496) | 7.1M | 3 |
| 8 | [原創音樂 - Lev Lyon337](https://www.tiktok.com/music/sound-7701300766530669342) | 6.6M | 5 |
| 9 | [Classic classical gymnopedie solo piano(1034554) - Lyrebirds music](https://www.tiktok.com/music/sound-6974451099088455681) | 4.9M | 3 |
| 10 | [original sound - Uinsgueg882](https://www.tiktok.com/music/sound-7710193900178148109) | 3.9M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.6M | 7 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 21M | 15 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.3M | 22 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.7M | 23 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.7M | 23 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 664K | 23 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 835K | 23 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 371K | 23 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 537K | 23 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 23 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 23 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 23 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 23 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 23 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 23 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 19 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 23 |
| 8 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 23 |
| 9 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 23 |
| 10 | [Last Christmas (Single Version) - Wham!](https://music.apple.com/us/album/last-christmas-single-version/202117886?i=202117984) | 23 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Judge Bans Meta Glasses Effective Immediately in the Netherlands](https://www.thefirewall.eu/en/articles/offlimits-en-the-firewall-winnen-kort-geding-rechter-verbiedt-meta-bril-per-direct) | 275 | 1 |
| 2 | [Meta Glasses Banned in the Netherlands](https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBAMS:2026:12602) | 190 | 1 |
| 3 | [Jensen Huang says Nvidia will now be a frontier AI model company](https://vectorwire.ai/article/jensen-huang-says-nvidia-will-now-be-a-frontier-ai-model-company-9abdda) | 225 | 1 |
| 4 | [Neutrino-2: Frontier 26B Reasoning in 4.8 GB](https://www.fermionresearch.com/research/neutrino-2/) | 461 | 1 |
| 5 | [Show HN: I rebuilt 5.3 km of the Berlin Wall in 3D, with its 1984 graffiti](https://mackgrenfell.com/berlin-wall) | 49 | 1 |
| 6 | [New technology can diagnose four deadly diseases in an hour with little blood](https://conductorshare.nd.edu/news/new-technology-can-diagnose-four-deadly-diseases-in-an-hour/) | 60 | 1 |
| 7 | [Samsung moves SmartThings API access behind paywall](https://community.smartthings.com/t/changes-to-the-smartthings-integration-for-home-assistant-what-s-happening-and-what-you-need-to-do/311942) | 114 | 1 |
| 8 | [Shellvetica](https://eieio.games/shellvetica/) | 1.2K | 1 |
| 9 | [Dutch court orders Meta to halt sales of smart glasses in the Netherlands](https://www.reuters.com/world/dutch-court-orders-meta-halt-sales-smart-glasses-netherlands-2026-12-24/) | 123 | 1 |
| 10 | [Sale of Meta glasses banned in the Netherlands](https://www.rechtspraak.nl/organisatie-en-contact/organisatie/rechtbanken/rechtbank-amsterdam/nieuws/2027/12/verkoop-meta-bril-in-nederland-verboden) | 22 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [zai-org/GLM-5.4 · Hugging Face](https://www.reddit.com/r/LocalLLaMA/comments/1yru5lo/zaiorgglm54_hugging_face/) | 1.2K | 1 |
| 2 | [Huang: Nvidia Will Now Be a Frontier AI Model Company](https://www.reddit.com/r/LocalLLaMA/comments/1ysi35q/huang_nvidia_will_now_be_a_frontier_ai_model/) | 703 | 1 |
| 3 | [Daughter (OpenAI EIM1) 639k parameters, from the Chinese lesbian polycule weddi…](https://www.reddit.com/r/LocalLLaMA/comments/1ysc880/daughter_openai_eim1_639k_parameters_from_the/) | 664 | 1 |
| 4 | [tencent/Hy4.1-flash · Hugging Face](https://www.reddit.com/r/LocalLLaMA/comments/1ysct4r/tencenthy41flash_hugging_face/) | 635 | 1 |
| 5 | [Open-source ASIC design for GPT-OSS 20B (MXFP4 MoE): ~10k tok/s single-stream a…](https://www.reddit.com/r/LocalLLaMA/comments/1yru76h/opensource_asic_design_for_gptoss_20b_mxfp4_moe/) | 552 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [How Postgres Gets Built and Released](https://www.reddit.com/r/programming/comments/1ys0u3n/how_postgres_gets_built_and_released/) | 76 | 1 |
| 2 | [History of lambda syntax](https://www.reddit.com/r/programming/comments/1yscqgx/history_of_lambda_syntax/) | 39 | 1 |
| 3 | [I sent a video to your iPhone lock screen (by chaining 3 hacks)](https://www.reddit.com/r/programming/comments/1ysi1se/i_sent_a_video_to_your_iphone_lock_screen_by/) | 3 | 1 |
| 4 | [Beating optimized CUDA by 18% with ordinary Rust](https://www.reddit.com/r/programming/comments/1yshwf2/beating_optimized_cuda_by_18_with_ordinary_rust/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Meta glasses Dutch court case](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/13a8a53c4548) | 212 | 1 |
| 2 | [Realistic AI videos blur reality](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f5528a849c76) | 1.5K | 1 |
| 3 | [Ukraine-Russia Christmas ceasefire begins](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a1ded0ec886) | 196 | 1 |
| 4 | [SpaceX restricted Starlink in Ukraine](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c41b5b47a455) | 1.3K | 1 |
| 5 | [Investigation into Trump's crypto funds](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/577aeab175b1) | 2.4K | 1 |
| 6 | [Clint Eastwood dies at 96](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b6b9a0226712) | 11.1K | 1 |
| 7 | [US weighs strikes on Cuba](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6434cd461d97) | 3.9K | 1 |
| 8 | [Christmas storm disrupts holiday travel](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8f9ceb9b74da) | 1.4K | 1 |
| 9 | [Ancient demon head at Heathrow](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/368373a82060) | 608 | 1 |
| 10 | [Russo brothers' remarks about fans](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c1737bbacc1a) | 3K | 1 |


Last run: 2026-12-24T13:11:14.334Z, 8 datasets, 46 API credits.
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
