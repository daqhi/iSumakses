import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.isumakses.com').replace(/^http:\/\//i, 'https://')

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/admin/', '/api/'],
            },
            {
                userAgent: ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'anthropic-ai', 'PerplexityBot', 'ClaudeBot', 'OAI-SearchBot'],
                allow: ['/', '/llms.txt'],
                disallow: ['/admin/', '/api/'],
            }
        ],
        sitemap: `${siteUrl}/sitemap.xml`,
    }
}
