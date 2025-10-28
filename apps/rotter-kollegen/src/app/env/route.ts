import { NextResponse } from 'next/server'

export function GET() {
  const cfg = {
    PUBLIC_API_BASE_URL: process.env.PUBLIC_API_BASE_URL ?? '',
    PUBLIC_PLAUSIBLE_DOMAIN: process.env.PUBLIC_PLAUSIBLE_DOMAIN ?? 'rotter-kollegen.de',
    PUBLIC_PLAUSIBLE_CUSTOM_DOMAIN: process.env.PUBLIC_PLAUSIBLE_CUSTOM_DOMAIN ?? 'https://plausible.rrfo.de',
    PUBLIC_PLAUSIBLE_SCRIPT_SRC: process.env.PUBLIC_PLAUSIBLE_SCRIPT_SRC ?? 'https://plausible.rrfo.de/js/script.file-downloads.hash.outbound-links.pageview-props.tagged-events.js',
    PUBLIC_GTM_ID: process.env.PUBLIC_GTM_ID ?? '',
    PUBLIC_SITE_URL: process.env.PUBLIC_SITE_URL ?? 'https://rotter-kollegen.de',
    PUBLIC_SITE_NAME: process.env.PUBLIC_SITE_NAME ?? 'Rotter & Kolleg:innen',
    PUBLIC_BUSINESS_EMAIL: process.env.PUBLIC_BUSINESS_EMAIL ?? 'kontakt@rotter-kollegen.de',
    PUBLIC_BUSINESS_PHONE: process.env.PUBLIC_BUSINESS_PHONE ?? '',
    PUBLIC_COOKIE_DOMAIN: process.env.PUBLIC_COOKIE_DOMAIN ?? 'rotter-kollegen.de',
    PUBLIC_COOKIE_SECURE: process.env.PUBLIC_COOKIE_SECURE ?? 'true',
    PUBLIC_COOKIE_SAME_SITE: process.env.PUBLIC_COOKIE_SAME_SITE ?? 'lax',
  }

  return new NextResponse(
    'window.RUNTIME_CONFIG=' + JSON.stringify(cfg) + ';',
    {
      headers: {
        'content-type': 'application/javascript; charset=utf-8',
        'cache-control': 'no-cache, no-store, must-revalidate',
      },
    }
  )
}
