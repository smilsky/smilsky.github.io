---
published: false
---

# Asset sources and licenses

## Maven Toys report images

The three 1600 × 900 originals in `src/assets/projects/` came from the `screenshots/` directory of the Maven Toys Retail Intelligence repository at `8285054fc0b59f6b06bb9525dc7dd71f9bbd8d3f`. The case study uses the fictional Mexico Toy Sales dataset from Maven Analytics. [Pinned project source](https://github.com/smilsky/maven-toys-retail-intelligence/tree/8285054fc0b59f6b06bb9525dc7dd71f9bbd8d3f) · [Inventory methodology](https://github.com/smilsky/maven-toys-retail-intelligence/blob/8285054fc0b59f6b06bb9525dc7dd71f9bbd8d3f/docs/inventory_methodology.md)

| Source filename | SHA-256 |
| --- | --- |
| `executive_overview.png` | `f5bc53c4c5c59b8d108c6abeeafc78b578db941ceda715d013dae84655ffb710` |
| `commercial_performance.png` | `8b219c190e805b9aee7d8e2a20dbcdced7f28cce513de0858c4ce6c721bdbfc6` |
| `inventory_intelligence.png` | `7d52b3a2e3fb85c05155eff887d7337aa3cc3ccf7d8200b5bbaadcf6a3ca653c` |

## Portfolio images and artwork

- The owner supplied and approved `src/assets/portrait.jpg` for the About page.
- The AS mark and retired `src/assets/contours.svg` originated in the Concept A exploration. The original wave remains available as an editable reference.
- `src/assets/global-data-network.svg` uses a cropped equirectangular view of simplified coastlines from Natural Earth's public-domain 1:110m land data at tag `v5.1.2`. The owner's mockup guides the art direction. The arcs and their endpoints are decorative. They represent no business connections, personal locations or measured data. [Pinned land geometry](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.2/geojson/ne_110m_land.geojson) · [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)
- The historical article images and compatibility assets come from the original portfolio. The four approved cover replacements are recorded in `6041373`. The retained original articles in `_posts/` hold their source references.

### Regenerate the map images

After editing the SVG, run this from the repository root with the locked dependencies installed. Sharp rasterizes the lighting at high resolution, then resamples the transparent artwork for standard and high-density displays.

```sh
node --input-type=module <<'JS'
import sharp from 'sharp';

const master = await sharp('src/assets/global-data-network.svg', { density: 192 })
  .blur(1.05)
  .png()
  .toBuffer();

for (const width of [624, 1248]) {
  await sharp(master)
    .resize({ width, kernel: 'mitchell' })
    .avif({ quality: 64, effort: 6, chromaSubsampling: '4:4:4' })
    .toFile(`src/assets/global-data-network-${width}.avif`);
}
JS
```

## Fonts

Both families are distributed under the SIL Open Font License. Font files and license texts are in `src/assets/`. Public license URLs are `/font-licenses/dm-sans.txt` and `/font-licenses/ibm-plex-mono.txt`.

| Family | Original distribution | License in this repository |
| --- | --- | --- |
| DM Sans | [Fontsource variable Latin](https://cdn.jsdelivr.net/fontsource/fonts/dm-sans:vf@latest/latin-wght-normal.woff2) | [OFL](../src/assets/dmsans-OFL.txt) |
| IBM Plex Mono | [Fontsource Latin medium](https://cdn.jsdelivr.net/fontsource/fonts/ibm-plex-mono@latest/latin-500-normal.woff2) | [OFL](../src/assets/ibmplexmono-OFL.txt) |

See `docs/design/SOURCES.md` on `portfolio-redesign` at `60413739fc077433ddbab2739b00b7cad1bb467f` for sources and licenses specific to the archived prototypes.
