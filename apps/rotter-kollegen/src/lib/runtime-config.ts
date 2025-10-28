/**
 * Get runtime configuration from window.RUNTIME_CONFIG
 * This is populated by the /env endpoint before the app loads
 */
export function getRuntimeConfig() {
  if (typeof window === 'undefined') {
    throw new Error('getRuntimeConfig can only be called on the client side')
  }

  return (window as any).RUNTIME_CONFIG as {
    PUBLIC_API_BASE_URL: string
    PUBLIC_PLAUSIBLE_DOMAIN: string
    PUBLIC_PLAUSIBLE_CUSTOM_DOMAIN: string
    PUBLIC_PLAUSIBLE_SCRIPT_SRC: string
    PUBLIC_GTM_ID: string
    PUBLIC_SITE_URL: string
    PUBLIC_SITE_NAME: string
    PUBLIC_BUSINESS_EMAIL: string
    PUBLIC_BUSINESS_PHONE: string
    PUBLIC_COOKIE_DOMAIN: string
    PUBLIC_COOKIE_SECURE: string
    PUBLIC_COOKIE_SAME_SITE: string
  }
}
