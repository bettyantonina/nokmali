# Rauhnächte exercise recordings

Page: `https://nokmali.com/de/rauhnaechte/`

The twelve entries live in `de/rauhnaechte/index.html`. This collection is the single source for titles, subtitles and audio URLs. Titles and subtitles come from the first page of each night in `20261029_Rauhnächte · Mein Journalatelier.pdf` (pages 14, 20, 26, 32, 38, 44, 50, 56, 62, 68, 74 and 80), with obvious spelling/punctuation corrections. The collection and navigation use **Übungen**. An empty `data-audio-src` keeps an entry unavailable without requesting a missing audio file.

To add a recording:

1. Put finished audio files in the repository’s `meditations/` folder. MP3 is a suitable default; an externally hosted HTTPS audio URL also works.
2. Set that entry's source in the collection, for example `data-audio-src="../../meditations/recording.mp3"`. Relative URLs also work in local file previews.
3. Update `.track-title` and `.track-subtitle` in the collection when journal copy changes. The generated recording page uses the subtitle beneath its main heading; playback status changes do not overwrite it.
4. Add a `.track-duration` span before the play icon for each published recording, using its measured audio duration (for example `9:32 Min.`) and an accessible German duration label. Leave unavailable recordings without an estimated duration. Keep the numbered ID unchanged. The script automatically enables the full row and changes its availability label. Only one recording plays at a time; the player includes native pause, seeking and volume controls where supported.
5. Run `python3 scripts/build_rauhnaechte_pages.py` to update all twelve recording pages. Do not edit the numbered pages directly: their titles, audio URLs, metadata and asset paths are generated from the collection. Run this after collection, style-version or script-version changes too.
6. Check playback on the collection and the numbered page on a phone, then publish the collection, generated pages and audio together using the website's existing deployment process. Bump the stylesheet or script version in the collection HTML if those files change.

## Stable QR destinations

Use the page URL above for the collection, or these links for individual entries. They remain valid when a title or audio filename changes:

```text
https://nokmali.com/de/rauhnaechte/01
https://nokmali.com/de/rauhnaechte/02
https://nokmali.com/de/rauhnaechte/03
https://nokmali.com/de/rauhnaechte/04
https://nokmali.com/de/rauhnaechte/05
https://nokmali.com/de/rauhnaechte/06
https://nokmali.com/de/rauhnaechte/07
https://nokmali.com/de/rauhnaechte/08
https://nokmali.com/de/rauhnaechte/09
https://nokmali.com/de/rauhnaechte/10
https://nokmali.com/de/rauhnaechte/11
https://nokmali.com/de/rauhnaechte/12
```

Each QR destination opens a real, standalone HTML page for that recording, with its own title, player button and link back to the collection. GitHub Pages adds the trailing slash automatically. Playback starts after a tap, so the links work with mobile autoplay restrictions. No audio file is requested for an unpublished recording.

The previous `/de/meditation/` address forwards to the new collection; old `#meditation-01` through `#meditation-12` links forward to the matching numbered page. With JavaScript disabled, the old address falls back to the collection. Do not print production QR codes until the public URL has been deployed and checked.

## First recording

Exercise 01, **Mit Stabilität und einem Funken**, uses `meditations/Meditation1 - 02:11:2026, 17.43.mp3` (approximately 9 minutes 32 seconds). Its filename is URL-encoded in the collection; the generator adjusts the relative path for `/01/`. The recording starts only after the visitor taps play.

## Second recording

Exercise 02, **Über den Wolken**, uses `meditations/Meditation2 - 02:11:2026, 18.14.mp3`. It is available from the collection and `/de/rauhnaechte/02/`, and starts only after a tap.

## Third recording

Exercise 03, **Damals und Nun**, uses `meditations/Meditation3 - 03:11:2026, 11.54.mp3`. It is available from the collection and `/de/rauhnaechte/03/`, and starts only after a tap.


## Fourth recording

Exercise 04, **Der Raum der verborgenen Seiten**, uses `meditations/Meditation4 - 16:12:2026, 21.56.mp3`. It is available from the collection and `/de/rauhnaechte/04/`, and starts only after a tap.


## Fifth recording

Exercise 05, **Garten der Verbindungen**, uses `meditations/meditation5 - 17:12:2026, 14.50.mp3`. It is available from the collection and `/de/rauhnaechte/05/`, and starts only after a tap.


## Sixth recording

Exercise 06, **Mein Weg bis hierher**, uses `meditations/meditation6 - 29:12:2026, 17.06.mp3` (approximately 8 minutes 33 seconds). It is available from the collection and `/de/rauhnaechte/06/`, and starts only after a tap.


## Seventh recording

Exercise 07, **Bühne des Lebens**, uses `meditations/meditation7 - 30:12:2026, 12.06.mp3`. It is available from the collection and `/de/rauhnaechte/07/`, and starts only after a tap.


## Eighth recording

Exercise 08, **Begegnung am Fluss**, uses `meditations/meditation8 - 31:12:2026, 16.18.mp3`. It is available from the collection and `/de/rauhnaechte/08/`, and starts only after a tap.


## Ninth recording

Exercise 09, **Wohin ich mich streue**, uses `meditations/meditation9 - 01:01:2027, 19.49.mp3` (7 minutes 26 seconds). It is available from the collection and `/de/rauhnaechte/09/`, and starts only after a tap.


## Tenth recording

Exercise 10, **Lichtung der Klarheit**, uses `meditations/meditation10final - 02:01:2027, 19.18.mp3` (8 minutes 18 seconds). It is available from the collection and `/de/rauhnaechte/10/`, and starts only after a tap.
