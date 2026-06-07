import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

const lines = {
  red:    "让我想想",
  yellow: "你看一下",
  green:  "好啦",
};

const tts = new MsEdgeTTS({ enableLogger: false });
await tts.setMetadata("zh-CN-XiaoxiaoNeural", OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

for (const [name, text] of Object.entries(lines)) {
  const path = `src-tauri/sounds/${name}.mp3`;
  const { audioStream } = await tts.toStream(text);
  await pipeline(audioStream, createWriteStream(path));
  console.log(`${name}.wav <- "${text}"`);
}
await tts.close();
console.log("Done");
