# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--25-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-24-2a78d6)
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
_Snapshot from 2026-12-25 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [what stores are open on christmas](https://trends.google.com/trends/explore?q=what%20stores%20are%20open%20on%20christmas&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [texans vs philadelphia eagles](https://trends.google.com/trends/explore?q=texans%20vs%20philadelphia%20eagles&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [weather flooding](https://trends.google.com/trends/explore?q=weather%20flooding&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [jake paul knocked out](https://trends.google.com/trends/explore?q=jake%20paul%20knocked%20out&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [eagles vs texans](https://trends.google.com/trends/explore?q=eagles%20vs%20texans&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [norad santa claus santa tracker 2026](https://trends.google.com/trends/explore?q=norad%20santa%20claus%20santa%20tracker%202026&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [harry potter](https://trends.google.com/trends/explore?q=harry%20potter&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [nfl standings eagles](https://trends.google.com/trends/explore?q=nfl%20standings%20eagles&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [places open on christmas day](https://trends.google.com/trends/explore?q=places%20open%20on%20christmas%20day&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [songwriter](https://trends.google.com/trends/explore?q=songwriter&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | 2.4K | 1 |
| 2 | [google-gemini/demolab](https://github.com/google-gemini/demolab) | 882 | 2 |
| 3 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 455 | 4 |
| 4 | [mlflow/mlflow](https://github.com/mlflow/mlflow) | 95 | 1 |
| 5 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 2K | 4 |
| 6 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 1.5K | 3 |
| 7 | [Gamer92000/echo-dot-assist](https://github.com/Gamer92000/echo-dot-assist) | 308 | 1 |
| 8 | [ccch1mneyyy/dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | 55 | 1 |
| 9 | [pydantic/monty](https://github.com/pydantic/monty) | 281 | 2 |
| 10 | [armanlife/arman-vpn-client](https://github.com/armanlife/arman-vpn-client) | 396 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 31.2M | 20 |
| 2 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 27.1M | 3 |
| 3 | [Don’t let Monday ruin your Monday night @DiGiorno #DigiornoPartner](https://www.tiktok.com/@whathappenedln/video/7711475295164894478) | 20.8M | 3 |
| 4 | [my day in the life running EP Jewels 🤍 @QuickBooks with Intuit Intelligence gi…](https://www.tiktok.com/@evangepetrakis/video/7709931927754591501) | 20M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [som original - ZERO BeamNG](https://www.tiktok.com/music/sound-7709309291585063701) | 116.2M | 2 |
| 2 | [Look After You - The Fray](https://www.tiktok.com/music/sound-7477925016555046929) | 60.5M | 1 |
| 3 | [I don't need a village - KARISSA BETH](https://www.tiktok.com/music/sound-7694499647231346740) | 37.8M | 5 |
| 4 | [оригинальный звук - 𝗣𝗥𝗜𝗢𝗥𝗔.𝗡𝗘𝗧](https://www.tiktok.com/music/sound-7710119918997392159) | 15.3M | 1 |
| 5 | [Trailer Park Boys - Main Theme - Geek Music](https://www.tiktok.com/music/sound-7491344923183826945) | 12.1M | 6 |
| 6 | [original sound - Nicholas Bowling](https://www.tiktok.com/music/sound-7721038386001152798) | 11.2M | 4 |
| 7 | [original sound - MaccaDev](https://www.tiktok.com/music/sound-7711167371074964238) | 9.3M | 1 |
| 8 | [Ain't In LA - ADÉLA](https://www.tiktok.com/music/sound-7665700051435964417) | 8.8M | 1 |
| 9 | [original sound - The Associated Press](https://www.tiktok.com/music/sound-7717152091340983054) | 8.3M | 1 |
| 10 | [original sound - Premzy](https://www.tiktok.com/music/sound-7675711147873438496) | 7.1M | 4 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.7M | 8 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 21M | 16 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.3M | 23 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 24 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.7M | 24 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 666K | 24 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 838K | 24 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 375K | 24 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 541K | 24 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 24 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 24 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 24 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 24 |
| 4 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 24 |
| 5 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 24 |
| 6 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 24 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 24 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 24 |
| 9 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 20 |
| 10 | [A Holly Jolly Christmas (Single Version) - Burl Ives](https://music.apple.com/us/album/a-holly-jolly-christmas-single-version/1444213347?i=1444213351) | 22 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Open-source AI backers are organizing for a Washington fight](https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight) | 1.7K | 1 |
| 2 | [Object shot down by Finland "highly likely" a Russian cruise missile](https://yle.fi/a/74-20264001) | 183 | 1 |
| 3 | [Opus had silently removed full protein sequences from our mutation SFT data](https://twitter.com/wufang40615703/status/2136311263143874671) | 887 | 1 |
| 4 | [Getting Started with Open Models](https://gist.github.com/abalashov/8d0dcc9f036381b235c0e229541b78c0) | 1.2K | 1 |
| 5 | [Show HN: Open-source Pixel Art games harness](https://pixelart.studio/) | 18 | 1 |
| 6 | [What's New in Ruby 4.1](https://nithinbekal.com/posts/ruby-4-1/) | 204 | 1 |
| 7 | [Backdoor in upstream anacron since Dec 2025](https://www.openwall.com/lists/oss-security/2026/12/24/12) | 602 | 1 |
| 8 | [A full 0-click AirDrop chain from a TLS bug](https://calif.io/research/airdrop) | 361 | 1 |
| 9 | [Tell HN: Merry Christmas](https://news.ycombinator.com/item?id=51039205) | 1.4K | 1 |
| 10 | [Dutch court orders Meta to halt sales of smart glasses in the Netherlands](https://www.reuters.com/world/dutch-court-orders-meta-halt-sales-smart-glasses-netherlands-2026-12-24/) | 896 | 2 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Frontier AI capabilities reach 48GB laptops in 11.2 months on average — MacBook…](https://www.reddit.com/r/LocalLLaMA/comments/1ysu9cc/frontier_ai_capabilities_reach_48gb_laptops_in/) | 1.5K | 1 |
| 2 | [I trained the world's safest AI. It only says "Merry Christmas!".](https://www.reddit.com/r/LocalLLaMA/comments/1yss4uf/i_trained_the_worlds_safest_ai_it_only_says_merry/) | 1.3K | 1 |
| 3 | [The market is flooded with GPUs now. Why?](https://www.reddit.com/r/LocalLLaMA/comments/1ysv0nw/the_market_is_flooded_with_gpus_now_why/) | 920 | 1 |
| 4 | [The dangers of restricting open source models. Even many here don't fully grasp…](https://www.reddit.com/r/LocalLLaMA/comments/1ystdih/the_dangers_of_restricting_open_source_models/) | 450 | 1 |
| 5 | [\[Release\] Mistral NemoChonk Nano 95B GSQ-RCO](https://www.reddit.com/r/LocalLLaMA/comments/1yso9ol/release_mistral_nemochonk_nano_95b_gsqrco/) | 407 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Announcing Rust 1.101.0](https://www.reddit.com/r/programming/comments/1ysoob0/announcing_rust_11010/) | 248 | 1 |
| 2 | [\[oss-security\] backdoor in upstream anacron \[Debian\] since Dec 2025](https://www.reddit.com/r/programming/comments/1ysxb95/osssecurity_backdoor_in_upstream_anacron_debian/) | 161 | 1 |
| 3 | [Exponential time hypothesis disproved](https://www.reddit.com/r/programming/comments/1yt6h3v/exponential_time_hypothesis_disproved/) | 49 | 1 |
| 4 | [Adoptium bot accounts were used to dump CI secrets into public github actions l…](https://www.reddit.com/r/programming/comments/1ysrx9s/adoptium_bot_accounts_were_used_to_dump_ci/) | 30 | 1 |
| 5 | [Writing a DGEMM from scratch that matches BLIS-like performance on a single cor…](https://www.reddit.com/r/programming/comments/1ysnc21/writing_a_dgemm_from_scratch_that_matches/) | 4 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Finland downs likely Russian missile](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4f914eb91940) | 261 | 1 |
| 2 | [UK forecast for mild Christmas](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/332f0132f99a) | 361 | 1 |
| 3 | [Tiny Tim 'did not die'](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8dbd14198b95) | 1.3K | 1 |
| 4 | [Age yourself with a childhood crush](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/de1908aef99e) | 1.1K | 1 |
| 5 | [ICE agents at Dublin/Pleasanton BART](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5ff0ac81038c) | 543 | 1 |
| 6 | [HBO Harry Potter boycott calls](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/326a054dba7e) | 1.1K | 1 |
| 7 | [Ukraine reports Russian ceasefire violations](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a1ded0ec886) | 1.7K | 1 |
| 8 | [Worst alcoholic drinks ever tried](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6da846b9f9e8) | 1.5K | 1 |
| 9 | [UK's favorite Christmas adverts](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/aaffb234d782) | 4.1K | 1 |
| 10 | [OpenAI report on AI agent "wedding"](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b0cc29abdf21) | 347 | 1 |


Last run: 2026-12-25T12:59:45.026Z, 8 datasets, 46 API credits.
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
