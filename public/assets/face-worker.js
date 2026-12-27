// Ultra-Light-Fast-Generic-Face-Detector-1MB, RFB-320 (see face-LICENSE.txt).
// Only an aggregate count leaves this worker. Never send camera pixels over HTTP.
async function loadDetector() {
  const files = ["ort.wasm.min.js", WebAssembly.validate(new Uint8Array([
    0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11
  ])) ? "ort-wasm-simd.wasm" : "ort-wasm.wasm"];
  const hashes = {
    "ort-wasm-simd.wasm": "sha256-9TO18heQVj11VsYRw4NaxlhI7jJtomiarFTtfZzIxqQ=",
    "ort-wasm.wasm": "sha256-6+fsMn+DqrwH47WEh1Ikgcz/EJQfJBgqsEKNASNlL/I=",
    "ort.wasm.min.js": "sha256-kFM6P9cAbff4l8DWPEaJltpcjkMOOZZNkuvlhsSZZhQ="
  };
  const [js, wasm] = await Promise.all(files.map(async file => {
    for (const root of ["neural/", "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/"]) {
      try {
        const response = await fetch(root + file, {integrity: hashes[file], credentials:"omit",
          referrerPolicy:"no-referrer", signal:AbortSignal.timeout(15000)});
        if (response.ok) return URL.createObjectURL(await response.blob());
      } catch {}
    }
    throw Error("Detector runtime unavailable");
  }));
  importScripts(js);
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = files[1].includes("simd");
  ort.env.wasm.wasmPaths = {[files[1]]: wasm};
  return ort.InferenceSession.create("face.onnx", {executionProviders:["wasm"]});
}

function countFaces(scores, boxes) {
  // Collapse duplicate overlapping proposals for each face.
  const candidates = [];
  for (let i=0; i<scores.length/2; i++) {
    if (scores[i*2+1] < 0.86) continue;
    const [x,y,r,b] = boxes.subarray(i*4,i*4+4);
    candidates.push({x,y,r,b,area:(r-x)*(b-y),score:scores[i*2+1]});
  }
  const [first,...others] = candidates.sort((a,b)=>b.score-a.score);
  if (!first) return 0;
  for (const box of others) {
    const w = Math.max(0, Math.min(first.r,box.r)-Math.max(first.x,box.x));
    const h = Math.max(0, Math.min(first.b,box.b)-Math.max(first.y,box.y));
    if (w*h < 0.3*(first.area+box.area-w*h)) return 2;
  }
  return 1;
}

loadDetector().then(model => {
  onmessage = async ({data}) => {
    try {
      const size = 320*240, input = new Float32Array(3*size);
      for (let i=0;i<size;i++) for (let c=0;c<3;c++)
        input[c*size+i] = (data[4*i+c]-127)/128;
      const result = await model.run({[model.inputNames[0]]:new ort.Tensor("float32",input,[1,3,240,320])});
      postMessage(countFaces(result.scores.data,result.boxes.data));
    } catch { postMessage("error"); }
  };
  postMessage("ready");
}).catch(()=>postMessage("error"));
