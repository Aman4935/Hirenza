// Piper en_US-ljspeech-medium, 22050 Hz. Run inference off the render thread.
// Some static hosts publish only tracked files. Verify every external asset
// against the exact bytes used by the local build before executing it.
const integrity = {
  "lj.onnx": "sha256-b1KnUeI0mr56dnNesJ3Bh1KYx36iNC/9L+95/4G4fyI=",
  "ort-wasm-simd.wasm": "sha256-9TO18heQVj11VsYRw4NaxlhI7jJtomiarFTtfZzIxqQ=",
  "ort-wasm.wasm": "sha256-6+fsMn+DqrwH47WEh1Ikgcz/EJQfJBgqsEKNASNlL/I=",
  "ort.wasm.min.js": "sha256-kFM6P9cAbff4l8DWPEaJltpcjkMOOZZNkuvlhsSZZhQ=",
  "piper_phonemize.data": "sha256-KfECXrI6W1wZLNFKbvvORQlAL/JlQFBy7m99Ggm3j4w=",
  "piper_phonemize.js": "sha256-/vDC/EQtJP3vXHx8w31dojFEB2QP4Rqxv+NHxyPf8Zs=",
  "piper_phonemize.wasm": "sha256-t3fNEHqR0rzGoepG8sJqZip0BzlP6EWJGYrqqD3XqdY="
};
const origin = {
  ort: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/",
  piper: "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/",
  model: "https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ljspeech/medium/en_US-ljspeech-medium.onnx"
};
let session, phonemeData, phonemeWasm;
async function initialize() {
  const local = (await fetch("neural/ort.wasm.min.js",{method:"HEAD"})).ok;
  async function resource(file) {
    const url = file === "lj.onnx" ? origin.model :
      (file.startsWith("ort") ? origin.ort : origin.piper) + file;
    const response = await fetch(local ? "neural/" + file : url, {
      integrity: integrity[file], credentials: "omit", referrerPolicy: "no-referrer",
      cache: "force-cache"
    });
    if (!response.ok) throw Error("Voice asset unavailable: " + file);
    return response.arrayBuffer();
  }
  const wasm = WebAssembly.validate(new Uint8Array([
    0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11
  ])) ? "ort-wasm-simd.wasm" : "ort-wasm.wasm";
  const [runtime, parser, binary, data, engine, model] = await Promise.all([
    "ort.wasm.min.js","piper_phonemize.js",wasm,"piper_phonemize.data",
    "piper_phonemize.wasm","lj.onnx"
  ].map(resource));
  const objectUrl = (buffer,type) => URL.createObjectURL(new Blob([buffer], {type}));
  importScripts(objectUrl(runtime,"text/javascript"),objectUrl(parser,"text/javascript"));
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = wasm.includes("simd");
  ort.env.wasm.wasmPaths = {[wasm]:objectUrl(binary,"application/wasm")};
  phonemeData = data;
  phonemeWasm = engine;
  return ort.InferenceSession.create(new Uint8Array(model),{executionProviders:["wasm"]});
}
async function synthesize(text) {
  const ids = [];
  const phonemes = await createPiperPhonemize({
    wasmBinary: phonemeWasm,
    getPreloadedPackage: () => phonemeData.slice(0),
    print: line => ids.push(...JSON.parse(line).phoneme_ids),
  });
  phonemes.callMain(["-l","en","--input",JSON.stringify([{text}]),"--espeak_data","/espeak-ng-data"]);
  if (!ids.length) throw Error("No speech");
  const {output} = await session.run({
    input: new ort.Tensor("int64", BigInt64Array.from(ids, BigInt), [1, ids.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.of(BigInt(ids.length)), [1]),
    scales: new ort.Tensor("float32", Float32Array.of(0.62,1.035,0.39), [3])
  });
  return output.data.slice();
}
let loading;
onmessage = async ({data}) => {
  if (data === null) {
    loading ??= initialize();
    loading.catch(() => { loading = null; });
    return;
  }
  try {
    session ??= await (loading ??= initialize());
    const pcm = await synthesize(data);
    postMessage(pcm,[pcm.buffer]);
  } catch(error) {
    postMessage({error: String(error)});
  }
};
