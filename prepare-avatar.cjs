// Use the pinned SDK's lower-level modules so narration, the mouth and
// hands-free capture share Hirenza's single Web Audio clock and cancel token.
const fs = require("node:fs");
const root = "node_modules/@interviewflowai/talking-avatar";
const dist = root + "/dist";
const map = JSON.parse(
  fs.readFileSync(
    dist +
      "/" +
      fs.readdirSync(dist).find((n) => /^TalkingAvatar-.*\.js\.map$/.test(n)),
  ),
);
fs.mkdirSync(".avatar-build", { recursive: true });
for (const name of [
  "visemeDetector",
  "visemeModel",
  "coarticulation",
  "resampler",
  "renderer",
]) {
  const i = map.sources.indexOf("../src/" + name + ".ts");
  if (!map.sourcesContent[i]) throw new Error("Missing avatar source: " + name);
  fs.writeFileSync(".avatar-build/" + name + ".ts", map.sourcesContent[i]);
}
const out = "public/assets/interviewer";
fs.mkdirSync(out, { recursive: true });
for (const file of [
  "viseme-model.bin",
  "avatars/female.glb",
  "avatars/male.glb",
]) {
  fs.copyFileSync(dist + "/" + file, out + "/" + file.split("/").pop());
}
fs.writeFileSync(
  out + "/credits.txt",
  ["/LICENSE", "/dist/avatars/LICENSE"]
    .map((f) => fs.readFileSync(root + f, "utf8"))
    .join("\n"),
);
