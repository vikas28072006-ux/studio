
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pill ID - Smart Medicine Assistant',
    short_name: 'Pill ID',
    description: 'Identify medicines and understand your prescriptions easily.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#3b82f6',
    icons: [
      {
        src: 'https://picsum.photos/seed/pill/192/192',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: 'https://picsum.photos/seed/pill/512/512',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
