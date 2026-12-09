# Social trends, daily

What's trending across Google, YouTube, TikTok, Apple Music, GitHub, Hacker News, Reddit and Bluesky, collected once a day and kept as an open, growing history. Free to use under CC BY 4.0.

<!-- badges:start -->
[![Update data](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml/badge.svg)](https://github.com/shivanshmehendiratta/social-trends-daily/actions/workflows/update.yml)
![Last updated](https://img.shields.io/badge/updated-2026--12--09-2a78d6)
![Days collected](https://img.shields.io/badge/days%20collected-9-2a78d6)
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
_Snapshot from 2026-12-09 (UTC). Full lists in [data/latest](data/latest)._

![Top Google searches, US](charts/google-trends-us.svg)

**United States, past 24 hours**

| # | Title | searches | days on list |
|---:|---|---:|---:|
| 1 | [arsenal vs real madrid](https://trends.google.com/trends/explore?q=arsenal%20vs%20real%20madrid&geo=US&date=now%201-d) | 200K | 1 |
| 2 | [spurs vs grizzlies](https://trends.google.com/trends/explore?q=spurs%20vs%20grizzlies&geo=US&date=now%201-d) | 200K | 1 |
| 3 | [how old is alan jackson](https://trends.google.com/trends/explore?q=how%20old%20is%20alan%20jackson&geo=US&date=now%201-d) | 200K | 1 |
| 4 | [palmeiras vs toluca](https://trends.google.com/trends/explore?q=palmeiras%20vs%20toluca&geo=US&date=now%201-d) | 100K | 1 |
| 5 | [fed rate decision](https://trends.google.com/trends/explore?q=fed%20rate%20decision&geo=US&date=now%201-d) | 100K | 1 |
| 6 | [palmeiras - toluca](https://trends.google.com/trends/explore?q=palmeiras%20-%20toluca&geo=US&date=now%201-d) | 100K | 1 |
| 7 | [ben cleveland](https://trends.google.com/trends/explore?q=ben%20cleveland&geo=US&date=now%201-d) | 100K | 1 |
| 8 | [celtics vs hawks](https://trends.google.com/trends/explore?q=celtics%20vs%20hawks&geo=US&date=now%201-d) | 100K | 1 |
| 9 | [nba cup finals](https://trends.google.com/trends/explore?q=nba%20cup%20finals&geo=US&date=now%201-d) | 100K | 1 |
| 10 | [mega millions winner](https://trends.google.com/trends/explore?q=mega%20millions%20winner&geo=US&date=now%201-d) | 100K | 1 |

![GitHub trending today](charts/github-trending.svg)

**All languages**

| # | Title | stars today | days on list |
|---:|---|---:|---:|
| 1 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | 1.6K | 3 |
| 2 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 602 | 4 |
| 3 | [unslothai/unsloth](https://github.com/unslothai/unsloth) | 344 | 5 |
| 4 | [hindsightai/hindsight](https://github.com/hindsightai/hindsight) | 1.6K | 1 |
| 5 | [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | 470 | 2 |
| 6 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 175 | 1 |
| 7 | [PurpleDoubleD/locally-uncensored](https://github.com/PurpleDoubleD/locally-uncensored) | 463 | 1 |
| 8 | [langbot-app/LangBot](https://github.com/langbot-app/LangBot) | 387 | 1 |
| 9 | [ethanplusai/sellbird](https://github.com/ethanplusai/sellbird) | 241 | 1 |
| 10 | [rancher/rancher](https://github.com/rancher/rancher) | 168 | 2 |

**Top videos board, US, past 7 days**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [The perfect angle is worth solving for. FlexCam helps you find it. 📸 Comment t…](https://www.tiktok.com/@thepacman82/video/7665461191656967438) | 36.5M | 8 |
| 2 | [Built the kids a whole playroom just for them to play everywhere BUT there. 😂 …](https://www.tiktok.com/@_gqtone/video/7709648748036558094) | 32.9M | 1 |
| 3 | [Five years ago, I started my small business with no idea what it would grow int…](https://www.tiktok.com/@megannco/video/7678479724896587038) | 26.1M | 1 |
| 4 | [#ad @Domino’s 50% Off All Menu-Priced Pizza For 10 Days!! Tis The Season of Giv…](https://www.tiktok.com/@jaskam_/video/7714029859088977166) | 24.2M | 1 |

**Sounds used by those For You videos (US + UK), by videos then plays**

| # | Title | plays of the videos using it | days on list |
|---:|---|---:|---:|
| 1 | [original sound - ARI 🎱🐆🍒](https://www.tiktok.com/music/sound-7306346745955453727) | 25.7M | 3 |
| 2 | [original sound - realbrosofsimivalley1](https://www.tiktok.com/music/sound-7267020229341973279) | 25M | 3 |
| 3 | [original sound - Stephanie🐶⚽️👀](https://www.tiktok.com/music/sound-7696732286183607071) | 19.3M | 1 |
| 4 | [original sound - BrokenTunes 🎧](https://www.tiktok.com/music/sound-7522452856750852877) | 16.1M | 1 |
| 5 | [Cooking Mama - LHONTHAY SQUAD](https://www.tiktok.com/music/sound-7409242131595118609) | 15.2M | 2 |
| 6 | [original sound - nickdoesedits0r](https://www.tiktok.com/music/sound-7696713128491256589) | 14.2M | 1 |
| 7 | [som original - 𝙀𝙚𝙙𝙪𝙭𝙥](https://www.tiktok.com/music/sound-7545280723256249093) | 10.2M | 1 |
| 8 | [original sound - REEKON Tools](https://www.tiktok.com/music/sound-7716621790067346190) | 9.7M | 1 |
| 9 | [original sound - THE GOOD FILMS](https://www.tiktok.com/music/sound-7716568770357824277) | 9.1M | 4 |
| 10 | [оригинальный звук - Нахт](https://www.tiktok.com/music/sound-7057902514612177665) | 7.6M | 1 |

![YouTube trending music, US](charts/youtube-music-us.svg)

**Music (US)**

| # | Title | views | days on list |
|---:|---|---:|---:|
| 1 | [Emi Blue - LOBA (Video Oficial)](https://www.youtube.com/watch?v=ZOfbixoufTU) | 14M | 1 |
| 2 | [Mack Geiger - Dying In This House (Official Video)](https://www.youtube.com/watch?v=9A3HjZGbu38) | 988K | 8 |
| 3 | [mthu - it's like i'm not even here (Official Music Video)](https://www.youtube.com/watch?v=UyNgewSEJBo) | 1.3M | 9 |
| 4 | [Say Now - Hot & talking (Official Music Video)](https://www.youtube.com/watch?v=2Tp9lBaj7W8) | 2.2M | 9 |
| 5 | [Haute & Freddy - Film Noir (Official Music Video)](https://www.youtube.com/watch?v=FeBhLqueQKY) | 634K | 9 |
| 6 | [THEKIDSZN - IMPULSIVE (OFFICIAL LYRIC VIDEO)](https://www.youtube.com/watch?v=gpverHkcoOY) | 783K | 9 |
| 7 | [ionglitch - Dr. Souse (Official Music Video)](https://www.youtube.com/watch?v=Xw9KWCg_tEw) | 310K | 9 |
| 8 | [Overgrown - Lay Cold (Official Music Video)](https://www.youtube.com/watch?v=j8Xmnt8YESo) | 478K | 9 |
| 9 | [Mollie Elizabeth - Kiss The Ring (Official Music Video)](https://www.youtube.com/watch?v=yUN2mnZ5KjU) | 1.3M | 9 |
| 10 | [Luh Nae - Geeked Shit Remix feat. PLUTO (Official Music Video)](https://www.youtube.com/watch?v=hpeibJYbln0) | 5.4M | 9 |

**United States**

| # | Title | days on list |
|---:|---|---:|
| 1 | [All I Want for Christmas Is You - Mariah Carey](https://music.apple.com/us/album/all-i-want-for-christmas-is-you/1439640317?i=1439640318) | 9 |
| 2 | [VOGUE (feat. Tame Impala & FKA twigs) - Don Toliver](https://music.apple.com/us/album/vogue-feat-tame-impala-fka-twigs/6842594048?i=6842594052) | 2 |
| 3 | [MSG (feat. SZA) - Don Toliver](https://music.apple.com/us/album/msg-feat-sza/6842594048?i=6842594061) | 5 |
| 4 | [Jingle Bell Rock - Bobby Helms](https://music.apple.com/us/album/jingle-bell-rock/1358462130?i=1358462132) | 9 |
| 5 | [CENTERSTAGE - Don Toliver](https://music.apple.com/us/album/centerstage/6842594048?i=6842594051) | 5 |
| 6 | [Underneath the Tree - Kelly Clarkson](https://music.apple.com/us/album/underneath-the-tree/1537216364?i=1537216368) | 9 |
| 7 | [<!-- snapshot:start -->00,000,000 - Don Toliver](https://music.apple.com/us/album/%24100-000-000/6842594048?i=6842594054) | 5 |
| 8 | [Choosin' Texas - Ella Langley](https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150) | 9 |
| 9 | [DONCHELLA - Don Toliver](https://music.apple.com/us/album/donchella/6842594048?i=6842594063) | 5 |
| 10 | [Crème Brûlée (feat. YoungBoy Never Broke Again) - Don Toliver](https://music.apple.com/us/album/cr%C3%A8me-br%C3%BBl%C3%A9e-feat-youngboy-never-broke-again/6842594048?i=6842594065) | 5 |

![Hacker News front page](charts/hacker-news.svg)

**Top stories**

| # | Title | points | days on list |
|---:|---|---:|---:|
| 1 | [The internet needs new locks. Don't let NSA pick them](https://soghoian.net/blog/internet-needs-new-locks/) | 184 | 1 |
| 2 | [Theta – A foundation model trained on neural network weights directly](https://weightspacelabs.ai/theta/) | 372 | 1 |
| 3 | [HashiCorp has identified unauthorized access to HCP Terraform](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844) | 152 | 1 |
| 4 | [Proofs for Free](https://elm-lang.org/news/proofs-for-free) | 53 | 1 |
| 5 | [SwiftCrossUI](https://swiftcrossui.dev) | 92 | 1 |
| 6 | [France bill would jail Monero and crypto-mixer users for five years](https://www.msn.com/en-us/money/general/france-bill-would-jail-monero-and-crypto-mixer-users-for-five-years/ar-AA2jdC1s) | 72 | 1 |
| 7 | [Anneal – Formal verification for Rust programs in Lean 4](https://github.com/google/anneal) | 696 | 1 |
| 8 | [Kodak Revives Microfilm for Long-Term Records Preservation](https://www.kodak.com/en/company/press-release/kodak-revives-microfilm-for-long-term-records-preservation/) | 435 | 1 |
| 9 | [Understanding the VP ≠ VNP Proof](https://www.daniellowengrub.com/blog/2026/11/29/vnp) | 79 | 1 |
| 10 | [Ask HN: What are the best resources/examples for writing well?](https://news.ycombinator.com/item?id=50820868) | 135 | 1 |

**r/LocalLLaMA**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Should we ban Posts with t/s in the headline without naming the Quant in the he…](https://www.reddit.com/r/LocalLLaMA/comments/1ygl75v/should_we_ban_posts_with_ts_in_the_headline/) | 568 | 1 |
| 2 | [Qwen4 finally got me to move on from llama.cpp](https://www.reddit.com/r/LocalLLaMA/comments/1ygdctq/qwen4_finally_got_me_to_move_on_from_llamacpp/) | 489 | 1 |
| 3 | [10,000 tps Qwen 4 35b with 2GB VRAM](https://www.reddit.com/r/LocalLLaMA/comments/1yg94ud/10000_tps_qwen_4_35b_with_2gb_vram/) | 441 | 1 |
| 4 | [if there's a real danger with AI, its not that its too powerful, its AI being c…](https://www.reddit.com/r/LocalLLaMA/comments/1ygl4i1/if_theres_a_real_danger_with_ai_its_not_that_its/) | 351 | 1 |
| 5 | [`qwen4-air` Model String Spotted in Qwen Computer Use Repo](https://www.reddit.com/r/LocalLLaMA/comments/1ygtymg/qwen4air_model_string_spotted_in_qwen_computer/) | 249 | 1 |

**r/programming**

| # | Title | score | days on list |
|---:|---|---:|---:|
| 1 | [Proofs for Free](https://www.reddit.com/r/programming/comments/1ygr27s/proofs_for_free/) | 48 | 1 |
| 2 | [TypeScript, C# and Turbo Pascal with Anders Hejlsberg](https://www.reddit.com/r/programming/comments/1yg76oi/typescript_c_and_turbo_pascal_with_anders/) | 45 | 1 |
| 3 | [Deriving Transducers](https://www.reddit.com/r/programming/comments/1ygpw74/deriving_transducers/) | 16 | 1 |
| 4 | [Testing Webapps (Playwright/Selenium/Cypress/TestState/FP)](https://www.reddit.com/r/programming/comments/1yghjsf/testing_webapps/) | 12 | 1 |
| 5 | [Wednesday, December 9, 2026 Security Releases (Node.js 26.x, 24.x, 22.x)](https://www.reddit.com/r/programming/comments/1ygumpt/wednesday_december_9_2026_security_releases/) | 4 | 1 |

**Trending now**

| # | Title | posts | days on list |
|---:|---|---:|---:|
| 1 | [Rubio demands Zelenskyy gratitude](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/f5362f8ec138) | 244 | 1 |
| 2 | [Kash Patel visits Moscow](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/65b1719a17b0) | 226 | 1 |
| 3 | [Central banks raise interest rates](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/7de5ded4166f) | 567 | 1 |
| 4 | [Spaceballs: The New One trailer](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/058875b4e1db) | 816 | 1 |
| 5 | [Twin Peaks video game announced](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/91da00d92c3d) | 328 | 1 |
| 6 | [Anthropic bans Claude encryption cracking](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/68a2e5ead3db) | 1K | 1 |
| 7 | [Shows to watch instead of HBO's Harry Potter](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e7ca8c43bc79) | 1.8K | 2 |
| 8 | [DOJ charges three in Megaspeed case](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/e9b70ebdfda8) | 5K | 1 |
| 9 | [Diana's revenge dress auctioned](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/087eda8e9b5f) | 190 | 1 |
| 10 | [Kodak resurrects microfilm](https://bsky.app/profile/did:plc:qrz3lhbyuxbeilrc6nekdqme/feed/aa375c872517) | 907 | 1 |


Last run: 2026-12-09T19:55:04.417Z, 8 datasets, 46 API credits.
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
