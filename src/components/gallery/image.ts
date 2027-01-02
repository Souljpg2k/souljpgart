import type { ImageMetadata } from 'astro'

export const images = Object.entries(
    import.meta.glob<ImageMetadata>('/src/assets/pic/*.{jpeg,jpg,png,webp}', {
        eager: true,
        import: 'default'
    })
).map(([path, src]) => ({
    src,
    name: path
        .split('/')
        .pop()!
        .replace(/\.[^.]+$/, '')
}))
