"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function StaticPage({ html, bodyClass = "" }: { html: string; bodyClass?: string }) {
  const pathname = usePathname();
  useEffect(() => {
    document.body.className = bodyClass;
    const script = document.createElement("script");
    script.src = "/site.js?route=" + encodeURIComponent(pathname);
    script.async = false;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, [pathname, bodyClass]);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
