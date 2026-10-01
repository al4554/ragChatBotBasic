export function chunkText(text , chunkSize = 100 , overlap = 50) {
    const chunks = []
    let start = 0

    while(start < text.length) {
        const end = start + chunkSize
        const slice = text.slice(start,end).trim()
        if(slice) {
            chunks.push(slice)
        }
    
        start += chunkSize - overlap

    }
    return chunks
}