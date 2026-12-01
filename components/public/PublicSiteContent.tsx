import type { ReactNode } from 'react'
import { connection } from 'next/server'
import type { Locale } from '@/lib/messages'
import type { SiteMessages } from '@/lib/messages'
import { getPublishedProfile } from '@/lib/queries/profile'
import { getPublicMaintenance } from '@/lib/maintenance-queries'
import { MaintenancePage } from './MaintenancePage'
import { ScrollProgress } from './ScrollProgress'
import { ScrollRevealObserver } from './ScrollRevealObserver'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export async function PublicSiteContent({ locale, messages, children }: { locale: Locale; messages: SiteMessages; children: ReactNode }) {
  await connection()
  const maintenance = await getPublicMaintenance(locale)
  if (maintenance) return <MaintenancePage copy={maintenance} />

  const profile = await getPublishedProfile(locale)
  return <>
    <ScrollRevealObserver />
    <ScrollProgress label={messages.navigation.scrollProgressLabel} />
    <SiteHeader locale={locale} copy={messages.navigation} logoUrl={profile?.logoUrl} logoDarkUrl={profile?.darkLogoUrl} />
    {children}
    <SiteFooter locale={locale} copy={messages.footer} />
  </>
}
