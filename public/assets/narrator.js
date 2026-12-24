// Piper en_US-ljspeech-medium, 22050 Hz. Run inference off the render thread.
importScripts("neural/ort.wasm.min.js", "neural/piper_phonemize.js");
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = new URL("neural/", location.href).href;
let session;
async function synthesize(text) {
  const ids = [];
  const phonemes = await createPiperPhonemize({
    locateFile: path => new URL("neural/" + path, location.href).href,
    print: line => ids.push(...JSON.parse(line).phoneme_ids),
  });
  phonemes.callMain(["-l","en","--input",JSON.stringify([{text}]),"--espeak_data","/espeak-ng-data"]);
  if (!ids.length) throw Error("No speech");
  const {output} = await session.run({
    input: new ort.Tensor("int64", BigInt64Array.from(ids, BigInt), [1, ids.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.of(BigInt(ids.length)), [1]),
    scales: new ort.Tensor("float32", Float32Array.of(0.667,1,0.333), [3])
  });
  return output.data.slice();
}
onmessage = async ({data}) => {
  try {
    session ??= await ort.InferenceSession.create("neural/lj.onnx",{executionProviders:["wasm"]});
    const pcm = await synthesize(data);
    postMessage(pcm,[pcm.buffer]);
  } catch(error) {
    postMessage({error: String(error)});
  }
};
