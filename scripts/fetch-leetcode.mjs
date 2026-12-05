// Runs in GitHub Actions (server side, so no browser CORS limits). Writes data/leetcode.json with real LeetCode data.
import { mkdir, writeFile } from "node:fs/promises";
const user = process.env.LC_USER || "Sagnic05";
const query = `query p($u:String!){matchedUser(username:$u){profile{ranking} submitStatsGlobal{acSubmissionNum{difficulty count}}} userContestRanking(username:$u){rating globalRanking attendedContestsCount}}`;
const r = await fetch("https://leetcode.com/graphql", { method: "POST", headers: { "Content-Type": "application/json", Referer: "https://leetcode.com/u/" + user + "/", "User-Agent": "Mozilla/5.0" }, body: JSON.stringify({ query, variables: { u: user } }) });
if (!r.ok) { console.error("LeetCode responded " + r.status); process.exit(1); }
const { data } = await r.json();
const u = data && data.matchedUser; if (!u) { console.error("User not found"); process.exit(1); }
const n = d => (u.submitStatsGlobal.acSubmissionNum.find(x => x.difficulty === d) || {}).count;
const c = data.userContestRanking;
const out = { user, easySolved: n("Easy"), mediumSolved: n("Medium"), hardSolved: n("Hard"), ranking: u.profile.ranking, contest: c ? { rating: c.rating, globalRanking: c.globalRanking, attended: c.attendedContestsCount } : null, updated: new Date().toISOString() };
await mkdir("data", { recursive: true }); await writeFile("data/leetcode.json", JSON.stringify(out, null, 2)); console.log(out);
