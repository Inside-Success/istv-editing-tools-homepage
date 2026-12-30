"use client";

import { useSyncExternalStore } from "react";

type Platform = "windows" | "mac";
type CutSheetRelease = { version: string; url: string } | null;

const DESKTOP_REPO = "Inside-Success/istv-reel-editor-desktop";
const PLUGIN_REPO = "Inside-Success/istv-reels-tool-plugin";
const PODCAST_DOWNLOAD = "https://podcast-plugin.insidesuccess.ai/v1/podcast/plugin/public-download";
const CLIPPER_DOWNLOADS = "https://vmt.insidesuccess.ai/downloads/premiere";
// These two panels have no release feed. For a new version, add its .ccx to
// public/downloads and change the version here.
const YOUTUBE_VERSION = "1.0.17";
const DOCUMENTARY_VERSION = "0.1.3";
const d = (repo: string, f: string) => `https://github.com/${repo}/releases/latest/download/${f}`;

const files = {
  desktop: [
    { os: "windows", label: "Windows", note: "64-bit installer", url: d(DESKTOP_REPO, "ISTV-Reel-Editor-Setup.exe") },
    { os: "mac", label: "Mac, Apple Silicon", note: "M1 or newer", url: d(DESKTOP_REPO, "ISTV-Reel-Editor-arm64.dmg") },
    { os: "mac", label: "Mac, Intel", note: "Older Macs", url: d(DESKTOP_REPO, "ISTV-Reel-Editor-x64.dmg") },
  ],
  premiere: [
    { os: "windows", label: "Windows", note: "64-bit ZIP", url: d(PLUGIN_REPO, "ISTV-Reel-Tool-win-x64.zip") },
    { os: "mac", label: "Mac, Apple Silicon", note: "M1 or newer", url: d(PLUGIN_REPO, "ISTV-Reel-Tool-mac-arm64.zip") },
    { os: "mac", label: "Mac, Intel", note: "Older Macs", url: d(PLUGIN_REPO, "ISTV-Reel-Tool-mac-x64.zip") },
  ],
  clipper: [
    { os: "windows", label: "Windows", note: "64-bit ZIP", url: `${CLIPPER_DOWNLOADS}/ISTV-Social-Clipper-win-x64.zip` },
    { os: "mac", label: "Mac, Apple Silicon", note: "M1 or newer", url: `${CLIPPER_DOWNLOADS}/ISTV-Social-Clipper-mac-arm64.zip` },
    { os: "mac", label: "Mac, Intel", note: "Older Macs", url: `${CLIPPER_DOWNLOADS}/ISTV-Social-Clipper-mac-x64.zip` },
  ],
} as const;

const subscribe = () => () => {};
const browserPlatform = (): Platform | null => /Windows/i.test(navigator.userAgent) ? "windows" : /Mac/i.test(navigator.userAgent) ? "mac" : null;
const serverPlatform = (): Platform | null => null;

function FileRow({ label, note, url, mine, fileName }: { label: string; note: string; url: string; mine: boolean; fileName?: string }) {
  return (
    <a className={mine ? "file-row mine" : "file-row"} href={url} download>
      <span className="file-text">
        <strong>{label}{mine && <em>Your computer</em>}</strong>
        <small>{note} · {fileName || url.split("/").at(-1)}</small>
      </span>
      <span className="file-go" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </a>
  );
}

export default function DownloadSelector({ pluginVersion, cutSheetRelease }: {
  pluginVersion: string | null;
  cutSheetRelease: CutSheetRelease;
}) {
  const platform = useSyncExternalStore(subscribe, browserPlatform, serverPlatform);
  const cls = (extra = "") => `glass dl-card${extra}`;

  return (
    <div className="dl-grid">
      <article className={cls()} id="dl-desktop" aria-labelledby="dl-desktop-h">
        <header className="dl-head">
          <h3 id="dl-desktop-h">Reels desktop app</h3>
          <span className="chip">Standalone</span>
        </header>
        <p className="dl-sum">Find reel moments outside Premiere.</p>
        <div className="file-list">
          {files.desktop.map((f) => <FileRow key={f.url} {...f} mine={f.os === platform} />)}
        </div>
        <ul className="dl-notes">
          <li>Needs a connection to the ISTV backend.</li>
          <li>Your browser may ask you to confirm a download from GitHub.</li>
        </ul>
      </article>

      <article className={cls()} id="dl-premiere" aria-labelledby="dl-premiere-h">
        <header className="dl-head">
          <h3 id="dl-premiere-h">Reels for Premiere</h3>
          <span className="chip">{pluginVersion ? `v${pluginVersion}` : "Premiere 2021+"}</span>
        </header>
        <p className="dl-sum">Build vertical reels inside Premiere Pro.</p>
        <p className="dl-sum"><strong>Already have it?</strong> Install this version by hand once, because Check updates fails in versions before 1.4.0-build.9. After that, Check updates works.</p>
        <div className="file-list">
          {files.premiere.map((f) => <FileRow key={f.url} {...f} mine={f.os === platform} />)}
        </div>
        <ol className="dl-notes steps">
          <li>Close Premiere and unzip the file.</li>
          <li>On Windows, run <code>install.bat</code>. On Mac, right-click <code>install.command</code> and choose Open.</li>
          <li>Reopen Premiere and open Window, Extensions, ISTV Reel Tool. Enter the access token from your admin if asked.</li>
        </ol>
      </article>

      <article className={cls(" dl-dark")} id="dl-cutsheet" aria-labelledby="dl-cutsheet-h">
        <header className="dl-head">
          <h3 id="dl-cutsheet-h">AI Episode Editor</h3>
          <span className="chip chip-glow">{cutSheetRelease ? `Beta v${cutSheetRelease.version}` : "Beta"}</span>
        </header>
        <p className="dl-sum">A separate Premiere plugin, not the Reels panel. One ZIP for Windows and Mac.</p>
        <div className="file-list">
          {cutSheetRelease
            ? <FileRow label="Windows and Mac" note="Premiere Pro 25.6+" url={cutSheetRelease.url} mine={false} />
            : <p className="file-empty" role="status">The AI Episode Editor download is not published yet. Check back soon, or ask your admin for the beta build.</p>}
        </div>
        <ol className="dl-notes steps">
          <li>Needs Premiere Pro 25.6+ and Creative Cloud Desktop.</li>
          <li>Unzip and open the included <code>.ccx</code> file.</li>
          <li>Find it under Window, UXP Plugins, ISTV AI Episode Editor.</li>
          <li>Voice-over needs a team token from your admin. Later updates install from Check Update in the panel.</li>
        </ol>
      </article>

      <article className={cls()} id="dl-podcast" aria-labelledby="dl-podcast-h">
        <header className="dl-head">
          <h3 id="dl-podcast-h">Podcast Editor</h3>
          <span className="chip">Premiere Pro 25.6+</span>
        </header>
        <p className="dl-sum">Build a speaker-led podcast edit inside Premiere Pro. One panel for Mac and Windows.</p>
        <div className="file-list">
          <FileRow label="Windows and Mac" note="Creative Cloud panel" fileName="ISTV-Podcast-Editor.ccx" url={PODCAST_DOWNLOAD} mine={false} />
        </div>
        <ol className="dl-notes steps">
          <li>Download and open the <code>.ccx</code> file in Creative Cloud Desktop.</li>
          <li>Restart Premiere and open Window, UXP Plugins, ISTV Podcast Editor.</li>
          <li>Enter the team token from your admin when the panel opens, or continue with Premiere transcription. Future updates install from the panel.</li>
        </ol>
      </article>

      <article className={cls()} id="dl-clipper" aria-labelledby="dl-clipper-h">
        <header className="dl-head">
          <h3 id="dl-clipper-h">Social Clipper</h3>
          <span className="chip">Premiere 2021+</span>
        </header>
        <p className="dl-sum">Turn a video into 9:16 or 16:9 social clips inside Premiere Pro.</p>
        <div className="file-list">
          {files.clipper.map((f) => <FileRow key={f.url} {...f} mine={f.os === platform} />)}
        </div>
        <ol className="dl-notes steps">
          <li>Close Premiere and unzip the file.</li>
          <li>On Windows, run <code>install.bat</code>. On Mac, right-click <code>install.command</code> and choose Open.</li>
          <li>Reopen Premiere and open Window, Extensions, ISTV Social Clipper (VMT). Enter the access token from your admin if asked.</li>
          <li>To update later, download it here and install it again.</li>
        </ol>
      </article>

      <article className={cls()} id="dl-youtube" aria-labelledby="dl-youtube-h">
        <header className="dl-head">
          <h3 id="dl-youtube-h">YouTube Marketing Tool</h3>
          <span className="chip">v{YOUTUBE_VERSION}</span>
        </header>
        <p className="dl-sum">Cut a YouTube clip out of an episode from its text. One panel for Mac and Windows.</p>
        <div className="file-list">
          <FileRow label="Windows and Mac" note="Premiere Pro 25.6+" url={`/downloads/ISTV-YouTube-Marketing-Tool-${YOUTUBE_VERSION}.ccx`} mine={false} />
        </div>
        <ol className="dl-notes steps">
          <li>Download and open the <code>.ccx</code> file in Creative Cloud Desktop.</li>
          <li>Restart Premiere and open Window, UXP Plugins, ISTV YouTube Marketing Tool.</li>
          <li>Enter the team token from your admin if asked.</li>
          <li>To update later, download it here again. The Update button in the panel does not install new versions.</li>
        </ol>
      </article>

      <article className={cls()} id="dl-documentary" aria-labelledby="dl-documentary-h">
        <header className="dl-head">
          <h3 id="dl-documentary-h">Documentary Editor</h3>
          <span className="chip">v{DOCUMENTARY_VERSION}</span>
        </header>
        <p className="dl-sum">Edit a synced interview into a documentary inside Premiere Pro. One panel for Mac and Windows.</p>
        <div className="file-list">
          <FileRow label="Windows and Mac" note="Premiere Pro 25.6+" url={`/downloads/ISTV-Documentary-Editor-${DOCUMENTARY_VERSION}.ccx`} mine={false} />
        </div>
        <ol className="dl-notes steps">
          <li>Download and open the <code>.ccx</code> file in Creative Cloud Desktop.</li>
          <li>Restart Premiere and open Window, UXP Plugins, ISTV Documentary Editor.</li>
          <li>Enter the team token from your admin if asked.</li>
          <li>To update later, download it here again. The Update button in the panel does not install new versions.</li>
        </ol>
      </article>
    </div>
  );
}
