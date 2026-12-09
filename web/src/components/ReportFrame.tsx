"use client";
import { useEffect, useRef } from "react";

/** A report is a standalone page of our own origin; the frame grows to the report's height so the visitor scrolls one page, not two. */
export function ReportFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const f = ref.current;
    if (!f) return;
    let ro: ResizeObserver | undefined;
    const fit = () => {
      const d = f.contentDocument;
      if (d?.documentElement) f.style.height = `${d.documentElement.scrollHeight}px`;
    };
    const attach = () => {
      fit();
      const d = f.contentDocument;
      if (d?.body && window.ResizeObserver) {
        ro?.disconnect();
        ro = new ResizeObserver(fit);
        ro.observe(d.body);
      }
    };
    f.addEventListener("load", attach);
    if (f.contentDocument?.readyState === "complete") attach();
    return () => {
      f.removeEventListener("load", attach);
      ro?.disconnect();
    };
  }, []);
  return <iframe ref={ref} src={src} title={title} scrolling="no" className="block w-full" style={{ height: "100vh" }} />;
}
