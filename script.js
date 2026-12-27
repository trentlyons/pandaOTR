// pandaOTR website scripts: footer year and YouTube long-form video feed.
document.getElementById("year").textContent = new Date().getFullYear();

(() => {
  const CHANNEL_ID = "UC39K5ZKoB2VBLLV0MNnwUhQ";
  const UPLOADS_PLAYLIST_ID = "UU39K5ZKoB2VBLLV0MNnwUhQ";
  const API_KEY = window.PANDAOTR_CONFIG?.youtubeApiKey;
  const player = document.getElementById("youtube-featured-player");
  const featuredTitle = document.getElementById("youtube-featured-title");
  const grid = document.getElementById("youtube-video-grid");
  const status = document.getElementById("youtube-status");
  if (!player || !grid || !status) return;

  const setStatus = (message) => { status.textContent = message; };
  const formatDuration = (isoDuration) => {
    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    return (Number(match[1] || 0) * 3600) + (Number(match[2] || 0) * 60) + Number(match[3] || 0);
  };

  function selectVideo(video, shouldScroll = false) {
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0`;
    player.title = video.title;
    featuredTitle.textContent = video.title;
    document.querySelectorAll(".youtube-video-card").forEach(card => {
      const selected = card.dataset.videoId === video.id;
      card.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    if (shouldScroll) document.querySelector("#youtube-heading")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderVideos(videos) {
    if (!videos.length) {
      grid.innerHTML = '<p class="video-loading">No qualifying long-form videos were found yet.</p>';
      return;
    }
    const [featured, ...more] = videos;
    selectVideo(featured);
    grid.replaceChildren();
    more.slice(0, 6).forEach(video => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "youtube-video-card";
      button.dataset.videoId = video.id;
      button.setAttribute("aria-label", `Play ${video.title}`);
      button.setAttribute("aria-pressed", "false");
      const image = document.createElement("img");
      image.src = video.thumbnail;
      image.alt = "";
      image.loading = "lazy";
      const title = document.createElement("span");
      title.textContent = video.title;
      button.append(image, title);
      button.addEventListener("click", () => selectVideo(video, true));
      grid.append(button);
    });
    if (!more.length) grid.innerHTML = '<p class="video-loading">More videos will appear here as you upload them.</p>';
  }

  async function loadYouTubeVideos() {
    if (!API_KEY || API_KEY === "PASTE_YOUR_NEW_API_KEY_HERE") {
      grid.innerHTML = '<p class="video-loading">Add your restricted YouTube API key in <code>config.js</code> to load the video feed.</p>';
      setStatus("The video feed is ready to connect once the API key is added.");
      return;
    }
    try {
      const playlistUrl = new URL("https://www.googleapis.com/youtube/v3/playlistItems");
      playlistUrl.search = new URLSearchParams({
        part: "contentDetails,snippet", playlistId: UPLOADS_PLAYLIST_ID,
        maxResults: "50", key: API_KEY
      });
      const playlistResponse = await fetch(playlistUrl);
      const playlistData = await playlistResponse.json();
      if (!playlistResponse.ok) throw new Error(playlistData.error?.message || "Could not retrieve the uploads playlist.");
      const ids = (playlistData.items || []).map(item => item.contentDetails?.videoId).filter(Boolean);
      if (!ids.length) { renderVideos([]); return; }

      const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
      videosUrl.search = new URLSearchParams({ part: "contentDetails,snippet", id: ids.join(","), key: API_KEY });
      const videosResponse = await fetch(videosUrl);
      const videosData = await videosResponse.json();
      if (!videosResponse.ok) throw new Error(videosData.error?.message || "Could not retrieve video details.");

      // Practical Shorts filter: exclude videos of 180 seconds or less.
      // Duration alone cannot perfectly distinguish every Short from a short regular video.
      const longForm = (videosData.items || [])
        .filter(video => formatDuration(video.contentDetails?.duration || "PT0S") > 180)
        .sort((a, b) => new Date(b.snippet.publishedAt) - new Date(a.snippet.publishedAt))
        .map(video => ({
          id: video.id,
          title: video.snippet.title,
          thumbnail: video.snippet.thumbnails?.high?.url || video.snippet.thumbnails?.medium?.url || video.snippet.thumbnails?.default?.url
        }));
      renderVideos(longForm.slice(0, 7));
    } catch (error) {
      console.error("YouTube feed error:", error);
      grid.innerHTML = '<p class="video-loading">The YouTube videos could not be loaded. Please check the API key and its restrictions.</p>';
      setStatus(error.message || "YouTube feed unavailable.");
    }
  }

  loadYouTubeVideos();
})();
