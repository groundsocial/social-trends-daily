# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--06-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-6-2a78d6)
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
_Snapshot from 2026-12-06 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [indiana football](https://trends.google.com/trends/explore?q=indiana%20football&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [wake forest vs miami fl](https://trends.google.com/trends/explore?q=wake%20forest%20vs%20miami%20fl&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [texas georgia](https://trends.google.com/trends/explore?q=texas%20georgia&geo=US&date=now%201-d) | 500K | 1 |
| 4 | [marlyne barrett](https://trends.google.com/trends/explore?q=marlyne%20barrett&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [tornado watch](https://trends.google.com/trends/explore?q=tornado%20watch&geo=US&date=now%201-d) | 200K | 2 |
| 6 | [celtics vs pistons](https://trends.google.com/trends/explore?q=celtics%20vs%20pistons&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [cruz azul - toluca](https://trends.google.com/trends/explore?q=cruz%20azul%20-%20toluca&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [grizzlies vs trail blazers](https://trends.google.com/trends/explore?q=grizzlies%20vs%20trail%20blazers&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [college football georgia standings](https://trends.google.com/trends/explore?q=college%20football%20georgia%20standings&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [barcelona vs celta](https://trends.google.com/trends/explore?q=barcelona%20vs%20celta&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | 1.2K | 2 |
| 2 | [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) | 276 | 3 |
| 3 | [andrewyng/openworker](https://github.com/andrewyng/openworker) | 423 | 2 |
| 4 | [jundot/omlx](https://github.com/jundot/omlx) | 307 | 2 |
| 5 | [Infisical/infisical](https://github.com/Infisical/infisical) | 702 | 3 |
| 6 | [ChromeDevTools/chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 405 | 3 |
| 7 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 756 | 1 |
| 8 | [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | 2.8K | 1 |
| 9 | [unslothai/unsloth](https://github.com/unslothai/unsloth) | 476 | 2 |
| 10 | [thesysdev/openui](https://github.com/thesysdev/openui) | 1.1K | 3 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 77.7M | 5 |
| 2 | [One flight to get ready for College Football Saturday! See how I put Tasks in G…](https://www.tiktok.com/@katiefeeneyy/video/7710686601889746189) | 45.7M | 3 |
| 3 | [#GooglePartner Introducing… the Meeting Countdown Clock! I programmed this bc I…](https://www.tiktok.com/@karenxcheng/video/7708826208959466765) | 44.8M | 1 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 38M | 5 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [Lord Of The Rings: The Shire (Concerning Hobbits) - Geek Music](https://www.tiktok.com/music/sound-6891407381461207042) | 95M | 1 |
| 2 | [original sound - Bloom Wellness](https://www.tiktok.com/music/sound-7528151767163456269) | 86.6M | 1 |
| 3 | [âm thanh gốc - SAM SURVIVAL](https://www.tiktok.com/music/sound-7700168530821466910) | 69.6M | 1 |
| 4 | [original sound - MrBeast](https://www.tiktok.com/music/sound-7697653852216724254) | 25.5M | 1 |
| 5 | [original sound - meistermatt](https://www.tiktok.com/music/sound-7695401196676320014) | 25.4M | 2 |
| 6 | [original sound - skyxl](https://www.tiktok.com/music/sound-7709573360224684833) | 22.3M | 1 |
| 7 | [original sound - realbrosofsimivalley1](https://www.tiktok.com/music/sound-7267020229341973279) | 21.3M | 1 |
| 8 | [original sound - EvadEr](https://www.tiktok.com/music/sound-7705328208777890590) | 19.2M | 1 |
| 9 | [original sound - M A R K O](https://www.tiktok.com/music/sound-7713294421798374166) | 18.4M | 1 |
| 10 | [original sound - Fypmovie🇺🇸](https://www.tiktok.com/music/sound-7694480693074283278) | 15.2M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 910K | 5 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.2M | 6 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.1M | 6 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 627K | 6 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 769K | 6 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 297K | 6 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 465K | 6 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 6 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.3M | 6 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.3M | 6 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 6 |
| 2 | [VOGUE (feat. FKA twigs & Tame Impala) - Don Toliver](https://music.apple.com/us/album/vogue-feat-fka-twigs-tame-impala/6842594048?i=6842594052) | 2 |
| 3 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 6 |
| 4 | [CENTERSTAGE - Don Toliver](https://music.apple.com/us/album/centerstage/6842594048?i=6842594051) | 2 |
| 5 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 6 |
| 6 | [MSG (feat. SZA) - Don Toliver](https://music.apple.com/us/album/msg-feat-sza/6842594048?i=6842594061) | 2 |
| 7 | [<!-- snapshot:start -->00,000,000 - Don Toliver](https://music.apple.com/us/album/%24100-000-000/6842594048?i=6842594054) | 2 |
| 8 | [NEW LIFE (feat. Ye) - Don Toliver](https://music.apple.com/us/album/new-life-feat-ye/6842594048?i=6842594056) | 2 |
| 9 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 6 |
| 10 | [Crème Brûlée (feat. YoungBoy Never Broke Again) - Don Toliver](https://music.apple.com/us/album/cr%C3%A8me-br%C3%BBl%C3%A9e-feat-youngboy-never-broke-again/6842594048?i=6842594065) | 2 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Local models are good enough now](https://www.potluria.com/blog/local-models-are-good-enough-now) | 121 | 1 |
| 2 | [How Hot Are Mitochondria?](https://matthewleighton.substack.com/p/how-hot-are-mitochondria) | 116 | 1 |
| 3 | [OpenSSH adds support for composite ML-DSA 87 / ECDSA p384](https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94) | 297 | 1 |
| 4 | [Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography) | 1.2K | 1 |
| 5 | [MAI Transcribe 2.5: The new frontier of speech recognition](https://microsoft.ai/news/mai-transcribe-2-5/) | 319 | 1 |
| 6 | [Snakes can cartwheel, hilarious new slow-motion footage shows](https://www.sciencefocus.com/news/snakes-cartwheel-footage) | 275 | 1 |
| 7 | [Minisign 2 Is Here](https://00f.net/2026/12/04/minisign2/) | 138 | 1 |
| 8 | [Intel confirms Hyper-Threading flaw in several CPUs](https://tldrdailynews.com/news/technology/technology/intel-confirms-unfixable-hyper-threading-flaw-in-alder-raptor-and-meteor-lake-cpus-blwieqih1m) | 198 | 1 |
| 9 | [An Antikythera Field Trip](https://analogue.press/p/an-antikythera-field-trip) | 12 | 1 |
| 10 | [Gaia unveils two-billion-star map of our galaxy and beyond](https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond) | 254 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [\[Release\] Qwen4 35B A3B GSQ-RCO](https://www.reddit.com/r/LocalLLaMA/comments/1ye58hn/release_qwen4_35b_a3b_gsqrco/) | 624 | 1 |
| 2 | [With the drop of Qwen4, want to remind you all you can Abliterate any model on …](https://www.reddit.com/r/LocalLLaMA/comments/1ydvqin/with_the_drop_of_qwen4_want_to_remind_you_all_you/) | 595 | 1 |
| 3 | [Qwen 4 Is Looped! +18.3 pts on LiveCodeBench, +6.7 pts on AIME, and Zero Regres…](https://www.reddit.com/r/LocalLLaMA/comments/1ydln4h/qwen_4_is_looped_183_pts_on_livecodebench_67_pts/) | 505 | 1 |
| 4 | [AI is very close to being commoditized](https://www.reddit.com/r/LocalLLaMA/comments/1ydzlc0/ai_is_very_close_to_being_commoditized/) | 472 | 1 |
| 5 | [Qwen4-35B-A3B Unbound training is almost complete — it kinda mogs every other u…](https://www.reddit.com/r/LocalLLaMA/comments/1ydtpva/qwen435ba3b_unbound_training_is_almost_complete/) | 425 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [CS Fundamentals are still important](https://www.reddit.com/r/programming/comments/1yea7gk/cs_fundamentals_are_still_important/) | 52 | 1 |
| 2 | [Precision in type system design (or the Option type as an anti-pattern)](https://www.reddit.com/r/programming/comments/1ydldsp/precision_in_type_system_design_or_the_option/) | 43 | 1 |
| 3 | [Embedded Rust from Scratch](https://www.reddit.com/r/programming/comments/1ydtkjb/embedded_rust_from_scratch/) | 6 | 1 |
| 4 | [C++ Dev Reviews Portal Source Code](https://www.reddit.com/r/programming/comments/1ye4yax/c_dev_reviews_portal_source_code/) | 1 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Rick Scott criticizes Canadian healthcare](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/551437ad817d) | 126 | 1 |
| 2 | [Russia's record troop losses in Ukraine](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/0752e68b003c) | 594 | 1 |
| 3 | [Toby Fox's wife and child](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c41cac00dd2e) | 1.7K | 1 |
| 4 | [Avengers: Doomsday crossover meme](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e8c214304f07) | 4.1K | 1 |
| 5 | [NSA urges post-quantum encryption shift](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/9a8d3b89eaf4) | 5.1K | 2 |
| 6 | [Winter sunset photos](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/518ea0c5b83d) | 908 | 2 |
| 7 | [Bird photography](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e91b9e15d194) | 7.3K | 2 |
| 8 | [GTA VI's Jason and Lucia](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/00fbbcfbde85) | 6.3K | 2 |
| 9 | [Rockefeller Center tree lighting](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/bb38da16a219) | 740 | 1 |
| 10 | [AI-generated games flood storefronts](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f84384b2cd5d) | 720 | 1 |


Last run: 2026-12-06T15:10:51.987Z, 8 datasets, 46 API credits.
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
