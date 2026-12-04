# Catalog images

Store game covers and screenshots here. Use stable filenames, for example `the-sourth-link-cover.webp` and `the-sourth-link-01.webp`.

In `catalogo.json`, set relative paths in `image` and `gallery`:

```json
{
  "image": "assets/images/the-sourth-link-cover.webp",
  "gallery": [
    "assets/images/the-sourth-link-01.webp",
    "assets/images/the-sourth-link-02.webp"
  ]
}
```

The website and launcher resolve these paths under `https://holapatixe.github.io/Trandersal-Games/`. Publish repository changes to make them available. The launcher keeps a local Qt WebEngine cache for resources it has loaded.
