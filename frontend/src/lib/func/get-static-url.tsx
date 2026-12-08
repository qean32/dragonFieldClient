export const getStaticUrl = (img: string): string => {
    if (img.includes("blob")) {
        return img
    }
    return "http://localhost:8080/" + img
}
