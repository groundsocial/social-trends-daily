# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--22-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-21-2a78d6)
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
_Snapshot from 2026-12-22 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [new england patriots vs kansas city chiefs](https://trends.google.com/trends/explore?q=new%20england%20patriots%20vs%20kansas%20city%20chiefs&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [trump accounts](https://trends.google.com/trends/explore?q=trump%20accounts&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [kevin durant](https://trends.google.com/trends/explore?q=kevin%20durant&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [weather](https://trends.google.com/trends/explore?q=weather&geo=US&date=now%201-d) | 200K | 3 |
| 5 | [richard portnow](https://trends.google.com/trends/explore?q=richard%20portnow&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [pacers vs lakers](https://trends.google.com/trends/explore?q=pacers%20vs%20lakers&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [lauren boebert](https://trends.google.com/trends/explore?q=lauren%20boebert&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [knicks vs cavaliers](https://trends.google.com/trends/explore?q=knicks%20vs%20cavaliers&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [bucks vs spurs](https://trends.google.com/trends/explore?q=bucks%20vs%20spurs&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [76ers vs hornets](https://trends.google.com/trends/explore?q=76ers%20vs%20hornets&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA) | 2.5K | 1 |
| 2 | [google/GNM](https://github.com/google/GNM) | 2.3K | 4 |
| 3 | [deepseek-ai/3FS](https://github.com/deepseek-ai/3FS) | 568 | 2 |
| 4 | [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer) | 457 | 1 |
| 5 | [google/skills](https://github.com/google/skills) | 109 | 1 |
| 6 | [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 826 | 4 |
| 7 | [HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading) | 829 | 4 |
| 8 | [NVIDIA/garak](https://github.com/NVIDIA/garak) | 1K | 2 |
| 9 | [google-research/harness2](https://github.com/google-research/harness2) | 516 | 1 |
| 10 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 55 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [FINALLY showing you guys how I’m able to optimize my time at home 😆 The combin…](https://www.tiktok.com/@gabbyygonz/video/7716631251943197982) | 50.9M | 1 |
| 2 | [#Ad Proud of where I am and excited for what's next with Wegovy®. #WegovyPartner](https://www.tiktok.com/@djkhaled/video/7707300670386261262) | 43.5M | 7 |
| 3 | [#GooglePartner Introducing… the Meeting Countdown Clock! I programmed this bc I…](https://www.tiktok.com/@karenxcheng/video/7708826208959466765) | 40.8M | 4 |
| 4 | [Samir's must-haves on set: seaweed snacks, protein bars and an energy drink. We…](https://www.tiktok.com/@colinandsamir/video/7714851495564414222) | 38.8M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [som original - ZERO BeamNG](https://www.tiktok.com/music/sound-7709309291585063701) | 112.6M | 1 |
| 2 | [Forever (Single Version) - The Little Dippers](https://www.tiktok.com/music/sound-6701997149992798210) | 111.3M | 4 |
| 3 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 104.6M | 4 |
| 4 | [original sound - 🫵🏻 🫪](https://www.tiktok.com/music/sound-7698625991514262293) | 82.5M | 4 |
| 5 | [I don't need a village - KARISSA BETH](https://www.tiktok.com/music/sound-7694499647231346740) | 37.1M | 2 |
| 6 | [origineel geluid - Kevin De Bruyne](https://www.tiktok.com/music/sound-7696940019265309462) | 36.3M | 1 |
| 7 | [original sound - Overtime](https://www.tiktok.com/music/sound-7703471649126992653) | 33.3M | 1 |
| 8 | [original sound - Shan Da baddest](https://www.tiktok.com/music/sound-7655778593868172062) | 28.7M | 1 |
| 9 | [sonido original - 🇪🇸🇸🇪🌗🇬🇶](https://www.tiktok.com/music/sound-7696598444052728598) | 23.4M | 1 |
| 10 | [original sound - hyunn ☆★](https://www.tiktok.com/music/sound-7677234221257165569) | 23.2M | 4 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 3.5M | 5 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 20M | 13 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.2M | 20 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.7M | 21 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.6M | 21 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 660K | 21 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 829K | 21 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 362K | 21 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 529K | 21 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 21 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 21 |
| 2 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 21 |
| 3 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 21 |
| 4 | [Sleigh Ride - The Ronettes](https://music.apple.com/us/album/sleigh-ride/336036941?i=336037282) | 21 |
| 5 | [Rockin' Around the Christmas Tree (Single) - Brenda Lee](https://music.apple.com/us/album/rockin-around-the-christmas-tree-single/1444032014?i=1444032015) | 21 |
| 6 | [Rudolph the Red-Nosed Reindeer - Gene Autry](https://music.apple.com/us/album/rudolph-the-red-nosed-reindeer/200299213?i=200299291) | 17 |
| 7 | [The Christmas Song (Merry Christmas to You) - Nat "King" Cole](https://music.apple.com/us/album/the-christmas-song-merry-christmas-to-you/1435551048?i=1435551062) | 21 |
| 8 | [Let It Snow! Let It Snow! Let It Snow! - Dean Martin](https://music.apple.com/us/album/let-it-snow-let-it-snow-let-it-snow/1440830105?i=1440830243) | 21 |
| 9 | [It's the Most Wonderful Time of the Year - Andy Williams](https://music.apple.com/us/album/its-the-most-wonderful-time-of-the-year/171434474?i=171434594) | 21 |
| 10 | [Like It's Christmas - Jonas Brothers](https://music.apple.com/us/album/like-its-christmas/1485796557?i=1485796558) | 21 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Claude won't finish an XSS audit on my own website without “Defense Access”](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27) | 964 | 1 |
| 2 | [Ask HN: Any way we could have an additional, non-AI frontpage?](https://news.ycombinator.com/item?id=51004044) | 552 | 1 |
| 3 | ["I can't give you that tokenizer"](https://claude.ai/share/0d902ed2-54a7-4197-9558-4317fb8ca8b1) | 2.4K | 1 |
| 4 | [Bosch launches official heat pump APIs for local and remote access](https://developer.bosch-homecomfortgroup.com/) | 55 | 1 |
| 5 | [DeepSeek prices may be causing Anthropic to influence government regulations](https://mutable.cc/blog/deepseek-is-crushing-anthropic/) | 844 | 1 |
| 6 | [Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash) | 721 | 1 |
| 7 | [Ask HN: Where did you move to from Claude Code](https://news.ycombinator.com/item?id=51002896) | 592 | 1 |
| 8 | [I'm canceling my Anthropic Max subscription](https://news.ycombinator.com/item?id=51002983) | 650 | 1 |
| 9 | [A Language Model Built by Hand](https://www.vals.ai/research/hand-built-language-model) | 25 | 1 |
| 10 | [Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | 1.2K | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [thank god opus 5.6 stopped my "compute multiplier"](https://www.reddit.com/r/LocalLLaMA/comments/1yqiaew/thank_god_opus_56_stopped_my_compute_multiplier/) | 1.2K | 1 |
| 2 | [Even more reasons for open weights models to succeed](https://www.reddit.com/r/LocalLLaMA/comments/1yqg92t/even_more_reasons_for_open_weights_models_to/) | 864 | 1 |
| 3 | [Mistral 5 flash dangerously close to Fable 5 on Agent Arena. Beats kimi k3.1 an…](https://www.reddit.com/r/LocalLLaMA/comments/1yqd2p9/mistral_5_flash_dangerously_close_to_fable_5_on/) | 653 | 1 |
| 4 | [Meet Kimi K3.2 Flash - Model weights to be released in coming weeks](https://www.reddit.com/r/LocalLLaMA/comments/1yqp7uh/meet_kimi_k32_flash_model_weights_to_be_released/) | 581 | 1 |
| 5 | [Guide: Running Muse Glimmer 1.5 30B (Offical INT4) at 154 tok/s on an RTX 3060 …](https://www.reddit.com/r/LocalLLaMA/comments/1yqca8r/guide_running_muse_glimmer_15_30b_offical_int4_at/) | 438 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Git 2.98.0 released](https://www.reddit.com/r/programming/comments/1yqjtlk/git_2980_released/) | 204 | 1 |
| 2 | [Bun 1.5 compiles TypeScript and JavaScript to machine code ahead of time](https://www.reddit.com/r/programming/comments/1yq8akm/bun_15_compiles_typescript_and_javascript_to/) | 137 | 1 |
| 3 | [Programming for Microsoft Palladium (23 years too late)](https://www.reddit.com/r/programming/comments/1yqkpem/programming_for_microsoft_palladium_23_years_too/) | 39 | 1 |
| 4 | [Serving Lyft's peak geocoding traffic on 16 vCPUs](https://www.reddit.com/r/programming/comments/1yq89xh/serving_lyfts_peak_geocoding_traffic_on_16_vcpus/) | 23 | 1 |
| 5 | [How to Play Politics](https://www.reddit.com/r/programming/comments/1yqxa2n/how_to_play_politics/) | 9 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Kushner gives Europe Russia ultimatum](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/00a0b9052a76) | 1.7K | 1 |
| 2 | [YouTube blocks Verge AI video promotion](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/925f47362996) | 783 | 1 |
| 3 | [Trump humanitarian headquarters sale](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/58c4c8c65754) | 2.9K | 1 |
| 4 | [OpenAI and Anthropic sell early model access](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/218ea6ec52e9) | 317 | 1 |
| 5 | [Winter storms threaten holiday travel](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8f9ceb9b74da) | 369 | 1 |
| 6 | [House AI chip export vote](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0c78a4450b32) | 915 | 1 |
| 7 | [ICE detention and deaths](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/982fdcf765dc) | 968 | 1 |
| 8 | [Best films of 2026 lists](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5333a6d72ec4) | 1.7K | 1 |
| 9 | [Musk donates to Trump accounts](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4487d3c5d37e) | 2.8K | 1 |
| 10 | [Boreen daily trivia game scores](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/70e0b852b1cd) | 1.6K | 1 |


Last run: 2026-12-22T13:26:06.546Z, 8 datasets, 46 API credits.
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
