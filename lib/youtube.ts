export function getYouTubeEmbedUrl(url: string) {
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/;
  const match = url.match(regex);
  if (!match) return "";
  return `https://www.youtube.com/embed/${match[1]}`;
}


