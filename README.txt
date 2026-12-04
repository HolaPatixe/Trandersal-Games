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
