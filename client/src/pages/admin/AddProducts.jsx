



import React, { useState } from 'react'
import logo from "/Furny/client/src/assets/furnylogo.png";
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const AddProducts = () => {

  const [files, setFiles] = useState([]);
  const [name , setName] = useState('');
  const [description, setDescription ] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [offerPrice , setOfferPrice] = useState('');
  const { axios} = useAppContext()


  const onsubmitHandler = async (event) => {
   try{
     event.preventDefault();
     const productData = {
      name,
      description: description.split('\n'),
      category,
      price,
      offerPrice
     }
     
     const formData = new FormData();

formData.append('productData', JSON.stringify(productData));

for (let i = 0; i < files.length; i++) {
  formData.append('images', files[i]);
}

const { data } = await axios.post('/api/product/add', formData); 


    
     if (data.success) {
         toast.success(data.message);
         setName('')
         setDescription('')
         setCategory('')
         setPrice('')
         setOfferPrice('')
         setFiles([])
     }else{
       toast.error(data.message)
     }

   }catch(error){

   }
  }

  return (
    <div className="py-10 flex flex-col justify-between bg-white">
      <form onSubmit={onsubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">

        {/* IMAGES */}
        <div>
          <p className="text-base font-medium">Product Image</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4).fill('').map((_, index) => (
              <label key={index} htmlFor={`image${index}`}>
                <input
                  onChange={(e) => {
                    const updatedFiles = [...files];
                    updatedFiles[index] = e.target.files[0];
                    setFiles(updatedFiles);
                  }}
                  accept="image/*"
                  type="file"
                  id={`image${index}`}
                  hidden
                />
                <img
                  className="max-w-24 cursor-pointer"
                  src={files[index] ? URL.createObjectURL(files[index]) : logo}
                  alt="upload"
                />
              </label>
            ))}
          </div>
        </div>

        {/* NAME */}
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          placeholder="Product Name"
          className="border p-2 w-full"
        />

        {/* DESCRIPTION */}
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          placeholder="Description"
          className="border p-2 w-full"
        />

        {/* CATEGORY */}
        <select
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          className="border p-2 w-full"
        >
          <option value="">Select Category</option>
          <option value="sofa">Sofa</option>
          <option value="bed">Bed</option>
          <option value="chair">Chair</option>
          <option value="table">Table</option>
        </select>

        {/* PRICE */}
        <input
          onChange={(e) => setPrice(e.target.value)}
          value={price}
          type="number"
          placeholder="Price"
          className="border p-2 w-full"
        />

        <input
          onChange={(e) => setOfferPrice(e.target.value)}
          value={offerPrice}
          type="number"
          placeholder="Offer Price"
          className="border p-2 w-full"
        />

        <button className="bg-black text-white px-6 py-2">
          ADD
        </button>

      </form>
    </div>
  );
};

export default AddProducts;