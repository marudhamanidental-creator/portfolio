import { useState } from "react";
import { Link2, Mail, MessageCircle, Share2 } from "lucide-react";

export function ShareBar({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const canNative = typeof navigator !== "undefined" && "share" in navigator;
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };
  const btn = "flex h-11 w-11 items-center justify-center border border-line text-navy transition-colors hover:border-navy hover:bg-navy hover:text-ivory";
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this article" role="group">
      {canNative && <button type="button" className={btn} onClick={() => navigator.share({ title, url }).catch(() => undefined)} aria-label="Share"><Share2 className="h-4 w-4" strokeWidth={1.5} /></button>}
      <a className={btn} href={`https://wa.me/?text=${enc(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp (opens in a new tab)"><MessageCircle className="h-4 w-4" strokeWidth={1.5} /></a>
      <a className={btn} href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn (opens in a new tab)"><span className="label text-xs">in</span></a>
      <a className={btn} href={`https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X (opens in a new tab)"><span className="label text-xs">X</span></a>
      <a className={btn} href={`mailto:?subject=${enc(title)}&body=${enc(url)}`} aria-label="Share by email"><Mail className="h-4 w-4" strokeWidth={1.5} /></a>
      <button type="button" className={btn} onClick={copy} aria-label="Copy link"><Link2 className="h-4 w-4" strokeWidth={1.5} /></button>
      <span aria-live="polite" className="t-small">{copied ? "Link copied" : ""}</span>
    </div>
  );
}
