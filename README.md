# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--29-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-28-2a78d6)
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
_Snapshot from 2026-12-29 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [giants](https://trends.google.com/trends/explore?q=giants&geo=US&date=now%201-d) | 1M | 1 |
| 2 | [julian quiñones](https://trends.google.com/trends/explore?q=julian%20qui%C3%B1ones&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [jj mccarthy](https://trends.google.com/trends/explore?q=jj%20mccarthy&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [zac brown](https://trends.google.com/trends/explore?q=zac%20brown&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [timberwolves vs nuggets](https://trends.google.com/trends/explore?q=timberwolves%20vs%20nuggets&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [warriors vs suns](https://trends.google.com/trends/explore?q=warriors%20vs%20suns&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [cavaliers vs celtics](https://trends.google.com/trends/explore?q=cavaliers%20vs%20celtics&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [julián andrés quiñones](https://trends.google.com/trends/explore?q=juli%C3%A1n%20andr%C3%A9s%20qui%C3%B1ones&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [duke vs arizona](https://trends.google.com/trends/explore?q=duke%20vs%20arizona&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [army vs virginia tech](https://trends.google.com/trends/explore?q=army%20vs%20virginia%20tech&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 2K | 5 |
| 2 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 2.5K | 8 |
| 3 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 1.2K | 4 |
| 4 | [thisnick/agent-wechat](https://github.com/thisnick/agent-wechat) | 1.9K | 2 |
| 5 | [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | 222 | 1 |
| 6 | [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 273 | 1 |
| 7 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 1.7K | 3 |
| 8 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.1K | 8 |
| 9 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 528 | 1 |
| 10 | [HeyPuter/everything](https://github.com/HeyPuter/everything) | 2.4K | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Samir's must-haves on set: seaweed snacks, protein bars and an energy drink. We…](https://www.tiktok.com/@colinandsamir/video/7714851495564414222) | 31.9M | 2 |
| 2 | [#ad Domino’s most underrated items.. do you agree? 🧐 @Domino’s #DominosCreator…](https://www.tiktok.com/@mckennaiseating/video/7719279016473054494) | 31.6M | 1 |
| 3 | [#ad Letting Our Followers Choose Our @Domino’s Orders #dominos #order #dominosc…](https://www.tiktok.com/@jaskam_/video/7719546792345357582) | 29.2M | 1 |
| 4 | [Outfit check, actitud check, confianza check… 💅🏻✨ Porque cuidarme también es …](https://www.tiktok.com/@ximenitalayeeyee/video/7706691351739436301) | 27.6M | 7 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - Untamed Core](https://www.tiktok.com/music/sound-7714285309323660054) | 51.8M | 2 |
| 2 | [original sound - MrBeast](https://www.tiktok.com/music/sound-7697653852216724254) | 27.2M | 3 |
| 3 | [original sound - OfficiallyQ](https://www.tiktok.com/music/sound-7709916929766492959) | 21.3M | 1 |
| 4 | [All I want is #JerseyClub (Slowed) - whyslow & Carpe & Pxrker](https://www.tiktok.com/music/sound-7682713080577657621) | 19.2M | 1 |
| 5 | [Living in the Dark (Evil Larry Version) - Myuu](https://www.tiktok.com/music/sound-7655417722492176385) | 17.5M | 3 |
| 6 | [sonido original - Marshall](https://www.tiktok.com/music/sound-7707496388201073421) | 13.2M | 1 |
| 7 | [original sound - Bun Bun](https://www.tiktok.com/music/sound-7722178880722783007) | 11.8M | 1 |
| 8 | [original sound - The Sun](https://www.tiktok.com/music/sound-7713125649191373601) | 11.6M | 5 |
| 9 | [sonido original - Novelas Diarias](https://www.tiktok.com/music/sound-7723752734293347105) | 10M | 1 |
| 10 | [original sound - Panic! lover 3000🎭🪩](https://www.tiktok.com/music/sound-7711225261987728141) | 9.7M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [vintage vuitton - earfzilla](https://www.youtube.com/watch?v=oR30PyN0CPg) | 4.1M | 12 |
| 2 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 23M | 20 |
| 3 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 1.4M | 27 |
| 4 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.8M | 28 |
| 5 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.9M | 28 |
| 6 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 674K | 28 |
| 7 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 849K | 28 |
| 8 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 393K | 28 |
| 9 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 553K | 28 |
| 10 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.4M | 28 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 26 |
| 2 | [Janice STFU - Drake](https://music.apple.com/us/album/janice-stfu/6769568449?i=6769568596) | 26 |
| 3 | [In A Minute - Lil Baby](https://music.apple.com/us/album/in-a-minute/1648587138?i=1648587330) | 26 |
| 4 | [Freestyle - Lil Baby](https://music.apple.com/us/album/freestyle/1440928174?i=1440929293) | 26 |
| 5 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 19 |
| 6 | [the cure - Olivia Rodrigo](https://music.apple.com/us/album/the-cure/1889992111?i=1889992123) | 21 |
| 7 | [Been By Now - Morgan Wallen](https://music.apple.com/us/album/been-by-now/6792676858?i=6792676860) | 24 |
| 8 | [WAIT FOR U (feat. Drake & Tems) - Future](https://music.apple.com/us/album/wait-for-u-feat-drake-tems/1621119097?i=1621119447) | 26 |
| 9 | [Last Thing You Need - Morgan Wallen](https://music.apple.com/us/album/last-thing-you-need/6812476961?i=6812477290) | 26 |
| 10 | [BbY WOW - KAROL G, Judeline & rusowsky](https://music.apple.com/us/album/bby-wow/6796864741?i=6796864754) | 26 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Sony updates PlayStation privacy policy with AI rules users can't opt out of](https://www.notebookcheck.net/New-PlayStation-Privacy-Policy-lets-Sony-train-AI-on-personal-data-with-no-opt-out.1488073.0.html) | 316 | 1 |
| 2 | [Google says attacker copied Gemini 4 Hydrogen and Carbon code](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) | 46 | 1 |
| 3 | [Claimed Lean Proofs of Langlands Reciprocity, Grand Riemann, etc.](https://github.com/constantterm/gln/tree/main) | 42 | 1 |
| 4 | [Taming Reward Seeking in Inkling 2 Small and Mini](https://thinkingmachines.ai/blog/taming-reward-seeking/) | 60 | 1 |
| 5 | [Those times the US military tried to shoot down the planet Venus](https://news.txst.edu/research-and-innovation/2026/us-military-tried-to-shoot-down-the-planet-venus.html) | 136 | 1 |
| 6 | [Removing a fraud prevention test from Claude](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude) | 900 | 1 |
| 7 | [Langlands reciprocity for GLₙ over number fields and Grand Riemann Hypothesis](https://github.com/constantterm/gln) | 60 | 1 |
| 8 | [Anthropic removes Claude feature that silently scanned your devices](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) | 248 | 1 |
| 9 | [OpenRouter for Uncensored Models](https://openuncensored.com) | 512 | 1 |
| 10 | [The Mind of a DeepSeek Engineer](https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer) | 770 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Yale management professor: American companies must protect ‘open-weight’ AI fro…](https://www.reddit.com/r/LocalLLaMA/comments/1yw158n/yale_management_professor_american_companies_must/) | 1.2K | 1 |
| 2 | [Moore Threads Launches China's Fastest Gaming GPU, MTT S180: 96 GB Memory, 7x F…](https://www.reddit.com/r/LocalLLaMA/comments/1yw9w4i/moore_threads_launches_chinas_fastest_gaming_gpu/) | 884 | 1 |
| 3 | [Yet another reason to run LLMs locally](https://www.reddit.com/r/LocalLLaMA/comments/1yvsts0/yet_another_reason_to_run_llms_locally/) | 836 | 1 |
| 4 | [Introducing Qwen4 Dynamic v3.5 Unsloth GGUFs](https://www.reddit.com/r/LocalLLaMA/comments/1yvptcd/introducing_qwen4_dynamic_v35_unsloth_ggufs/) | 641 | 1 |
| 5 | [Mistral 5 Nano getting tired](https://www.reddit.com/r/LocalLLaMA/comments/1ywc229/mistral_5_nano_getting_tired/) | 592 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [End Of An Era](https://www.reddit.com/r/programming/comments/1yw3ejw/end_of_an_era/) | 870 | 1 |
| 2 | [Insecure RSA Keys in China's Passport-issuing certificates](https://www.reddit.com/r/programming/comments/1yw1lqs/insecure_rsa_keys_in_chinas_passportissuing/) | 27 | 1 |
| 3 | [Scaling Service-to-Service Authorization at Uber](https://www.reddit.com/r/programming/comments/1yvoh4i/scaling_servicetoservice_authorization_at_uber/) | 23 | 1 |
| 4 | [Right to Left Styling 101](https://www.reddit.com/r/programming/comments/1yvpiv2/right_to_left_styling_101/) | 12 | 1 |
| 5 | [Our first year unbothered by leap seconds](https://www.reddit.com/r/programming/comments/1yweyj1/our_first_year_unbothered_by_leap_seconds/) | 7 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Jake Tapper's Cuba drone report](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/3feefda277dd) | 4.1K | 1 |
| 2 | [Netanyahu official residence dispute](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f34ebdde70d6) | 117 | 1 |
| 3 | [New Year's Eve welcomes 2027](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/a9aa481a353f) | 1.7K | 1 |
| 4 | [Neurotype test results](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/2a9f7884144c) | 356 | 1 |
| 5 | [Mark Kelly op-ed on Cuba attack](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0efcf95997a6) | 2.4K | 1 |
| 6 | [UK silence on US actions](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/de7cfcb91802) | 157 | 1 |
| 7 | [J.K. Rowling and the Harry Potter show](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/326a054dba7e) | 4.6K | 1 |
| 8 | [Pope Leo XIV has a dog](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/d7fa3481f057) | 605 | 1 |
| 9 | [Age yourself with a cinema](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4681a2be9b02) | 1.1K | 1 |
| 10 | [Pacific storm hits the West](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/945965bb1f80) | 221 | 1 |


Last run: 2026-12-29T14:29:04.127Z, 8 datasets, 46 API credits.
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
