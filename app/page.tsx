import newsData from "./news-data.json";
import { HeroSprout, LogoSprout } from "./sprout";
import VisitorCounter from "./visitor-counter";

const youtubeUrl = "https://www.youtube.com/@hyakku_kuchihate";
const lineUrl = "https://store.line.me/stickershop/author/6197622/ja";

function formatDate(date: string | null) {
  if (!date) return null;
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "Asia/Tokyo",
  }).format(new Date(date));
}

const contactEmail = "nyokinyokicompany@gmail.com";

type PublicApp = {
  name: string;
  text: string;
  platform: string;
  url: string;
  art: "camera" | "feather";
};

// 公開済みのアプリ。カードを押すと配布ページへ移動する。
const publicApps: PublicApp[] = [
  {
    name: "AltAltAgent",
    text: "画面を撮って印をつけて、そのままAIチャットへ。Windowsアプリです。",
    platform: "Windows",
    url: "https://github.com/nyokinyokicompany/AltAltAgent-releases/releases/latest",
    art: "camera",
  },
  {
    name: "Feather PDF",
    text: "羽みたいに軽い、Android用のPDFビューア。無料で使えます。",
    platform: "Android",
    url: "https://github.com/nyokinyokicompany/feather-pdf",
    art: "feather",
  },
];

const developingApps = [
  { name: "NyokiDouga", text: "動画編集アプリ" },
  { name: "OBSPause", text: "録画一時停止のお知らせ" },
  { name: "GameTranslator", text: "ゲーム画面の翻訳" },
];

export default function Home() {
  const lineNews = newsData.items.filter((item) => item.kind === "line");
  const youtubeNews = newsData.items.filter((item) => item.kind === "youtube");

  return (
    <div className="page" id="top">
      <header className="site-header">
        <a className="logo" href="#top" aria-label="ニョキニョキカンパニー ページの先頭へ">
          <LogoSprout />
          <span>ニョキニョキカンパニー</span>
        </a>
        <nav aria-label="メインメニュー">
          <a className="pill" href="#apps">アプリ</a>
          <a className="pill" href="#news">新着</a>
          <a className="pill" href="#developing">開発中</a>
          <a className="contact" href={`mailto:${contactEmail}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="2" y="4.5" width="20" height="15" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            お問い合わせ
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="morning" aria-hidden="true" />
          <div className="hero-copy">
            <h1>
              あったらいいな、を
              <br />
              <em>ニョキっと</em>かたちに。
            </h1>
            <p>
              ちいさな会社が、ちいさく便利なアプリを
              <br />
              ひとつずつ育てています。
            </p>
            <div className="hero-buttons">
              <a className="button" href="#apps">
                アプリを見てみる
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 3v14m-6-6 6 6 6-6" />
                </svg>
              </a>
              <a className="button line" href={lineUrl} target="_blank" rel="noopener noreferrer" aria-label="LINE STORE ニョキニョキカンパニーのLINEスタンプを見る">
                <span className="button-mark" aria-hidden="true">LINE</span>スタンプ
              </a>
              <a className="button youtube" href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="代表個人のYouTube ニョキニョキチャンネルを見る">
                <span className="button-mark" aria-hidden="true" />代表YouTube（個人）
              </a>
            </div>
          </div>
          <HeroSprout />
        </section>

        <section className="section" id="apps" aria-labelledby="apps-title">
          <h2 id="apps-title">アプリ<span className="english" lang="en">Apps</span></h2>
          <div className="app-grid">
            {publicApps.map((app) => (
              <a className="app-card" href={app.url} target="_blank" rel="noopener noreferrer" key={app.name}>
                <span className={`app-object ${app.art}`} aria-hidden="true" />
                <span className="tag">{app.platform}・GitHubで公開中</span>
                <h3>{app.name}</h3>
                <p>{app.text}</p>
                <span className="go">見てみる <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </section>

        <section className="section" id="news" aria-labelledby="news-title">
          <h2 id="news-title">新着<span className="english" lang="en">LINE Stickers</span></h2>
          <p className="section-lead">ニョキニョキカンパニーの新しいLINEスタンプです。</p>
          <div className="news-grid">
            {lineNews.map((item) => {
              const date = formatDate(item.published);
              return (
                <a className={`news-card ${item.kind}`} href={item.url} target="_blank" rel="noopener noreferrer" key={`${item.kind}-${item.id}`}>
                  <span className="news-thumb">
                    <img src={item.image} alt="" loading="lazy" />
                    <span className="news-kind">LINEスタンプ</span>
                  </span>
                  <span className="news-body">
                    {date ? <time dateTime={item.published ?? undefined}>{date}</time> : <span className="news-new">NEW</span>}
                    <strong>{item.title}</strong>
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <section className="section" id="developing" aria-labelledby="developing-title">
          <h2 id="developing-title">いま育てているもの<span className="english" lang="en">In progress</span></h2>
          <ul className="dev-list">
            {developingApps.map((app) => (
              <li key={app.name}>
                <b>{app.name}</b>
                {app.text}
                <span className="wip">鋭意開発中</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section section-personal" id="personal-youtube" aria-labelledby="personal-youtube-title">
          <h2 id="personal-youtube-title">
            代表の個人YouTube
            <span className="personal-badge">個人運営</span>
          </h2>
          <p className="section-lead">
            代表が個人の趣味で運営しているゲーム実況チャンネルです（ニョキニョキカンパニーの事業とは別です）。
          </p>
          <div className="news-grid">
            {youtubeNews.map((item) => {
              const date = formatDate(item.published);
              return (
                <a className={`news-card ${item.kind}`} href={item.url} target="_blank" rel="noopener noreferrer" key={`${item.kind}-${item.id}`}>
                  <span className="news-thumb">
                    <img src={item.image} alt="" loading="lazy" />
                    <span className="news-kind">個人YouTube</span>
                  </span>
                  <span className="news-body">
                    {date ? <time dateTime={item.published ?? undefined}>{date}</time> : <span className="news-new">NEW</span>}
                    <strong>{item.title}</strong>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href={`mailto:${contactEmail}`}>お問い合わせ</a>
        <VisitorCounter />
        <small>© ニョキニョキカンパニー</small>
      </footer>
    </div>
  );
}
