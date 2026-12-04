# Transdersal Games

**The official game distribution platform of Transdersal Studios.**

Welcome to Transdersal Games, the official platform for discovering and accessing games developed and published by Transdersal Studios.

## Our Projects

Explore our collection of games, upcoming releases, demos and experimental projects.

## Platform

Transdersal Games provides access to:

- Game releases and downloads.
- Upcoming projects and announcements.
- Beta versions and demos.
- Game information and version updates.

## Official Website

Visit our platform:

https://holapatixe.github.io/Trandersal-Games/

## About Transdersal Studios

Transdersal Studios is an independent game development studio focused on creating original interactive experiences.

---

© 2026 Transdersal Studios. All rights reserved.


## Launcher content

- `catalogo.json` contains games, descriptions, requirements, and image paths.
- `interfaz.json` contains translatable UI strings for 13 languages. Keep the `version` and `languages` structure; each language uses keys such as `catalogTitle`, `play`, and `requirements`.
- `assets/images/` is for game covers and screenshots. Use relative paths such as `assets/images/cover.webp` in `image` and `gallery`, or full HTTPS URLs.

The launcher first shows cached catalog and translation files, then checks GitHub Pages for updates. Images load from their URLs and Qt WebEngine keeps a local cache. Changes to HTML, CSS, or UI behavior require a new launcher build; JSON and images can be published without recompiling it.


## Release ZIPs larger than the upload limit

Run `tools/Split-ZipForRelease.ps1 -ZipPath "C:\path\Game.zip"` to split a finished ZIP into numbered binary pieces below 2 GB. It writes a `parts-manifest.json` containing each part's exact byte size and SHA-256. Upload all pieces to the same GitHub Release.

Add the part URLs to the game's `packages` array in the same `.001`, `.002`, `.003` order and copy each size and hash from the manifest. Multiple packages default to `package_mode: "split_zip"`: the launcher downloads and verifies every piece, joins them back into the original ZIP, extracts it once, verifies the configured executable, and removes temporary parts.

If the URLs instead point to separate valid ZIP archives that each contain some game files, set `package_mode` to `archives`; the launcher extracts each archive into the same staging folder. Up to 100 parts are supported.


The catalog entry uses this shape (replace the sample URLs, hashes, and sizes with the values from the manifest):

"package_mode": "split_zip",
"packages": [
  { "url": "https://github.com/OWNER/REPO/releases/download/VERSION/Game.zip.001", "sha256": "64_HEX_CHAR_HASH_FOR_PART_001", "size_bytes": 1887436800 },
  { "url": "https://github.com/OWNER/REPO/releases/download/VERSION/Game.zip.002", "sha256": "64_HEX_CHAR_HASH_FOR_PART_002", "size_bytes": 123456789 }
]

The final part is usually smaller. The order in the array must match the numeric suffix. Do not put each chunk under `url`; use the `packages` array.


## Per-game details

Each game entry can include `developer`, `release_date`, and `updated_at`. Add game-specific links in `social_links`, for example YouTube or Discord, and donation methods in `donations`. Use HTTPS URLs; the detail page opens these links in the system browser. Empty/missing dates show as not announced, and donation buttons are hidden until a link is configured.

Example fields:

"developer": "Transdersal Studios",
"release_date": "2026-12-04",
"updated_at": "2026-12-04",
"social_links": [
  { "label": "YouTube", "url": "https://www.youtube.com/@Transdersal-Studios" },
  { "label": "Discord", "url": "https://discord.gg/4wVn5mkAjd" }
],
"donations": [
  { "provider": "PayPal", "url": "https://paypal.me/YOUR_ACCOUNT" }
]


## Game updates and fangame credits

Add version notes to an entry's `updates` array. Use `major` for a large feature/content update, `minor` for a smaller addition or improvement, and `patch` for fixes. The launcher sorts entries by date (newest first) and shows them in the Updates tab. Keep each title and description truthful to the published build.

Example (use real release information):

"updates": [
  { "type": "major", "version": "1.0.0", "date": "2026-12-04", "title": "First full release", "description": "Describe the changes included in this release." },
  { "type": "minor", "version": "1.1.0", "date": "2026-12-18", "title": "New content", "description": "Describe the additions." },
  { "type": "patch", "version": "1.1.1", "date": "2026-12-20", "title": "Bug fixes", "description": "Describe the fixes." }
]

For a fangame only, add a `fan_game` object to show an original-work and rights panel. Fill it with verified details and the wording approved by the relevant rights holder; do not imply permission or affiliation unless it is documented. `source_url` is optional and must be HTTPS. The panel stays hidden when the object is absent or empty.

"fan_game": {
  "original_work": "Name of the original work",
  "original_developer": "Original developer or studio",
  "rights_holder": "Verified rights holder",
  "rights_notice": "Rights notice approved for publication",
  "source_url": "https://official.example.com/rights"
}


## Catalog status values

Use one of these exact values in each game's `status`: `development`, `in_development`, `pre-alpha` (or `pre_alpha`), `alpha`, `beta`, `demo`, `coming-soon`, `coming_soon`, `available`, `updating`, `maintenance`, or `unavailable`. Alpha, pre-alpha, beta, and demo builds can be installed when a download URL or package list is configured. `development` and `in_development` describe work that is not yet downloadable.


## Game media carousel

The game detail page shows a carousel with selectable thumbnails, previous/next controls, a counter, keyboard arrows, and touch swiping. The first entry in `gallery` is selected by default. Existing string entries remain supported as image paths. Video items can be direct MP4/WebM URLs or YouTube/Vimeo links. Optional `poster` supplies a video thumbnail; `title` is an accessible label. Relative paths are resolved from this site.

Example: start with whichever image or trailer should appear first.

"gallery": [
  "assets/images/SS1.png",
  { "type": "image", "url": "assets/images/SS2.png", "title": "Gameplay screenshot" },
  { "type": "video", "url": "https://www.youtube.com/watch?v=VIDEO_ID", "poster": "assets/images/trailer-cover.webp", "title": "Official trailer" },
  { "type": "video", "url": "https://cdn.example.com/trailer.mp4", "poster": "assets/images/trailer-cover.webp", "title": "Gameplay trailer" }
]

`image` remains the cover used by the catalog card and detail hero. `gallery` controls the media carousel separately; its first item is shown first when opening the game.

## Reinstalling a game update

To publish an update, change the package URL(s), hashes, sizes, and version in the catalog. When the player chooses the same install location, the launcher recognizes the game's installation manifest. It downloads and verifies the new build into a temporary folder first, then replaces the old folder after successful extraction and executable validation. If download, verification, or extraction fails, the existing install remains. The launcher refuses to replace a folder without a matching game manifest, and the game must be closed before replacement.
