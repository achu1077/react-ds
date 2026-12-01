export function getYouTubeEmbedUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.split('/embed/')[1]?.split('/')[0];
        return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
      }

      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
      }

      const videoId = parsed.searchParams.get('v');
      return videoId
        ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
        : null;
    }
  } catch {
    return null;
  }

  return null;
}

export function getTrailerSource(movie, fallbackVideo) {
  const rawSource = movie?.trailer || movie?.video || fallbackVideo || '';
  const youtubeEmbed = getYouTubeEmbedUrl(rawSource);

  if (youtubeEmbed) {
    return { type: 'youtube', src: youtubeEmbed };
  }

  return { type: 'video', src: rawSource };
}
