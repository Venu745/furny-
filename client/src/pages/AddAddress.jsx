
import React, { useEffect, useState } from "react";
import location from "../assets/location.jpg";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const InputField = ({ type, placeholder, name, handleChange, address }) => (
  <input
    className="w-full px-3 py-2 border border-gray-300 rounded outline-none"
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name] || ""}
    readOnly={name === "email"}
    required
  />
);

const AddAddress = () => {
  const { axios, user } = useAppContext();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  // handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  // auto location

const detectLocation = () => {
  if (!navigator.geolocation) {
    return toast.error("Geolocation not supported");
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;

      try {
        const res = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
        );

        const data = await res.json();

        setAddress((prev) => ({
          ...prev,
          city: data.city || "",
          state: data.principalSubdivision || "",
          country: data.countryName || "",
        }));

        toast.success("Location detected");
      } catch {
        toast.error("Failed to detect location");
      }
    },
    () => toast.error("Permission denied")
  );
};

  // auto email
  useEffect(() => {
    if (user) {
      setAddress((prev) => ({
        ...prev,
        email: user.email,
      }));
    }
  }, [user]);

  // submit
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!user || !user._id) {
      return toast.error("User not loaded");
    }

    try {
      const { data } = await axios.post("/api/address/add", {
        ...address,
        userId: user._id,
      });

      if (data.success) {
        toast.success("Address saved");
        //  await fetchAddresses();
        navigate("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error saving address");
    }
  };

  return (
    <div className="mt-16 pb-16 px-4">
      <p className="text-2xl">
        Add Shipping <span className="font-semibold">Address</span>
      </p>

      <div className="flex flex-col md:flex-row gap-10 mt-10">
        <div className="flex-1 max-w-md">
              {/*  auto location */}
              <button
               type="button"
                onClick={detectLocation}
               className="mb-4 w-full border py-2 hover:bg-gray-100"
               >
         📍 Use Current Location
      </button>

          <form onSubmit={onSubmitHandler} className="space-y-3">

            <div className="grid grid-cols-2 gap-4">
              <InputField name="firstName" type="text" placeholder="First Name" handleChange={handleChange} address={address} />
              <InputField name="lastName" type="text" placeholder="Last Name" handleChange={handleChange} address={address} />
            </div>

            <InputField name="email" type="email" placeholder="Email" handleChange={handleChange} address={address} />
            <InputField name="street" type="text" placeholder="Street" handleChange={handleChange} address={address} />

            <div className="grid grid-cols-2 gap-4">
              <InputField name="city" type="text" placeholder="City" handleChange={handleChange} address={address} />
              <InputField name="state" type="text" placeholder="State" handleChange={handleChange} address={address} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <InputField name="zipcode" type="text" placeholder="Zip Code" handleChange={handleChange} address={address} />
              <InputField name="country" type="text" placeholder="Country" handleChange={handleChange} address={address} />
            </div>

            <InputField name="phone" type="text" placeholder="Phone" handleChange={handleChange} address={address} />

            <button type="submit" className="w-full bg-black text-white py-2">
              Save Address
            </button>
          </form>
        </div>

        <img className="w-[300px]" src={location} alt="Add Address" />
      </div>
    </div>
  );
};

export default AddAddress;