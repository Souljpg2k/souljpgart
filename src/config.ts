import type { SvgComponent } from 'astro/types'
import { artstation, instagram, xtwitter, pixiv, kofi } from './assets/index.ts'

interface Site {
    title: string
    heroTitle: string
    role: string
    footer: string
}

interface Support {
    url: string
    icon: SvgComponent
    name: string
}

interface SocialLink {
    src: string
    icon: SvgComponent
    alt: string
}

export const site: Site = {
    title: 'souljpgart',
    heroTitle: 'SOULJPG',
    role: 'ILLUSTRATOR',
    footer: 'souljpgart'
}

export const support: Support = {
    url: 'https://ko-fi.com/soul111',
    icon: kofi,
    name: 'KO-FI'
}

export const links: SocialLink[] = [
    {
        src: 'https://www.artstation.com/souljpg',
        icon: artstation,
        alt: 'artstation'
    },
    {
        src: 'https://www.pixiv.net/en/users/73130815',
        icon: pixiv,
        alt: 'pixiv'
    },
    {
        src: 'https://x.com/souljpgart',
        icon: xtwitter,
        alt: 'x-twitter'
    },
    {
        src: 'https://www.instagram.com/souljpgart/',
        icon: instagram,
        alt: 'instagram'
    }
]

export const year = new Date().getFullYear()
