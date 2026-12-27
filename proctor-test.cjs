// Run against a disposable local server with Chromium fake camera support.
const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
(async()=>{
 const live=process.env.TEST_ORIGIN;
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
   ...(live && process.env.https_proxy ? {proxy:{server:process.env.https_proxy}}:{}),
   args:["--enable-unsafe-swiftshader","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"]});
 const p=await b.newPage();
 p.setDefaultTimeout(75000);
 const user={name:"guard"+Date.now(),password:crypto.randomBytes(16).toString("hex")};
 let created=false;
 const click=name=>p.getByRole("button",{name}).first().click();
 p.on("pageerror",e=>console.error(e));
 p.on("response",r=>{if(r.url().includes("/warning")||r.url().includes("face."))console.log(r.status(),r.url())});
 try{
  const samples=[process.env.PHONE_SAMPLE,process.env.FACE_SAMPLE,process.env.AWAY_SAMPLE];
  const simulate=samples.every(Boolean);
  if(simulate) await p.addInitScript(images=>{
    const original=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia=async cfg=>{
      if(!cfg.video)return original(cfg);
      const c=document.createElement("canvas");
      c.width=320;c.height=240;
      const ctx=c.getContext("2d");
      window.showSample=async index=>{
        const image=new Image();
        image.src="data:image/jpeg;base64,"+images[index];
        await image.decode();
        const ratio=Math.min(320/image.width,240/image.height),w=image.width*ratio,h=image.height*ratio;
        const draw=()=>{ctx.clearRect(0,0,320,240);ctx.drawImage(image,(320-w)/2,(240-h)/2,w,h);};
        clearInterval(window.drawTimer);
        draw();
        window.drawTimer=setInterval(draw,200);
      };
      await window.showSample(0);
      return c.captureStream(5);
    };
  },samples.map(f=>require("node:fs").readFileSync(f).toString("base64")));
  await p.goto(live||"http://127.0.0.1:8000");
  if(process.env.FACE_SAMPLE){
    const png=require("node:fs").readFileSync(process.env.FACE_SAMPLE).toString("base64");
    const counts=await p.evaluate(async png=>{
      const img=new Image();
      img.src="data:image/png;base64,"+png;
      await img.decode();
      const c=document.createElement("canvas");
      c.width=320;c.height=240;
      const ctx=c.getContext("2d"), worker=new Worker("/assets/face-worker.js");
      const read=()=>new Promise((resolve,reject)=>{
        worker.onmessage=e=>resolve(e.data);
        worker.onerror=()=>reject(Error("Worker error"));
        setTimeout(()=>reject(Error("Detector timeout")),45000);
      });
      if(await read()!=="ready")throw Error("Model failed");
      const result=[];
      for(let n=0;n<3;n++){
        ctx.clearRect(0,0,320,240);
        for(let i=0;i<n;i++)ctx.drawImage(img,i*160,40,160,160);
        worker.postMessage(ctx.getImageData(0,0,320,240).data);
        result.push(await read());
      }
      worker.terminate();
      return result;
    },png);
    console.log("Face counts",counts);
    assert.deepEqual(counts,[0,1,2]);
  }
  await click("Get started");
  for(const k of ["name","password","confirm"])await p.fill("[name="+k+"]",user[k]||user.password);
  await click("Create account");
  await p.getByRole("button",{name:/Start new interview/}).first().waitFor();
  created=true;
  await click("Start new interview");
  await p.locator("input[type=file]").setInputFiles({name:"resume.txt",mimeType:"text/plain",buffer:Buffer.from("Built a Python project using Redis.")});
  await p.getByText(/Text extracted/).waitFor();
  const warning = kind=>p.waitForResponse(r=>r.url().endsWith("/warning") && r.request().postDataJSON().kind===kind);
  const first = warning(simulate?"phone":"missing");
  await click("Start interview");
  await p.locator(".monitor").waitFor();
  assert.ok(await p.evaluate(()=>["copy","paste","cut","drop","contextmenu"].every(type=>!document.body.dispatchEvent(new Event(type,{bubbles:true,cancelable:true})))));
  await p.locator(".monitor").getByText(/Clipboard/).waitFor();
  await p.locator(".monitor").getByText(simulate?/Warning 1 of 3 · Mobile phone/:/Warning 1 of 3 · No face/).waitFor();
  assert.deepEqual(await (await first).json(),{count:1,closed:false});
  console.log("Clipboard and first camera warning OK");
  if(simulate){
    await p.waitForTimeout(4200);
    await p.evaluate(()=>window.showSample(1));
    await p.locator(".monitor").filter({hasText:"checks active"}).waitFor();
    await p.waitForTimeout(5200);
    const second = warning("away");
    await p.evaluate(()=>window.showSample(2));
    await p.locator(".monitor").getByText(/Warning 2 of 3 · Looking away/).waitFor();
    assert.deepEqual(await (await second).json(),{count:2,closed:false});
    console.log("Incident reset and looking-away warning OK");
  }
  const visible=hidden=>p.evaluate(hidden=>{
    Object.defineProperty(document,"hidden",{configurable:true,value:hidden});
    document.dispatchEvent(new Event("visibilitychange"));
  },hidden);
  for(let i=simulate?1:0;i<2;i++){
    const result=warning("tab");
    await visible(true);
    await visible(true);
    const response=await result;
    assert.deepEqual(await response.json(),{count:i+2,closed:i===1});
    await visible(false);
    if(i===0)await p.locator(".monitor").getByText(/Warning 2 of 3/).waitFor();
  }
  await p.getByText(/cannot be resumed/).waitFor();
  assert.equal(await p.getByText(/^Warning [123] ·/).count(),3);
  assert.equal(await p.locator(".studio").count(),0);
  assert.ok(await p.evaluate(()=>document.body.dispatchEvent(new Event("paste",{bubbles:true,cancelable:true}))));
  console.log("Warning, termination and cleanup OK");
 } finally {
  if(created)console.log("Account cleanup",await p.evaluate(async password=>(await fetch("/api/account",{method:"POST",headers:{"Content-Type":"application/json","X-Hirenza":"1"},body:JSON.stringify({action:"delete",password})})).status,user.password));
  await b.close();
 }
})().catch(err=>{console.error(err);process.exitCode=1});
