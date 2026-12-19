// Uploads the built zip to CurseForge. Used by .github/workflows/pack.yml.
//   node curseforge.mjs <zip> <toc> <changelog> <tag>
// Environment: CF_API_KEY (an API token), CF_PROJECT_ID, and CF_URL for tests.
// The upload API: https://support.curseforge.com/en/support/solutions/articles/9000197321
import { readFileSync } from "node:fs";
import { basename } from "node:path";

// CurseForge's game version type for WoW: Forever, as BigWigsMods/packager v2.7.0 uses it.
const FOREVER = 88568;

async function main() {
  const [zip, toc, changelogFile, tag] = process.argv.slice(2);
  const { CF_API_KEY: token, CF_PROJECT_ID: project, CF_URL: url = "https://wow.curseforge.com" } = process.env;
  if (!tag) throw new Error("usage: curseforge.mjs <zip> <toc> <changelog> <tag>");
  if (!token) throw new Error("the repository secret CF_API_KEY is not set");
  if (!/^\d+$/.test(project ?? "")) throw new Error("CF_PROJECT_ID must be the project's number");

  const version = tag.replace(/^v/, "");
  const releaseType = /-alpha/.test(version) ? "alpha" : version.includes("-") ? "beta" : "release";

  // The change log's section for this version.
  const sections = readFileSync(changelogFile, "utf8").replace(/\r\n/g, "\n").split(/^## /m).slice(1);
  const section = sections.find((s) => s.split("\n", 1)[0].trim() === version);
  if (!section) throw new Error(`${changelogFile} has no section "## ${version}"`);
  const changelog = section.slice(section.indexOf("\n") + 1).trim();

  // Interface 16001 is game version 1.60.1.
  const number = Number(/^## Interface:\s*(\d+)/m.exec(readFileSync(toc, "utf8"))?.[1]);
  if (!number) throw new Error(`${toc} has no Interface number`);
  const game = `${Math.floor(number / 10000)}.${Math.floor(number / 100) % 100}.${number % 100}`;
  const headers = { "X-Api-Token": token };
  const answer = await fetch(`${url}/api/game/wow/versions`, { headers });
  if (!answer.ok) throw new Error(`CurseForge refused the game version list: ${answer.status}`);
  const forever = (await answer.json()).filter((v) => v.gameVersionTypeID === FOREVER);
  let match = forever.find((v) => v.name === game);
  if (!match) {
    match = forever.sort((a, b) => b.id - a.id)[0];
    if (!match) throw new Error("CurseForge lists no WoW: Forever version");
    console.log(`::warning::CurseForge does not list ${game}; using ${match.name}`);
  }

  const form = new FormData();
  form.set("metadata", JSON.stringify({
    displayName: `Forever Trails ${version}`,
    changelog,
    changelogType: "markdown",
    releaseType,
    gameVersions: [match.id],
    relations: { projects: [{ slug: "polestar", type: "requiredDependency" }] },
  }));
  form.set("file", new Blob([readFileSync(zip)], { type: "application/zip" }), basename(zip));
  const upload = await fetch(`${url}/api/projects/${project}/upload-file`, { method: "POST", headers, body: form, redirect: "manual" });
  const text = await upload.text();
  if (upload.status !== 200) throw new Error(`CurseForge refused the upload: ${upload.status} ${text.slice(0, 500)}`);
  console.log(`Uploaded ${basename(zip)} as ${releaseType} for ${match.name}: ${text}`);
}

main().catch((error) => {
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
});
