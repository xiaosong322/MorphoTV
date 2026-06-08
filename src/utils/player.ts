import Hls from "hls.js";

/**
 * Custom HLS (m3u8) handler for Artplayer.
 * Supports optional m3u8 proxy from localStorage.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function playM3u8(video: HTMLVideoElement, url: string, art: any): void {
  if (Hls.isSupported()) {
    if (art.hls) art.hls.destroy();
    const hls = new Hls();
    const proxyUrl = localStorage.getItem("m3u8ProxySelected");
    const finalUrl = proxyUrl ? `${proxyUrl}${url}` : url;
    hls.loadSource(finalUrl);
    hls.attachMedia(video);
    art.hls = hls;
    art.on("destroy", () => hls.destroy());
  } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
    const proxyUrl = localStorage.getItem("m3u8ProxySelected");
    const finalUrl = proxyUrl ? `${proxyUrl}${url}` : url;
    video.src = finalUrl;
  } else {
    art.notice.show = "不支持的播放格式: m3u8";
  }
}
