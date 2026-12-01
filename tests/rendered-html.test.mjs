import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { load } from "js-yaml";

const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
const news = JSON.parse(await readFile(new URL("../app/news-data.json", import.meta.url), "utf8"));
const visitorCounter = await readFile(new URL("../app/visitor-counter.tsx", import.meta.url), "utf8");
const sprout = await readFile(new URL("../app/sprout.tsx", import.meta.url), "utf8");

test("会社名とキャッチコピーがある", () => {
  assert.match(page, /ニョキニョキカンパニー/);
  assert.match(page, /あったらいいな、を/);
  assert.match(page, /ニョキっと/);
});

test("公開中のアプリはカードから配布ページへ移動できる", () => {
  assert.match(page, /AltAltAgent/);
  assert.match(page, /github\.com\/nyokinyokicompany\/AltAltAgent-releases\/releases\/latest/);
  assert.match(page, /Feather PDF/);
  assert.match(page, /github\.com\/nyokinyokicompany\/feather-pdf/);
  assert.match(page, /className="app-card" href=\{app\.url\} target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /GitHubで公開中/);
});

test("開発中のアプリに鋭意開発中の札がある", () => {
  for (const name of ["NyokiDouga", "OBSPause", "GameTranslator"]) assert.match(page, new RegExp(name));
  assert.match(page, /鋭意開発中/);
  assert.match(page, /id="developing"/);
});

test("公開しないアプリや旧デザインの部品が載っていない", () => {
  assert.doesNotMatch(page, /相場|法人税|MiniGame/);
});

test("LINEスタンプの新着欄と代表個人のYouTube欄が明確に分かれている", () => {
  assert.match(page, /id="news"/);
  assert.match(page, /lineNews\.map/);
  assert.match(page, /href="#news"/);
  assert.match(page, /id="personal-youtube"/);
  assert.match(page, /youtubeNews\.map/);
  assert.match(page, /代表の個人YouTube/);
  assert.match(page, /ニョキニョキカンパニーの事業とは別です/);
  assert.doesNotMatch(layout, /YouTube/);
  assert.ok(news.items.some((item) => item.kind === "youtube"));
  assert.ok(news.items.some((item) => item.kind === "line"));
  assert.match(styles, /\.news-grid/);
  assert.match(styles, /\.section-personal/);
});

test("YouTubeチャンネル（個人表記）とLINE STOREへのリンクが正しい", () => {
  assert.match(page, /youtube\.com\/@hyakku_kuchihate/);
  assert.match(page, /store\.line\.me\/stickershop\/author\/6197622\/ja/);
  assert.match(page, /ニョキニョキチャンネル/);
  // トップの「アプリを見てみる」と同じ並びに、LINEスタンプと代表の個人YouTubeボタンがある
  const hero = page.slice(page.indexOf('className="hero-buttons"'), page.indexOf("<HeroSprout />"));
  assert.match(hero, /アプリを見てみる/);
  assert.match(hero, /className="button line" href=\{lineUrl\}/);
  assert.match(hero, /className="button youtube" href=\{youtubeUrl\}/);
  assert.match(hero, /代表YouTube（個人）/);
});

test("名刺の若葉がにょきにょき生えてポンと開く", () => {
  assert.match(sprout, /^"use client";/);
  assert.match(sprout, /M-1 4 C-25 4 -30 -10 -30 -19/);
  assert.match(sprout, /にょき にょき〜/);
  assert.match(sprout, /ポン！/);
  assert.match(sprout, /aria-label="若葉をもう一度生やす"/);
  assert.match(styles, /@keyframes stem/);
  assert.match(styles, /@keyframes leaf/);
});

test("動きを減らす設定では揺れ続ける動きだけ止める", () => {
  const reduced = styles.slice(styles.indexOf("@media (prefers-reduced-motion: reduce)"));
  assert.match(reduced, /\.grow \.sway \{ animation: none; \}/);
  assert.doesNotMatch(reduced, /\.grow \.stem/);
});

test("日本語と共有画像・アイコンの設定がある", () => {
  assert.match(layout, /<html lang="ja">/);
  assert.match(layout, /\/og\.png/);
  assert.match(layout, /\/sprout\.svg/);
});

test("小さい画面向けの表示調整がある", () => {
  assert.match(styles, /@media \(max-width: 560px\)/);
  assert.match(styles, /grid-template-columns: 1fr/);
});

test("GitHub Pages向けの静的公開設定がある", async () => {
  const config = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.match(config, /output: "export"/);
  assert.match(config, /basePath: isGitHubPages \? "\/company-site"/);
  assert.doesNotMatch(layout, /next\/headers/);
});

test("お問い合わせメールがある", () => {
  assert.match(page, /nyokinyokicompany@gmail\.com/);
  assert.match(page, /mailto:/);
  assert.match(page, />お問い合わせ</);
});

test("新着の自動更新処理が設定されている", async () => {
  const updater = await readFile(new URL("../scripts/update-news.mjs", import.meta.url), "utf8");
  const workflow = await readFile(new URL("../.github/workflows/update-news.yml", import.meta.url), "utf8");
  assert.match(updater, /feeds\/videos\.xml/);
  assert.match(updater, /stickershop\/author\/6197622/);
  assert.match(workflow, /cron:/);
});

test("新着の自動保存後はpush通知に頼らず公開処理が起動する", async () => {
  const updater = load(await readFile(new URL("../.github/workflows/update-news.yml", import.meta.url), "utf8"));
  const deploy = load(await readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8"));
  assert.ok(updater.on.schedule.length > 0);
  assert.deepEqual(deploy.on.workflow_run?.workflows, [updater.name]);
  assert.deepEqual(deploy.on.workflow_run.types, ["completed"]);
  assert.deepEqual(deploy.on.workflow_run.branches, ["main"]);
});

test("新着取得の成功時だけ公開し通常更新と手動公開も維持する", async () => {
  const deploy = load(await readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8"));
  const condition = deploy.jobs.deploy.if;
  assert.equal(typeof condition, "string");
  // この条件式で使う比較と論理演算はJavaScriptと共通なので、イベント別に実行して確かめる。
  const expression = condition.replace(/^\s*\$\{\{([\s\S]*)\}\}\s*$/, "$1");
  const canDeploy = (eventName, conclusion) => runInNewContext(expression, {
    github: { event_name: eventName, event: { workflow_run: { conclusion } } },
  }, { timeout: 1000 });
  assert.equal(canDeploy("workflow_run", "success"), true);
  for (const conclusion of ["failure", "cancelled", "skipped", "timed_out"]) {
    assert.equal(canDeploy("workflow_run", conclusion), false, conclusion);
  }
  assert.deepEqual(deploy.on.push.branches, ["main"]);
  assert.ok(Object.hasOwn(deploy.on, "workflow_dispatch"));
  assert.equal(canDeploy("push"), true);
  assert.equal(canDeploy("workflow_dispatch"), true);
});

test("公開時は新着保存前の履歴ではなく更新後のmainを取得する", async () => {
  const deploy = load(await readFile(new URL("../.github/workflows/deploy-pages.yml", import.meta.url), "utf8"));
  const checkout = deploy.jobs.deploy.steps.find((step) => step.uses?.startsWith("actions/checkout@"));
  assert.equal(checkout?.with?.ref, "main");
});

test("フッターに控えめな本日・累計カウンターがある", () => {
  assert.match(page, /<VisitorCounter \/>/);
  assert.ok(page.indexOf("<VisitorCounter />") > page.indexOf('className="site-footer"'));
  assert.match(visitorCounter, /nyoki-visitor-counter\.hyakku1\.chatgpt\.site\/api\/visit/);
  assert.match(visitorCounter, /TODAY/);
  assert.match(visitorCounter, /TOTAL/);
  assert.match(visitorCounter, /localStorage/);
  assert.match(visitorCounter, /30 \* 60 \* 1000/);
  assert.match(styles, /\.visitor-counter/);
  assert.match(styles, /font-size: 8px/);
});
