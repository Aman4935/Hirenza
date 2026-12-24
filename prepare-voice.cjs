// Only weights and static runtime assets are fetched. No prompt leaves the browser.
const fs = require("node:fs");
const { createHash } = require("node:crypto");
const dir = "public/assets/neural/";
fs.mkdirSync(dir, {recursive:true});
for (const [src, files] of [
  ["@diffusionstudio/piper-wasm/build", ["piper_phonemize.js","piper_phonemize.data","piper_phonemize.wasm"]],
  ["onnxruntime-web/dist", ["ort.wasm.min.js","ort-wasm-simd.wasm","ort-wasm.wasm"]]
]) for(const file of files) fs.copyFileSync("node_modules/"+src+"/"+file,dir+file);
const target = dir+"lj.onnx";
const valid = bytes => createHash("sha256").update(bytes).digest("hex") === "6f52a751e2349abe7a76735eb09dc1875298c77ea2342ffd2fef79ff81b87f22";
async function provision(){
  if(fs.existsSync(target) && valid(fs.readFileSync(target))) return;
  fs.rmSync(target,{force:true});
  const response = await fetch("https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ljspeech/medium/en_US-ljspeech-medium.onnx",{signal:AbortSignal.timeout(90000)});
  if(!response.ok) throw Error("Voice download "+response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if(!valid(bytes)) throw Error("Voice model checksum mismatch");
  fs.writeFileSync(target,bytes);
}
provision().catch(e=>{console.error(e);process.exitCode=1});
