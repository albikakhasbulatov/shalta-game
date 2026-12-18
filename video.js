'use strict';
// Nothing loads from YouTube until a visitor starts the video.
// Without JavaScript, the poster stays a plain link to YouTube.
const poster = document.querySelector('.poster');
poster.addEventListener('click', event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/' + poster.dataset.video + '?autoplay=1&rel=0&playsinline=1';
  frame.title = 'SHÄLTA gameplay video';
  frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  // The page sends no referrer, but YouTube's player needs this site's origin to play.
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation');
  poster.replaceWith(frame);
  frame.focus();
});
