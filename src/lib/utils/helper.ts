import type { ImageFormats } from "@/types/common";
import type { Maybe, UploadFile } from "@/types/gpl/graphql";



export const urlMedia = (suff: string | undefined): string => {
    return `url(${suff})`
}

//处理图片alt
export const dealAlt = (alt: string | null | undefined): string => {
    return alt ? alt : "default alt"
}

//格式化响应式图片的格式
export const formatSrcset = (formats: ImageFormats, url?: string | undefined, width?: number | undefined | null): string => {
    if (!formats) return ""
    
    const keys = ["xsmall", "small", "light", "medium", "large", "xlarge"]

    let resArr: string[] = []
    keys.forEach((key) => {
        if (formats[key]) {
            resArr.push(`${formats[key].url} ${formats[key].width}w`)
        }
    })
    if (url && width) {
        resArr.push(`${url} ${width}w`)
    }

    return resArr.join(',')
}

//格式化sizes
//600:400,900:768,1200  (max-width: 600px) 480px, (max-width: 900px) 768px, 1200px
export const formatSizes = (sizeStr: string): string => {
    if (!sizeStr) return ""

    const resArr: string[] = []
    const sizeArr = sizeStr.split(",")
    sizeArr.forEach((size) => {
        const itemArr = size.split(":")
        if (itemArr.length == 1) {
            resArr.push(`${itemArr[0]}`)
        } else {
            resArr.push(`(max-width: ${itemArr[0]}px) ${itemArr[1]}`)
        }
    })

    return resArr.join(',')
}


// 带上url
export const fullMediaUrl = (img: Maybe<UploadFile> | undefined, size: 'thumbnail' | 'small' | 'medium' | 'large' | 'xlarge' ): string => {
    return `url(${fullMediaFormats(img, size)})`
}


//     xlarge: 1920,
//     large: 1000,
//     medium: 750,
//     light: 721,
//     small: 500,
//     xsmall: 64
//自动使用压缩后的图片
export const fullMediaFormats = (img: Maybe<UploadFile> | undefined, size: 'thumbnail' | 'small' | 'medium' | 'large' | 'xlarge'): string => {

    if (!img?.formats) {
        return `${img?.url}`
    }

    const formats = img?.formats as ImageFormats
    const keys = ["large","medium",'small','thumbnail']

    let res = ""
    if (formats[size]) {
        res = `${formats[size].url}`
        return res
    } 

    keys.forEach((key) => {
        if (formats[key]) {
            res = `${formats[key].url}`
            return res
        }
    })

    return img?.url
}
