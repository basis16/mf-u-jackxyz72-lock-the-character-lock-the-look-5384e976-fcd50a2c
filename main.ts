import { mkdirSync, writeFileSync } from "node:fs";

const entry = `1 CHAR LOCK (verbatim): [name/age/build/head-ratio/face/eyes/hair+hex/skin/mark/outfit+hex/prop], e.g. Mira/copper bob/yellow coat/freckle. Ref front/side/back+6 expr/poses/palette+hero.
2 STYLE: [medium/line/shading/palette/aspect/24fps]; same model/version/seed; attach ref+hero; char-ID/LoRA/adapter, fixed wt if avail.
3 SHOT: [CHAR]+[STYLE], [action+emotion], [place/time], [shot/lens/move], [light]; same wardrobe/prop/bg; start=approved frame. NEG: new face/hair/outfit/colors, age drift, extra fingers/limbs, morphing, flicker, text, watermark.
4 SOUND: 1 voice ID [age/accent/pitch/pace/tone]; dialogue first, trim pauses, lip-sync to audio; low ambience, ducked music, SFX on visible action, -14 LUFS.
5 QC: check face/outfit/prop vs ref; redo failures. Deflicker/fix hands/artifacts, interpolate 24/30fps, upscale 2x last, match color/grain; H.264, fixed res/fps.
6 FIX: drift>raise ref/LoRA,shorter shot; outfit>repeat hex; lip-sync>re-time,front 3/4; flicker>less motion,lock seed/bg.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
