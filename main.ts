import { mkdirSync, writeFileSync } from "node:fs";

const entry = "1 LOCK: Make one reference sheet: front/side/back, expressions, outfit, palette hex, proportions, signature prop. Name anchors: 'Mira: copper bob, green eyes, yellow raincoat, freckle left cheek.'\n2 SCENE PROMPT: '[anchors verbatim], [action], [setting], [shot size/camera move], [lighting], same 2D style, consistent face/outfit' + attach the reference sheet every generation.\n3 CONTINUITY: Same seed/model/version; never redesign in text - change only action/setting/camera. Log scene, seed, prompt, approved frame; use last approved frame as next start frame.\n4 VOICE: Fixed voice profile (age, accent, pace, tone) + same TTS voice ID; generate dialogue first, lip-sync to audio, simple mouth shapes, subtitles last.\n5 NEGATIVE: different face/hair/outfit, extra fingers/limbs, morphing, watermark, text.\n6 FINISH: Upscale once, match color/grain across cuts, export same fps/resolution.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
