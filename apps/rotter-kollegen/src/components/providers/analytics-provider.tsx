'use client'

import { useEffect, useState } from 'react'
import PlausibleProvider from 'next-plausible'

interface AnalyticsConfig {
  domain: string
  customDomain: string
  scriptSrc: string
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<AnalyticsConfig | null>(null)

  useEffect(() => {
    // Read runtime config from window.RUNTIME_CONFIG
    const runtimeConfig = (window as any).RUNTIME_CONFIG
    if (runtimeConfig) {
      setConfig({
        domain: runtimeConfig.PUBLIC_PLAUSIBLE_DOMAIN,
        customDomain: runtimeConfig.PUBLIC_PLAUSIBLE_CUSTOM_DOMAIN,
        scriptSrc: runtimeConfig.PUBLIC_PLAUSIBLE_SCRIPT_SRC,
      })
    }
  }, [])

  // Don't render PlausibleProvider until we have the config
  if (!config) {
    return <>{children}</>
  }

  return (
    <PlausibleProvider
      domain={config.domain}
      customDomain={config.customDomain}
      scriptProps={{
        src: config.scriptSrc,
      }}
    >
      {children}
    </PlausibleProvider>
  )
}
