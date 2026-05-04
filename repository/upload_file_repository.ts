import {Storage, ID} from "appwrite";


export const uploadFileRepository = (storage : Storage) => ({

    async uploadImageBase64(bucketId: string, dataUrl: string, fileName: string): Promise<string|null> {

        try {

            const arr = dataUrl.split(',');
            const mimeMatch = arr[0].match(/:(.*?);/);
            const mime = mimeMatch ? mimeMatch[1] : 'image/png';
            const bstr = atob(arr[1]);
            let n = bstr.length;
            const u8arr = new Uint8Array(n);

            while (n--) {
                u8arr[n] = bstr.charCodeAt(n);
            }
            const blob = new Blob([u8arr], {type: mime});
            const execute = await storage.createFile(
                bucketId,
                ID.unique(),
                new File([blob], fileName)
            )
            return execute.$id;
        }catch (e) {
            console.log(e)
            return null;
        }
    } ,




    async uploadFile(bucketId: string, data: any): Promise<string|null> {

        try {
            const execute = await storage.createFile(
                bucketId,
                ID.unique(),
                data
            )
            return execute.$id;
        }catch (e) {
            console.log(e)
            return null;
        }
    },

    async uploadVideo(bucketId: string, data: any): Promise<string|null> {

        try {
            const file = new File([data], 'recorded-video.webm', { type: 'video/webm;' })

            const execute = await storage.createFile(
                bucketId,
                ID.unique(),
                file,
            )
            return execute.$id;
        }catch (e) {
            console.log(e)
            return null;
        }
    }
})