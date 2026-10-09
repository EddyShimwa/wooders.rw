import type { MetadataRoute } from 'next'
import { SITE_NAME, SITE_DESCRIPTION } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: 'Wooders',
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#100c0a',
    theme_color: '#100c0a',
    icons: [{ src: '/images/favicon.png', sizes: 'any', type: 'image/png' }],
  }
}
