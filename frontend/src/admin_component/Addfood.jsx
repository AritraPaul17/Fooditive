import React, { useContext, useRef, useState } from 'react'
import imageToBase64 from '../helpers/imageToBase64'
import { toast } from 'react-toastify'
import { localstorageName, port } from '../utils/backendapi'
import ButtonLoader from '../helpers/ButtonLoader'
import { UserContext } from '../contexts/UserContext'
import { AdminFoodContext } from '../contexts/AdminFoodContext'
import UploadImageCloudinary from '../helpers/UploadFoodImage'


const foodDetailsCatagory = [
  { label: "starter", value: "starter" },
  { label: "Main Course", value: "main" },
  { label: "Dessert", value: "dessert" },
]
const Addproduct = () => {

  const image = useRef()

  const { authUser } = useContext(UserContext);
  const { foods, setFoods } = useContext(AdminFoodContext);

  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [foodDetails, setFoodDetails] = useState({
    name: "",
    imageUrl: "",
    description: "",
    price: "",
    category: "starter",
    isVeg: null
  })
  const [foodImage, setFoodImage] = useState("")

  const handleChange = (e) => {
    setFoodDetails({
      ...foodDetails,
      [e.target.name]: e.target.value
    })
  }
  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if(!file){
      return
    }
    try {
      let base64 = await imageToBase64(file)
      setFoodImage(base64)
    } catch (err) {
      toast.error(err)
    }
  }

  const handleRadio = (e) => {
    const check = e.target.value === 'true';
    setFoodDetails({
      ...foodDetails,
      isVeg: check
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (foodDetails.isVeg === null) {
      toast.error("please select veg or not.")
      return;
    }
    if (foodDetails.category === '') {
      toast.error("please select category.")
      return;
    }

    // return;

    try {
      if (authUser.role !== 'Admin') {
        toast.error("You are not an admin");
        return;
      }
      setIsAddingProduct(true);
      
      // uploading image in cloudinary
      const imageResponse = await UploadImageCloudinary(image.current.files[0]);

      const url = `${port}/api/auth/addfood`
      const token = localStorage.getItem(localstorageName);
      let response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token
        },
        body: JSON.stringify({
          name: foodDetails.name,
          imageUrl: imageResponse.url,
          description: foodDetails.description,
          price: foodDetails.price,
          category: foodDetails.category,
          isVeg: foodDetails.isVeg
        })
      })
      response = await response.json();
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      setFoods([
        ...foods,
        response.data
      ])
      toast.success(response.message);
      setFoodDetails({
        name: "",
        imageUrl: "",
        description: "",
        price: "",
        category: "starter",
        isVeg: null
      })
      setFoodImage("")
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsAddingProduct(false);
    }
  }

  return (
    <div className='h-full w-full p-6 overflow-y-auto '>
      <h1 className='text-4xl font-semibold'>Add Food</h1>
      <div className='mt-5 py-1'>
        <form className='flex flex-col gap-3' onSubmit={handleSubmit}>

          {/* name */}
          <label htmlFor='foodName' className='text-lg font-semibold inline'>Food Name : </label>
          <input type='text' placeholder='Enter food Name' id='foodName' required
            className='p-2 rounded-md border-1'
            name='name'
            value={foodDetails.name}
            onChange={handleChange}
          />

          {/* Description */}

          <label htmlFor='description' className='text-lg font-semibold'>Description : </label>
          <textarea placeholder='Enter food description' id='description' required
            className='p-2 rounded-md h-36 border-1'
            name='description'
            value={foodDetails.description}
            onChange={handleChange}
          >
          </textarea>

          {/* Product Category */}
          <label htmlFor='foodCategory' className='text-lg font-semibold'>Food Category : </label>
          <select id='foodCategory' className='p-1 border' required
            name='category'
            value={foodDetails.category}
            onChange={handleChange}
          >
            {
              foodDetailsCatagory.map((data) => {
                return <option className='text-gray-800 border-1' key={data.label} value={data.value}>{data.label}</option>
              })
            }
          </select>

          {/* Product Image */}

          <h3 className='text-lg font-semibold'>Food Image : </h3>
          <div className='flex gap-10 items-center'>
            {
              foodImage === '' ? <div className='h-44 w-44 border border-black' >choose a image</div>
                :
                <img src={foodImage} alt='foodDetails image' className='h-44 w-44 border border-black ' />
            }
            <input
              type="file"
              name="imageUrl"
              id="imageUrl"
              ref={image}
              accept="image/*"
              className="block w-full text-sm text-gray-700 
                 file:mr-4 file:py-2 file:px-4
                 file:rounded file:border-0
                 file:text-sm file:font-semibold
                 file:bg-blue-50 file:text-blue-700
                 hover:file:bg-blue-100"
              onChange={handlePhotoUpload}
              required
            />
          </div>


          <h3 className='text-lg font-semibold'>Is it veg?</h3>
          <div className='flex gap-12'>
            <div className='flex gap-1.5'>
              <input type="radio" id="yes" name="isVeg" value="true" onChange={handleRadio} checked={foodDetails.isVeg === true} />
              <label htmlFor="yes">Yes</label>
            </div>
            <div className='flex gap-1.5'>
              <input type="radio" id="no" name="isVeg" value="false" onChange={handleRadio} checked={foodDetails.isVeg === false} />
              <label htmlFor="no">No</label>
            </div>


          </div>

          {/* Price */}
          <label htmlFor='price' className='text-lg font-semibold'>Price : </label>
          <input type='number' placeholder='Enter Price' id='price' required
            className='p-2 rounded-md border-1'
            name='price'
            value={foodDetails.price}
            onChange={handleChange}
          />

          <button type='submit' className='text-white bg-blue-700 mb-10 p-2 text-lg hover:bg-blue-800 cursor-pointer font-semibold'
            disabled={isAddingProduct}
          >
            {isAddingProduct ? <ButtonLoader /> : "Upload"}
          </button>

        </form>
      </div>
    </div>
  )
}

export default Addproduct
