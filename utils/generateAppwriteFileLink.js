import {APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID} from "~/constants";




function generateArticleLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/articles/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}

function generateFileLink(id){
    if(!id) return "";

    if(id.toString().startsWith("https://storage")){
        return id;
    }
    return APPWRITE_ENDPOINT+`/storage/buckets/files/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}


function generateCircularLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/circulars/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}


function generateSignatureLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/signatures/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}

function generateAvatarLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/avatars/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}


function generateImageSelfieLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/image_selfies/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;
}


function generateVideoSelfieLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/video_selfies/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;
}



function generateProfileImageIdLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/faces/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}


function generateContractAttachmentImageIdLink(id){
    if(!id) return "";

    return APPWRITE_ENDPOINT+`/storage/buckets/contract_attachments/files/`+id+`/view?project=`+APPWRITE_PROJECT_ID;

}



export {generateSignatureLink, generateAvatarLink, generateCircularLink,
    generateArticleLink, generateProfileImageIdLink, generateImageSelfieLink,
    generateVideoSelfieLink, generateContractAttachmentImageIdLink, generateFileLink}

