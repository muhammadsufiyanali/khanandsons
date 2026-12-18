import { NextResponse } from "next/server";

// Site temporarily offline: every request gets a plain 404.
// To bring the demo back, delete this file (or revert this commit).
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404: This page could not be found.</title></head><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;background:#fff;color:#000"><div style="display:flex;align-items:center"><h1 style="margin:0 20px 0 0;padding-right:23px;font-size:24px;font-weight:500;border-right:1px solid rgba(0,0,0,.3)">404</h1><h2 style="margin:0;font-size:14px;font-weight:400">This page could not be found.</h2></div></body></html>`;

export function proxy() {
  return new NextResponse(html, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}
