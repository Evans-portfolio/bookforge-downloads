# BookForge for Mac

**Your audio. Your books. Your way.**

Create a chaptered M4B audiobook from MP3 files on your Mac. Arrange chapters, add cover art and edit book details offline, then listen in Apple Books.

## Download

[Visit the BookForge website](https://evans-portfolio.github.io/bookforge-downloads/)

[Browse official releases](https://github.com/Evans-portfolio/bookforge-downloads/releases)

If the release list is empty, the first signed and notarized build is still pending. No separate audio tools are required.

## Install on Apple silicon

1. Open the most recent stable release and download **BookForge-arm64.dmg**.
2. Open the disk image, drag BookForge into Applications and eject the image.
3. Launch BookForge from Applications.

The **BookForge-arm64.zip** asset is an alternative app archive. GitHub’s automatic source archives contain only the public download instructions.

## Verify the download

Download the matching .sha256 file into the same directory. In Terminal, open that directory and run:

```sh
shasum -a 256 -c BookForge-arm64.dmg.sha256
```

Expect `BookForge-arm64.dmg: OK`. If verification fails or macOS reports an unidentified developer, stop and check the release before installing.

## Third-party software

BookForge bundles [FFmpeg and FFprobe](https://ffmpeg.org/) under the GNU LGPL. The matching FFmpeg source archive, build script, license and notices are included in the app under Contents/Resources/Licenses/FFmpeg. In Finder, use Show Package Contents to access them.
