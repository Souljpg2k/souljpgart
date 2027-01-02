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
    label: string
}

export const site: Site = {
    title: 'souljpgart',
    heroTitle: 'SOULJPG',
    role: 'ILLUSTRATOR',
    footer: 'souljpgart'
} as const

export const support: Support = {
    url: 'https://ko-fi.com/soul111',
    icon: kofi,
    name: 'KO-FI'
} as const

export const links: SocialLink[] = [
    {
        src: 'https://www.artstation.com/souljpg',
        icon: artstation,
        label: 'artstation'
    },
    {
        src: 'https://www.pixiv.net/en/users/73130815',
        icon: pixiv,
        label: 'pixiv'
    },
    {
        src: 'https://x.com/souljpgart',
        icon: xtwitter,
        label: 'x-twitter'
    },
    {
        src: 'https://www.instagram.com/souljpgart/',
        icon: instagram,
        label: 'instagram'
    }
] as const

export const year = new Date().getFullYear()
