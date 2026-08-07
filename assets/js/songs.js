(function () {
  const ui = window.GiblinibitsSongUI;
  if (!ui) return;

  function pageName() { return window.location.pathname.split("/").pop() || "index.html"; }
  async function loadSongs() {
    const response = await fetch("data/songs.json", { cache: "no-store" });
    if (!response.ok) throw new Error("The evidence locker is stuck.");
    return response.json();
  }

  function renderSongsList(songs) {
    const target = document.getElementById("songs-list");
    if (!target) return;
    ui.injectJsonLd("song-list-schema", ui.songListSchema(songs));
    target.innerHTML = songs.map((song) => {
      const title = ui.escapeHtml(song.title || "Untitled song");
      const tagline = ui.escapeHtml(song.tagline || "");
      const image = ui.attr(ui.fromSiteRoot(song.image || ""));
      const detail = ui.attr(ui.detailUrl(song));
      return `
        <article class="musicTile">
          <a class="tileArtwork" href="${detail}" aria-label="Open details for ${title}">
            <img class="${ui.imageFitClass(song, "tileImage")}" src="${image}" alt="Cover art for ${title}">
          </a>
          <div class="tilePad">
            <div class="tileTitle"><a href="${detail}">${title}</a></div>
            ${tagline ? `<div class="tileTag">${tagline}</div>` : ""}
            <div class="tileActions">${ui.renderLinkButtons(song, { includeDetails: true, compact: true })}</div>
          </div>
        </article>`;
    }).join("");
  }

  function renderSongDetail(songs) {
    const target = document.getElementById("song-detail");
    if (!target) return;
    const id = new URLSearchParams(window.location.search).get("id");
    const song = songs.find((item) => item.id === id);
    if (!song) {
      document.title = "Evidence missing | Giblinibits";
      target.innerHTML = '<div class="emptyState"><h1 class="h2">Song not found</h1><p class="small">Either the track escaped or the link is making things up.</p><div class="linksRow"><a class="btn btnPrimary" href="songs.html">Back to the locker</a></div></div>';
      return;
    }

    ui.setSongMeta(song);
    ui.injectJsonLd("song-detail-schema", ui.songSchema(song));
    const title = ui.escapeHtml(song.title || "Untitled song");
    const tagline = ui.escapeHtml(song.tagline || "");
    const about = ui.escapeHtml(song.about || "");
    const image = ui.attr(ui.fromSiteRoot(song.image || ""));
    const released = song.releaseDate ? `Filed ${ui.escapeHtml(song.releaseDate)} · Giblinibits audio evidence` : "Giblinibits audio evidence · Date of incident unknown";

    target.innerHTML = `
      <div class="songDetailGrid">
        <img class="${ui.imageFitClass(song, "songDetailCover")}" src="${image}" alt="Cover art for ${title}">
        <div class="songDetailCopy">
          <p class="pageKicker">Audio evidence</p>
          <h1 class="title">${title}</h1>
          ${tagline ? `<p class="sub">${tagline}</p>` : ""}
          <div class="songMetaLine">${released}</div>
          <div class="linksRow">${ui.renderLinkButtons(song, { includeDetails: false, includeAllSongs: true })}</div>
          ${about ? `<section class="songAbout"><h2>Incident report</h2><p>${about}</p></section>` : ""}
        </div>
      </div>`;
  }

  async function init() {
    if (!["songs.html", "song.html"].includes(pageName())) return;
    try {
      const songs = await loadSongs();
      renderSongsList(songs);
      renderSongDetail(songs);
    } catch (error) {
      const target = document.getElementById("songs-list") || document.getElementById("song-detail");
      if (target) target.innerHTML = `<div class="emptyState small">${ui.escapeHtml(error.message || error)}</div>`;
    }
  }
  document.addEventListener("DOMContentLoaded", init, { once: true });
})();
