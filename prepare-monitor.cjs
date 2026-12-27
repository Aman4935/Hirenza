const assets = require("./public/assets/vision-assets.json");
const fs = require("fs");
const crypto = require("crypto");
const dir = "public/assets/neural/vision/";
fs.mkdirSync(dir,{recursive:true});
async function prepare([file,[url,hash]]) {
  const valid = bytes => "sha256-"+crypto.createHash("sha256").update(bytes).digest("base64")===hash;
  if(fs.existsSync(dir+file) && valid(fs.readFileSync(dir+file))) return;
  const response = await fetch(url,{signal:AbortSignal.timeout(60000)});
  const bytes = Buffer.from(await response.arrayBuffer());
  if(!response.ok || !valid(bytes)) throw Error("Invalid vision asset "+file);
  fs.writeFileSync(dir+file,bytes);
}
Promise.all(Object.entries(assets).map(prepare)).catch(error=>{ console.error(error); process.exitCode=1; });
