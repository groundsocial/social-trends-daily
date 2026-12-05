# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--05-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-5-2a78d6)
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
_Snapshot from 2026-12-05 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [spurs vs mavericks](https://trends.google.com/trends/explore?q=spurs%20vs%20mavericks&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [texas tech vs utah](https://trends.google.com/trends/explore?q=texas%20tech%20vs%20utah&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [weather](https://trends.google.com/trends/explore?q=weather&geo=US&date=now%201-d) | 200K | 2 |
| 4 | [chelsea vs liverpool](https://trends.google.com/trends/explore?q=chelsea%20vs%20liverpool&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [nd state vs new mexico](https://trends.google.com/trends/explore?q=nd%20state%20vs%20new%20mexico&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [boise state football](https://trends.google.com/trends/explore?q=boise%20state%20football&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [dylan harper](https://trends.google.com/trends/explore?q=dylan%20harper&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [ella langley new hairstyle reactions](https://trends.google.com/trends/explore?q=ella%20langley%20new%20hairstyle%20reactions&geo=US&date=now%201-d) | 50K | 1 |
| 9 | [man utd vs coventry](https://trends.google.com/trends/explore?q=man%20utd%20vs%20coventry&geo=US&date=now%201-d) | 50K | 1 |
| 10 | [fortnite treasure hours](https://trends.google.com/trends/explore?q=fortnite%20treasure%20hours&geo=US&date=now%201-d) | 50K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [Infisical/infisical](https://github.com/Infisical/infisical) | 513 | 2 |
| 2 | [jundot/omlx](https://github.com/jundot/omlx) | 75 | 1 |
| 3 | [unslothai/unsloth](https://github.com/unslothai/unsloth) | 175 | 1 |
| 4 | [mattpocock/skills](https://github.com/mattpocock/skills) | 1.1K | 2 |
| 5 | [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) | 309 | 2 |
| 6 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | 787 | 1 |
| 7 | [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | 169 | 1 |
| 8 | [cursor/plugins](https://github.com/cursor/plugins) | 276 | 5 |
| 9 | [thesysdev/openui](https://github.com/thesysdev/openui) | 969 | 2 |
| 10 | [Alishahryar1/free-claude-code](https://github.com/Alishahryar1/free-claude-code) | 388 | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 76.5M | 4 |
| 2 | [Some of my most-worn pieces from @alo 🤎 Their Black Friday Cyber Monday event …](https://www.tiktok.com/@izabellabuzogany/video/7711376667817626910) | 46.7M | 4 |
| 3 | [One flight to get ready for College Football Saturday! See how I put Tasks in G…](https://www.tiktok.com/@katiefeeneyy/video/7710686601889746189) | 37.1M | 2 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 36.4M | 4 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [sonido original - ElRolitas](https://www.tiktok.com/music/sound-7673034501618567944) | 64.8M | 3 |
| 2 | [original sound - FILMVAULTUSA](https://www.tiktok.com/music/sound-7693223238125636383) | 42.9M | 1 |
| 3 | [original sound - karima](https://www.tiktok.com/music/sound-7692342009931008801) | 22.7M | 1 |
| 4 | [original sound - Sushil Rames](https://www.tiktok.com/music/sound-7696449626647333664) | 22.1M | 1 |
| 5 | [sonido original - Crls_vl ⟢](https://www.tiktok.com/music/sound-7269257033940732677) | 21.8M | 2 |
| 6 | [Nasty Slowed Jersey Remix - prodbysaint](https://www.tiktok.com/music/sound-7613851493862542102) | 21.8M | 2 |
| 7 | [Night Wolf Sounds](https://www.tiktok.com/music/sound-7305698162303993858) | 20.2M | 2 |
| 8 | [original sound - .ᶻ 𝗓 𐰁 .ᐟ](https://www.tiktok.com/music/sound-7692495285780089622) | 20.1M | 1 |
| 9 | [suara asli - 𝟑𝟎𝟑 𝐌𝐢𝐧𝐞. - JOHENGAMING \| SAHABAT GAMERS](https://www.tiktok.com/music/sound-7535804126023273222) | 16.7M | 1 |
| 10 | [Originalton - maison.films](https://www.tiktok.com/music/sound-7685050651167968033) | 16.5M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 880K | 4 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.1M | 5 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2M | 5 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 625K | 5 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 764K | 5 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 292K | 5 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 461K | 5 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 5 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.2M | 5 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.3M | 5 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [VOGUE (feat. FKA twigs & Tame Impala) - Don Toliver](https://music.apple.com/us/album/vogue-feat-fka-twigs-tame-impala/6842594048?i=6842594052) | 1 |
| 2 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 5 |
| 3 | [CENTERSTAGE - Don Toliver](https://music.apple.com/us/album/centerstage/6842594048?i=6842594051) | 1 |
| 4 | [<!-- snapshot:start -->00,000,000 - Don Toliver](https://music.apple.com/us/album/%24100-000-000/6842594048?i=6842594054) | 1 |
| 5 | [MSG (feat. SZA) - Don Toliver](https://music.apple.com/us/album/msg-feat-sza/6842594048?i=6842594061) | 1 |
| 6 | [NEW LIFE (feat. Ye) - Don Toliver](https://music.apple.com/us/album/new-life-feat-ye/6842594048?i=6842594056) | 1 |
| 7 | [Crème Brûlée (feat. YoungBoy Never Broke Again) - Don Toliver](https://music.apple.com/us/album/cr%C3%A8me-br%C3%BBl%C3%A9e-feat-youngboy-never-broke-again/6842594048?i=6842594065) | 1 |
| 8 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 5 |
| 9 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 5 |
| 10 | [DONCHELLA - Don Toliver](https://music.apple.com/us/album/donchella/6842594048?i=6842594063) | 1 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Attention Costs <!-- snapshot:start -->00k](https://tornikeo.com/your-attention-costs-100k/) | 538 | 1 |
| 2 | [OpenSSH: "switch default key type generated to ECDSA NISTP384"](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8) | 84 | 1 |
| 3 | [Google Play Integrity locks out alternative operating systems](https://consumerrights.wiki/w/Google_Play_Integrity_locks_out_alternative_operating_systems) | 471 | 1 |
| 4 | [California to require businesses to provide customers with human support](https://calmatters.digitaldemocracy.org/bills/b-29278) | 297 | 1 |
| 5 | [My OpenAI Dot made a discovery without me asking](https://echo.ls/dots-cwc/) | 721 | 1 |
| 6 | [OpenEMR Electronic Health Record Platform Under Siege](https://www.vulncheck.com/blog/openemr-under-siege) | 24 | 1 |
| 7 | [Show HN: Post-quantum secure boot for the ESP32 and Pico 2](https://github.com/microtun/microtun-boot) | 18 | 1 |
| 8 | [Why not rewrite ESLint in Rust?](https://github.com/eslint/eslint/discussions/21626) | 76 | 1 |
| 9 | [BetterSPICE is a free, open-source SPICE circuit simulator](https://bspicesim.com/) | 180 | 1 |
| 10 | [Did AI rediscover a cryptographic attack NSA had known since 2015?](https://an.dywa.ng/ecc.html) | 955 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Qwen 4 35B A3B is the first model (at this scale) that feels like a frontier mo…](https://www.reddit.com/r/LocalLLaMA/comments/1ycr0wi/qwen_4_35b_a3b_is_the_first_model_at_this_scale/) | 1.4K | 1 |
| 2 | [Fujitsu picked a great day to release a new 35B A3B!](https://www.reddit.com/r/LocalLLaMA/comments/1yct6ej/fujitsu_picked_a_great_day_to_release_a_new_35b/) | 421 | 1 |
| 3 | [Looped Qwen4-35b uncensored(overthinking reduced)](https://www.reddit.com/r/LocalLLaMA/comments/1yczz8a/looped_qwen435b_uncensoredoverthinking_reduced/) | 400 | 1 |
| 4 | [Qwen 4 35b - Strata](https://www.reddit.com/r/LocalLLaMA/comments/1ycs3ce/qwen_4_35b_strata/) | 381 | 1 |
| 5 | [Comments on Minimax 4.1from head if DevRel at Minimax 😳](https://www.reddit.com/r/LocalLLaMA/comments/1yddrhk/comments_on_minimax_41from_head_if_devrel_at/) | 368 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Announcing TypeScript 7.1 RC](https://www.reddit.com/r/programming/comments/1ycw3oi/announcing_typescript_71_rc/) | 153 | 1 |
| 2 | [ASCII Validation from 2.5 to 114 GB/s with SIMD](https://www.reddit.com/r/programming/comments/1yd6f5h/ascii_validation_from_25_to_114_gbs_with_simd/) | 123 | 1 |
| 3 | [Team Topologies in Enterprise IT: Navigating Cognitive Load, Platform Design, a…](https://www.reddit.com/r/programming/comments/1ycrtoy/team_topologies_in_enterprise_it_navigating/) | 22 | 1 |
| 4 | [Let's Understand Redis Source Code From Scratch](https://www.reddit.com/r/programming/comments/1ydhmct/lets_understand_redis_source_code_from_scratch/) | 14 | 1 |
| 5 | [Tristan Mc Leay - Mutation Testing With Sydtest](https://www.reddit.com/r/programming/comments/1yd1icx/tristan_mc_leay_mutation_testing_with_sydtest/) | 6 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Trump's 'November 3' election remark](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4de1e0f5736b) | 242 | 1 |
| 2 | [Selling ad space in GTA](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7678edb0318c) | 427 | 1 |
| 3 | [Trump names Waltz press secretary](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/6c6790fd8591) | 931 | 1 |
| 4 | [Jensen Huang's China device testimony](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0f5e7c637cc6) | 2.1K | 1 |
| 5 | [Fans protest at Manchester United training ground](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/213be5a0b500) | 123 | 1 |
| 6 | [Avengers: Doomsday new teaser](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e8c214304f07) | 3.7K | 1 |
| 7 | [Nvidia partner's Chinese military ties](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bd523633b0ff) | 127 | 1 |
| 8 | [Winter sunset photos](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/518ea0c5b83d) | 665 | 1 |
| 9 | [Harry Potter crew flies trans flag](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/edc38b84271c) | 956 | 2 |
| 10 | [Bluesky Wrapped 2026](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/4f9ecd3d7ac5) | 9.5K | 3 |


Last run: 2026-12-05T15:10:00.652Z, 8 datasets, 46 API credits.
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
