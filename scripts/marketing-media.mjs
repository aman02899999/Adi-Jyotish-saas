import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const [draftPath] = process.argv.slice(2);
if (!draftPath) throw new Error("Usage: node scripts/marketing-media.mjs <draft.json>");
const { topic, date, headlineHindi } = JSON.parse(await readFile(draftPath, "utf8"));
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    ![topic, headlineHindi].every((value) => typeof value === "string" && value.length > 0 && value.length <= 100)) {
  throw new Error("Invalid marketing draft");
}

const output = dirname(draftPath);
const poster = join(output, `${date}-poster.png`);
const short = join(output, `${date}-short.mp4`);

function escapeMarkup(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function textLayer(value, font, color, top, width = 850) {
  const input = await sharp({
    text: {
      text: `<span foreground="${color}">${escapeMarkup(value)}</span>`,
      font, width, align: "center", rgba: true,
    },
  }).png().toBuffer();
  const dimensions = await sharp(input).metadata();
  return { input, top, left: Math.round((1080 - dimensions.width) / 2) };
}

async function render(height, filename) {
  const offset = Math.round((height - 1350) / 2);
  const layers = await Promise.all([
    textLayer("ADI JYOTISH GURU", "Noto Sans Bold 32", "#ffce7c", 180 + offset),
    textLayer(headlineHindi, "Noto Sans Devanagari Bold 86", "#fff6e5", 375 + offset),
    textLayer(topic, "Noto Sans 52", "#e3eee6", 690 + offset),
    textLayer("Explore the free tool", "Noto Sans 37", "#e3eee6", 1000 + offset),
    textLayer("Astronomers.in", "Noto Sans Bold 44", "#ffce7c", 1075 + offset),
  ]);
  const rule = { input: { create: { width: 100, height: 4, channels: 4, background: "#ffce7c" } }, top: 306 + offset, left: 490 };
  return sharp({ create: { width: 1080, height, channels: 3, background: "#173b32" } })
    .composite([rule, ...layers]).png().toFile(filename);
}

await render(1350, poster);
const frame = join(output, `${date}-short-cover.png`);
await render(1920, frame);
execFileSync("ffmpeg", [
  "-hide_banner", "-loglevel", "error", "-y", "-loop", "1", "-framerate", "24", "-i", frame,
  "-t", "8", "-c:v", "libx264", "-threads", "2", "-pix_fmt", "yuv420p", "-movflags", "+faststart", short,
], { stdio: "inherit", timeout: 60_000 });
