// What gets collected each day, and how each upstream response becomes a flat list of items.
// Every item has the same shape: { rank, title, url, metric, meta }. `metric` is the number the
// list is ranked by on the source (views, searches, stars, score...) or null when the source
// only gives a rank. Signed CDN links (thumbnails, video files) are dropped on purpose: they
// expire within hours and are useless in a dataset.

const num = (v) => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

// Hashtags written in a caption, title or description: lower-cased, de-duplicated, in order.
const hashtagsIn = (...texts) => [
  ...new Set(
    texts
      .filter(Boolean)
      .flatMap((t) => [...String(t).matchAll(/#([\p{L}\p{N}_]+)/gu)].map((m) => m[1].toLowerCase())),
  ),
]

// Two hashtag sources share one slot in the budget: Instagram reels on even UTC days, YouTube
// Shorts on odd ones. Each weekly page on groundsocial.dev reads the last 7 days of its feed.
const dayNumber = (d) => Math.floor(d.getTime() / 86_400_000)
const evenDay = (d) => dayNumber(d) % 2 === 0

const COUNTRY_NAMES = {
  US: 'United States',
  GB: 'United Kingdom',
  IN: 'India',
  DE: 'Germany',
  BR: 'Brazil',
}

const googleTrends = (geo) => ({
  group: geo,
  label: `${COUNTRY_NAMES[geo]}, past 24 hours`,
  path: `/v1/googletrends/trending?location=${geo}&hours=24&sort=search_volume&limit=25`,
  credits: 3,
  parse: (d) =>
    (d.trends ?? []).map((t, i) => ({
      rank: i + 1,
      title: t.title,
      url: `https://trends.google.com/trends/explore?q=${encodeURIComponent(t.title)}&geo=${geo}&date=now%201-d`,
      metric: num(t.search_volume),
      meta: {
        increase_percentage: num(t.increase_percentage),
        started_at: t.started_at ?? null,
        active: t.active ?? null,
        related: (t.trend_breakdown ?? []).filter((q) => q !== t.title).slice(0, 5),
      },
    })),
})

const youtube = (category) => ({
  group: category,
  label: `${category[0].toUpperCase()}${category.slice(1)} (US)`,
  path: `/v1/youtube/trending/videos?category=${category}&region=US`,
  credits: 2,
  // A shelf YouTube has emptied is retried every other day (the Instagram days), not paid for
  // daily: that keeps the YouTube Shorts days inside the 50-credit budget.
  skipWhenEmpty: (d) => !evenDay(d),
  parse: (d) =>
    (d.items ?? []).map((v, i) => ({
      rank: i + 1,
      title: v.snippet?.title ?? '',
      url: `https://www.youtube.com/watch?v=${v.id}`,
      metric: num(v.statistics?.viewCount),
      meta: {
        channel: v.snippet?.channelTitle ?? null,
        channel_url: v.channel?.url ?? null,
        duration_seconds: num(v.contentDetails?.durationSeconds),
        published: v.snippet?.publishedTimeText ?? null,
        views_approximate: Boolean(v.statisticsAreApproximate),
      },
    })),
})

const tiktokForYou = (region) => ({
  group: `foryou-${region.toLowerCase()}`,
  label: `For You feed, logged out (${region})`,
  path: `/v1/tiktok/trending?region=${region}`,
  credits: 1,
  parse: (d) =>
    (d.itemList ?? [])
      .filter((v) => !v.isAd)
      .map((v, i) => ({
        rank: i + 1,
        title: (v.desc ?? '').trim() || '(no caption)',
        url: `https://www.tiktok.com/@${v.author?.uniqueId}/video/${v.id}`,
        metric: num(v.stats?.playCount),
        meta: {
          author: v.author?.uniqueId ?? null,
          likes: num(v.stats?.diggCount),
          comments: num(v.stats?.commentCount),
          shares: num(v.stats?.shareCount),
          sound: v.music?.title ?? null,
          sound_author: v.music?.authorName ?? null,
          sound_original: v.music?.original ?? null,
          sound_id: v.music?.id ?? null,
          hashtags: (v.challenges ?? []).map((c) => c.title).filter(Boolean),
          created_at: v.createTime ? new Date(Number(v.createTime) * 1000).toISOString() : null,
        },
      })),
})

const FEEDS = [
  {
    id: 'google-trends',
    title: 'Google trending searches',
    description:
      'The top 25 trending searches of the past 24 hours by search volume, in five countries.',
    source: 'Google Trends (Trending now)',
    endpoint: 'googletrends.trending.get',
    metric_label: 'searches',
    calls: ['US', 'GB', 'IN', 'DE', 'BR'].map(googleTrends),
  },
  {
    id: 'youtube-trending',
    title: 'YouTube trending videos',
    description: "The videos on YouTube's US trending shelves for music, gaming, news and sports.",
    source: 'YouTube trending',
    endpoint: 'youtube.videos.trending',
    metric_label: 'views',
    calls: ['music', 'gaming', 'news', 'sports'].map(youtube),
  },
  {
    id: 'tiktok-trending',
    title: 'TikTok trending videos and sounds',
    description:
      "TikTok's top-videos board (US, past 7 days, by views) and what a new, logged-out visitor sees on the For You feed in the US and UK, with the sounds and hashtags those videos use.",
    source: 'TikTok Creative Center and For You feed',
    endpoint: 'tiktok.videos.popular, tiktok.trending.feed, tiktok.hashtags.popular',
    metric_label: 'views',
    calls: [
      {
        group: 'top-videos-us',
        label: 'Top videos board, US, past 7 days',
        path: '/v1/tiktok/trending/videos?country=US&period=7&order=views',
        credits: 1,
        parse: (d) =>
          (d.entityInfos ?? []).map((e, i) => ({
            rank: i + 1,
            title: (e.itemInfo?.title ?? '').trim() || '(no caption)',
            url: `https://www.tiktok.com/@${e.itemAuthorInfo?.handlerName}/video/${e.itemInfo?.itemID}`,
            metric: num(e.itemMetrics?.videoViews),
            meta: {
              author: e.itemAuthorInfo?.handlerName ?? null,
              author_followers: num(e.itemAuthorMetrics?.followers),
              lifetime_views: num(e.itemMetrics?.videoViewsLifeTime),
              engagement_rate: num(e.itemMetrics?.engagementRate),
            },
          })),
      },
      tiktokForYou('US'),
      tiktokForYou('GB'),
      ...['US', 'GB'].map((country) => ({
        group: `hashtags-${country.toLowerCase()}`,
        label: `Trending hashtags board, ${country}, past 7 days`,
        path: `/v1/tiktok/trending/hashtags?country=${country}&period=7`,
        credits: 1,
        metric_label: 'views',
        parse: (d) =>
          (d.items ?? []).map((h, i) => ({
            rank: num(h.rankIndex) ?? i + 1,
            title: `#${h.hashtagName}`,
            url: `https://www.tiktok.com/tag/${encodeURIComponent(h.hashtagName)}`,
            metric: num(h.vv),
            meta: { posts: num(h.publishCnt) },
          })),
      })),
    ],
    // Sounds aren't their own endpoint: they are counted from the For You videos above.
    derive: (groups) => {
      const sounds = new Map()
      for (const g of groups.filter((x) => x.group.startsWith('foryou-'))) {
        for (const v of g.items) {
          const key = v.meta.sound_id ?? v.meta.sound
          if (!key) continue
          const s = sounds.get(key) ?? {
            title: v.meta.sound,
            author: v.meta.sound_author,
            original: v.meta.sound_original,
            id: v.meta.sound_id,
            videos: 0,
            plays: 0,
          }
          s.videos += 1
          s.plays += v.metric ?? 0
          sounds.set(key, s)
        }
      }
      const items = [...sounds.values()]
        .sort((a, b) => b.videos - a.videos || b.plays - a.plays)
        .map((s, i) => ({
          rank: i + 1,
          title: s.author && !String(s.title).includes(s.author) ? `${s.title} - ${s.author}` : s.title,
          url: s.id ? `https://www.tiktok.com/music/sound-${s.id}` : null,
          metric: s.plays,
          meta: { videos_on_feed: s.videos, original_sound: s.original, sound_id: s.id },
        }))
      return [
        {
          group: 'sounds',
          label: 'Sounds used by those For You videos (US + UK), by videos then plays',
          metric_label: 'plays of the videos using it',
          items,
        },
      ]
    },
  },
  {
    id: 'apple-music-top-songs',
    title: 'Apple Music top songs',
    description: 'The Apple Music top 50 songs chart for the US and the UK.',
    source: 'Apple Music charts',
    endpoint: 'applemusic.charts.get',
    metric_label: null,
    calls: ['us', 'gb'].map((country) => ({
      group: country,
      label: country === 'us' ? 'United States' : 'United Kingdom',
      path: `/v1/applemusic/charts?country=${country}&type=songs&limit=50`,
      credits: 1,
      parse: (d) =>
        (d.feed?.results ?? []).map((s, i) => ({
          rank: i + 1,
          title: `${s.name} - ${s.artistName}`,
          url: s.url ?? null,
          metric: null,
          meta: {
            song: s.name,
            artist: s.artistName,
            release_date: s.releaseDate ?? null,
            genres: (s.genres ?? []).map((g) => g.name).filter((n) => n !== 'Music'),
          },
        })),
    })),
  },
  {
    id: 'github-trending',
    title: 'GitHub trending repositories',
    description:
      "GitHub's daily trending repositories: all languages, Python, TypeScript and Rust, ranked as GitHub ranks them, with stars gained today.",
    source: 'GitHub Trending',
    endpoint: 'github.trending.repositories',
    metric_label: 'stars today',
    calls: [null, 'python', 'typescript', 'rust'].map((language) => ({
      group: language ?? 'all',
      label: { python: 'Python', typescript: 'TypeScript', rust: 'Rust' }[language] ?? 'All languages',
      path: `/v1/github/trending/repositories?since=daily${language ? `&language=${language}` : ''}`,
      credits: 1,
      parse: (d) =>
        (d.items ?? []).map((r, i) => ({
          rank: num(r.rank) ?? i + 1,
          title: r.full_name,
          url: r.html_url,
          metric: num(r.stars_in_period),
          meta: {
            description: r.description ?? null,
            language: r.language ?? null,
            stars: num(r.stargazers_count),
            forks: num(r.forks_count),
          },
        })),
    })),
  },
  {
    id: 'hacker-news',
    title: 'Hacker News front page',
    description: 'The top 30 stories on Hacker News at collection time.',
    source: 'Hacker News',
    endpoint: 'hackernews.stories.get',
    metric_label: 'points',
    calls: [
      {
        group: 'top',
        label: 'Top stories',
        path: '/v1/hackernews/stories?feed=top&limit=30',
        credits: 1,
        parse: (d) =>
          (d.items ?? []).map((s, i) => ({
            rank: i + 1,
            title: s.title,
            url: s.url ?? `https://news.ycombinator.com/item?id=${s.id}`,
            metric: num(s.score),
            meta: {
              comments: num(s.descendants),
              discussion: `https://news.ycombinator.com/item?id=${s.id}`,
              by: s.by ?? null,
            },
          })),
      },
    ],
  },
  {
    id: 'reddit-tech',
    title: 'Top Reddit posts in tech subreddits',
    description:
      'The top 10 posts of the past day in ten developer, AI and startup subreddits. Not affiliated with Reddit.',
    source: 'Reddit (public listings)',
    endpoint: 'reddit.subreddit.posts',
    metric_label: 'score',
    calls: [
      'programming',
      'webdev',
      'MachineLearning',
      'LocalLLaMA',
      'artificial',
      'ChatGPT',
      'datascience',
      'technology',
      'startups',
      'SaaS',
    ].map((sub) => ({
      group: sub,
      label: `r/${sub}`,
      path: `/v1/reddit/subreddits/${sub}/posts?sort=top&t=day&limit=10`,
      credits: 1,
      parse: (d) =>
        (d.data?.children ?? [])
          .map((c) => c.data)
          .filter((p) => p && !p.stickied)
          .map((p, i) => ({
            rank: i + 1,
            title: p.title,
            url: `https://www.reddit.com${p.permalink}`,
            metric: num(p.score),
            meta: {
              comments: num(p.num_comments),
              link: p.is_self ? null : (p.url ?? null),
              domain: p.domain ?? null,
              flair: p.link_flair_text ?? null,
            },
          })),
    })),
  },
  {
    id: 'bluesky-trends',
    title: 'Bluesky trending topics',
    description: 'What is trending on Bluesky right now, with post counts.',
    source: 'Bluesky',
    endpoint: 'bluesky.trends.get',
    metric_label: 'posts',
    calls: [
      {
        group: 'now',
        label: 'Trending now',
        path: '/v1/bluesky/trends?limit=20',
        credits: 1,
        parse: (d) =>
          (d.trends ?? []).map((t, i) => ({
            rank: i + 1,
            title: t.displayName,
            url: t.link ? `https://bsky.app${t.link}` : null,
            metric: num(t.postCount),
            meta: {
              status: t.status ?? null,
              category: t.category ?? null,
              started_at: t.startedAt ?? null,
              description: t.description ?? null,
            },
          })),
      },
    ],
  },
  {
    id: 'instagram-reels-trending',
    title: 'Instagram trending reels',
    description:
      "The reels Instagram's public reels feed shows a logged-out visitor, with the hashtags in their captions. Collected every other day.",
    source: 'Instagram reels feed',
    endpoint: 'instagram.trending.reels',
    metric_label: 'likes',
    page: '/data/trending-instagram-hashtags-this-week',
    calls: [
      {
        group: 'reels',
        label: 'Reels feed, logged out',
        path: '/v1/instagram/reels/trending?max_pages=2',
        credits: 4,
        when: evenDay,
        parse: (d) =>
          (d.items ?? []).map((r, i) => ({
            rank: i + 1,
            title: (r.caption?.text ?? '').trim() || '(no caption)',
            url: r.code ? `https://www.instagram.com/reel/${r.code}/` : (r.url ?? null),
            metric: r.like_and_view_counts_disabled ? null : num(r.like_count),
            meta: {
              author: r.user?.username ?? null,
              comments: num(r.comment_count),
              hashtags: hashtagsIn(r.caption?.text),
              created_at: r.taken_at ? new Date(Number(r.taken_at) * 1000).toISOString() : null,
            },
          })),
      },
    ],
  },
  {
    id: 'youtube-shorts-trending',
    title: 'YouTube trending Shorts',
    description:
      'About 30 popular YouTube Shorts in the US, with views and the hashtags in their titles and descriptions. Collected every other day.',
    source: 'YouTube Shorts',
    endpoint: 'youtube.shorts.trending',
    metric_label: 'views',
    page: '/data/trending-youtube-hashtags-this-week',
    calls: [
      {
        group: 'us',
        label: 'Popular Shorts (US)',
        path: '/v1/youtube/trending/shorts?region=US',
        credits: 5,
        when: (d) => !evenDay(d),
        parse: (d) =>
          (d.items ?? []).map((v, i) => ({
            rank: i + 1,
            title: (v.snippet?.title ?? '').trim() || '(no title)',
            url: `https://www.youtube.com/shorts/${v.id}`,
            metric: num(v.statistics?.viewCount),
            meta: {
              channel: v.snippet?.channelTitle ?? null,
              likes: num(v.statistics?.likeCount),
              duration_seconds: num(v.contentDetails?.durationSeconds),
              hashtags: hashtagsIn(v.snippet?.title, v.snippet?.description),
              created_at: v.snippet?.publishedAt ?? null,
            },
          })),
      },
    ],
  },
]

export { FEEDS }
