
const UploadImageCloudinary = async(image)=>{
    const url = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_NAME}/image/upload`
    let formdata = new FormData()
    formdata.append("file",image)
    formdata.append("upload_preset",import.meta.env.VITE_UPLOAD_PRESET);
    const res = await fetch(url,{
        method:"POST",
        body : formdata
    })
    const data = await res.json()
    return data;
}

export default UploadImageCloudinary;