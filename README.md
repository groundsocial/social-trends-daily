# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--07-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-7-2a78d6)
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
_Snapshot from 2026-12-07 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [dolphins vs broncos](https://trends.google.com/trends/explore?q=dolphins%20vs%20broncos&geo=US&date=now%201-d) | 500K | 1 |
| 2 | [steelers](https://trends.google.com/trends/explore?q=steelers&geo=US&date=now%201-d) | 500K | 1 |
| 3 | [tommy devito](https://trends.google.com/trends/explore?q=tommy%20devito&geo=US&date=now%201-d) | 500K | 2 |
| 4 | [lakers vs thunder](https://trends.google.com/trends/explore?q=lakers%20vs%20thunder&geo=US&date=now%201-d) | 200K | 1 |
| 5 | [jahmyr gibbs injury](https://trends.google.com/trends/explore?q=jahmyr%20gibbs%20injury&geo=US&date=now%201-d) | 200K | 1 |
| 6 | [chivas vs cruz azul](https://trends.google.com/trends/explore?q=chivas%20vs%20cruz%20azul&geo=US&date=now%201-d) | 200K | 1 |
| 7 | [wizards vs knicks](https://trends.google.com/trends/explore?q=wizards%20vs%20knicks&geo=US&date=now%201-d) | 200K | 1 |
| 8 | [kedon slovis](https://trends.google.com/trends/explore?q=kedon%20slovis&geo=US&date=now%201-d) | 200K | 1 |
| 9 | [atlético vs betis](https://trends.google.com/trends/explore?q=atl%C3%A9tico%20vs%20betis&geo=US&date=now%201-d) | 200K | 1 |
| 10 | [texans nfl standings](https://trends.google.com/trends/explore?q=texans%20nfl%20standings&geo=US&date=now%201-d) | 200K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | 1.3K | 2 |
| 2 | [Niko1221/Strata](https://github.com/Niko1221/Strata) | 2.8K | 3 |
| 3 | [bitcoin/bitcoin](https://github.com/bitcoin/bitcoin) | 573 | 4 |
| 4 | [thesysdev/openui](https://github.com/thesysdev/openui) | 1.3K | 4 |
| 5 | [Infisical/infisical](https://github.com/Infisical/infisical) | 582 | 4 |
| 6 | [jesdga95/basalt](https://github.com/jesdga95/basalt) | 304 | 1 |
| 7 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | 1K | 1 |
| 8 | [unslothai/unsloth](https://github.com/unslothai/unsloth) | 483 | 3 |
| 9 | [jundot/omlx](https://github.com/jundot/omlx) | 305 | 3 |
| 10 | [lukasz-madon/awesome-remote-job](https://github.com/lukasz-madon/awesome-remote-job) | 1.1K | 1 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [One flight to get ready for College Football Saturday! See how I put Tasks in G…](https://www.tiktok.com/@katiefeeneyy/video/7710686601889746189) | 86.4M | 4 |
| 2 | [I asked @googlegemini to compare my stats to Jayden Maiava. Tough day for my eg…](https://www.tiktok.com/@brownemax/video/7707810152484818189) | 77.3M | 6 |
| 3 | [#GooglePartner Introducing… the Meeting Countdown Clock! I programmed this bc I…](https://www.tiktok.com/@karenxcheng/video/7708826208959466765) | 53.3M | 2 |
| 4 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 37.9M | 6 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - ⦻.𝖘𝖈𝖆𝖗𝖑𝖞.⦻](https://www.tiktok.com/music/sound-7474155050458172190) | 127.5M | 1 |
| 2 | [Lord Of The Rings: The Shire (Concerning Hobbits) - Geek Music](https://www.tiktok.com/music/sound-6891407381461207042) | 95.2M | 2 |
| 3 | [sonido original - aloneinthecrowd...](https://www.tiktok.com/music/sound-7694370875172195093) | 34.4M | 1 |
| 4 | [original sound - saerijane](https://www.tiktok.com/music/sound-7700958810101254943) | 29.5M | 1 |
| 5 | [original sound - ARI 🎱🐆🍒](https://www.tiktok.com/music/sound-7306346745955453727) | 25.1M | 1 |
| 6 | [original sound - realbrosofsimivalley1](https://www.tiktok.com/music/sound-7267020229341973279) | 23.1M | 2 |
| 7 | [original sound - karima](https://www.tiktok.com/music/sound-7692342009931008801) | 22.7M | 2 |
| 8 | [original sound - Sushil Rames](https://www.tiktok.com/music/sound-7696449626647333664) | 22.2M | 2 |
| 9 | [original sound - StinkyAsher](https://www.tiktok.com/music/sound-7694447956031736606) | 12.8M | 1 |
| 10 | [audio originale - i just post](https://www.tiktok.com/music/sound-7700168461691652896) | 12.4M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 938K | 6 |
| 2 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.2M | 7 |
| 3 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.1M | 7 |
| 4 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 629K | 7 |
| 5 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 774K | 7 |
| 6 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 302K | 7 |
| 7 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 469K | 7 |
| 8 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 7 |
| 9 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.3M | 7 |
| 10 | [comehelpglo - onsra (official music video)](https://www.youtube.com/watch?v=9UQGXUlMYFU) | 1.3M | 7 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/585972750?i=585972803) | 7 |
| 2 | [VOGUE (feat. FKA twigs & Tame Impala) - Don Toliver](https://music.apple.com/us/album/vogue-feat-fka-twigs-tame-impala/6842594048?i=6842594052) | 3 |
| 3 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 7 |
| 4 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 7 |
| 5 | [MSG (feat. SZA) - Don Toliver](https://music.apple.com/us/album/msg-feat-sza/6842594048?i=6842594061) | 3 |
| 6 | [CENTERSTAGE - Don Toliver](https://music.apple.com/us/album/centerstage/6842594048?i=6842594051) | 3 |
| 7 | [<!-- snapshot:start -->00,000,000 - Don Toliver](https://music.apple.com/us/album/%24100-000-000/6842594048?i=6842594054) | 3 |
| 8 | [NEW LIFE (feat. Ye) - Don Toliver](https://music.apple.com/us/album/new-life-feat-ye/6842594048?i=6842594056) | 3 |
| 9 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 7 |
| 10 | [Crème Brûlée (feat. YoungBoy Never Broke Again) - Don Toliver](https://music.apple.com/us/album/cr%C3%A8me-br%C3%BBl%C3%A9e-feat-youngboy-never-broke-again/6842594048?i=6842594065) | 3 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [Materia-UI: A Final Fantasy VII UI component library](https://www.materia-ui.com/) | 520 | 1 |
| 2 | [Exit Signs: A Deep Dive into the Backhaul Infrastructure of Residential Proxies](https://arxiv.org/abs/2612.07426) | 77 | 1 |
| 3 | [GitHub needs collective moderation primitives](https://blog.yossarian.net/2026/12/07/github-needs-collective-moderation-primitives) | 61 | 1 |
| 4 | [Critical Vulnerability Chain in TeamViewer Clients](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/) | 428 | 1 |
| 5 | [Lawmakers Probe Data Security at ID Verification Firms](https://krebsonsecurity.com/2026/12/lawmakers-probe-data-security-at-id-verification-firms/) | 78 | 1 |
| 6 | [Small acts of kindness matter more than you think (2023)](https://www.vox.com/even-better/23670005/small-acts-kindness-matter-liking-gap) | 38 | 1 |
| 7 | [Bento: Take Software Apart](https://takeitapart.app/) | 91 | 1 |
| 8 | [They are vibecoding in the field](https://fig.blue/posts/they-are-vibecoding-in-the-field/) | 43 | 1 |
| 9 | [Converge (YC S23) is hiring a product engineer (NYC)](https://www.runconverge.com/careers/product-engineer) | 1 | 1 |
| 10 | [No Internet, No Problem: LoRa for an Off-Grid Alpine Hut](https://www.jakobmaier.at/posts/off-grid-lora-in-the-alps/) | 385 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [MiniMax casually drops a way to replace expensive GPU memory using SSDs for AI …](https://www.reddit.com/r/LocalLLaMA/comments/1yf4as0/minimax_casually_drops_a_way_to_replace_expensive/) | 1.1K | 1 |
| 2 | [Qwen4-35B-A3B was updated with an improved MTP module](https://www.reddit.com/r/LocalLLaMA/comments/1yf212f/qwen435ba3b_was_updated_with_an_improved_mtp/) | 412 | 1 |
| 3 | [Use summaries please. It's exhausting to read AI written OP's over and over](https://www.reddit.com/r/LocalLLaMA/comments/1yf04xk/use_summaries_please_its_exhausting_to_read_ai/) | 345 | 1 |
| 4 | [Qwen 4 35B-A3B is unstoppable](https://www.reddit.com/r/LocalLLaMA/comments/1yes63s/qwen_4_35ba3b_is_unstoppable/) | 236 | 1 |
| 5 | [Whats the Verdict of Qwen 4 35B-A3B](https://www.reddit.com/r/LocalLLaMA/comments/1yet7o6/whats_the_verdict_of_qwen_4_35ba3b/) | 154 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Pascal Lexical Structure Diagrams](https://www.reddit.com/r/programming/comments/1yeicip/pascal_lexical_structure_diagrams/) | 18 | 1 |
| 2 | [The Tech Stack for My First Book](https://www.reddit.com/r/programming/comments/1yf6sk4/the_tech_stack_for_my_first_book/) | 12 | 1 |
| 3 | [Blogpost: What are the filter / map / reduce of error handling?](https://www.reddit.com/r/programming/comments/1yexiim/blogpost_what_are_the_filter_map_reduce_of_error/) | 5 | 1 |
| 4 | [Comparing programming languages XIII: Revisiting Lua and making my code 33% fas…](https://www.reddit.com/r/programming/comments/1yf8dnf/comparing_programming_languages_xiii_revisiting/) | 2 | 1 |
| 5 | [Steadfast Update III - It's Coming Together](https://www.reddit.com/r/programming/comments/1yf9ayu/steadfast_update_iii_its_coming_together/) | 0 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | ["Met my spouse the traditional way" meme](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/3a7cdf226e9f) | 1.2K | 1 |
| 2 | [Trump arch and TikTok funds](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/57dbc5d0fff3) | 1.3K | 1 |
| 3 | [Guardian streams NAZA documentary](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/aa7b6a7cce5c) | 233 | 1 |
| 4 | [Bar patrons skipping drinks](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/8c552dfea2ec) | 121 | 1 |
| 5 | [Eärendil-1 satellite to light Earth at night](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e77e1d13188e) | 350 | 1 |
| 6 | [Pearl Harbor attack 85th anniversary](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/b72a0a25913c) | 904 | 1 |
| 7 | [New York Times to buy Letterboxd](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/5f38535bd4f6) | 410 | 1 |
| 8 | [Beyond the Spider-Verse trailer released](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f5341132063b) | 804 | 1 |
| 9 | [AI-generated games flood storefronts](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f84384b2cd5d) | 1.3K | 2 |
| 10 | [Unseasonably warm December weather](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/c9634d91195a) | 1.1K | 1 |


Last run: 2026-12-07T18:21:59.470Z, 8 datasets, 46 API credits.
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
