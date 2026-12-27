// Camera pixels are processed locally. Only counts and flags leave the worker.
async function initialize() {
  const manifest=await (await fetch("vision-assets.json")).json();
  const files={};
  await Promise.all(Object.entries(manifest).map(async ([name,[url,integrity]])=>{
    for(const path of ["neural/vision/"+name,url]){
      try {
        const response=await fetch(path,{integrity,credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(25000)});
        if(response.ok) {
          files[name]=new Uint8Array(await response.arrayBuffer());
          return;
        }
      } catch {}
    }
    throw Error("Missing vision asset");
  }));
  const blob=(file,type="text/javascript")=>URL.createObjectURL(new Blob([files[file]],{type}));
  self.exports={};
  importScripts(blob("vision_bundle.cjs"));
  const runtime={
    wasmLoaderPath:blob("vision_wasm_internal.js"),
    wasmBinaryPath:blob("vision_wasm_internal.wasm","application/wasm")
  };
  const faces=await self.exports.FaceLandmarker.createFromOptions(runtime,{
    baseOptions:{modelAssetBuffer:files["face_landmarker.task"]},numFaces:3,
    outputFacialTransformationMatrixes:true,minFaceDetectionConfidence:0.65
  });
  const phones=await self.exports.ObjectDetector.createFromOptions(runtime,{
    baseOptions:{modelAssetBuffer:files["efficientdet_lite0.tflite"]},
    scoreThreshold:0.55,categoryAllowlist:["cell phone"]
  });
  return {faces,phones};
}

// Conservative off-axis estimate. Ignore small faces, closed eyes and ordinary reading movements.
function lookingAway(result) {
  const points=result.faceLandmarks[0], m=result.facialTransformationMatrixes[0]?.data;
  if(!m || !points?.[477] || Math.abs(points[33].x-points[263].x)<0.085) return false;
  const yaw=Math.atan2(m[8],m[10]), pitch=Math.atan2(-m[9],Math.hypot(m[8],m[10]));
  if(Math.abs(yaw)>0.57 || Math.abs(pitch)>0.55) return true;
  function eye(left,right,top,bottom,iris){
    const dx=points[right].x-points[left].x,dy=points[right].y-points[left].y;
    if(Math.abs(points[top].y-points[bottom].y)<0.13*Math.abs(dx)) return 0;
    return ((points[iris].x-points[left].x)*dx+(points[iris].y-points[left].y)*dy)/(dx*dx+dy*dy)-0.5;
  }
  const a=eye(33,133,159,145,468), b=eye(362,263,386,374,473);
  return a*b>0 && Math.min(Math.abs(a),Math.abs(b))>0.19;
}
initialize().then(({faces,phones})=>{
  onmessage=({data})=>{
    try {
      const image=new ImageData(data,320,240);
      const result=faces.detect(image);
      const count=result.faceLandmarks.length;
      const phone=phones.detect(image).detections.length>0;
      postMessage({count,phone,away:count===1 && lookingAway(result)});
    } catch(error){console.error(error);postMessage("error");}
  };
  postMessage("ready");
}).catch(error=>{console.error(error);postMessage("error");});
