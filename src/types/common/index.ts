
export type Seo = {
    metaTitle: string,
    metaDescription: string
}

export type ImageFormat = {
    name: string,
    hash: string,
    ext: string,
    mime: string,
    path: null,
    width: number,
    height: number
    size: number,
    sizeInBytes: number,
    url: string,
}

export type ImageFormats = {
    [key: string]: ImageFormat
}

export type Image = {
    name : string
    url: string
    formats: ImageFormats
}

export type Tag = {
    name: string
    slug: string
}
