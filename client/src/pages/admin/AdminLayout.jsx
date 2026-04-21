

import React from 'react'
import logo from "/Furny/client/src/assets/furnylogo.png";
import { Navigate, NavLink, Outlet } from 'react-router-dom';
import { MdLibraryAdd } from "react-icons/md";
import { FaListCheck } from "react-icons/fa6";
import { FaBoxOpen } from "react-icons/fa";
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const AdminLayout = () => {

    const {  axios, Navigate} = useAppContext()

    const sidebarLinks = [
        { name: "Add Product", path: "/admin", icon: <MdLibraryAdd /> },
        { name: "Product List", path: "/admin/product-list", icon: <FaListCheck /> },
        { name: "Orders", path: "/admin/orders", icon: <FaBoxOpen /> },
    ];
    const logout = async () => {

        try{
           const { data} = await axios.get('/api/admin/logout');
           if(data.success){
               toast.success(data,message)
               Navigate('/')
           }else{
             toast.error(data.message)
           }
        }catch(error){

        }
    }

    return (
        <>
            {/* Top bar */}
            <div className="flex items-center justify-between px-4 md:px-8 border-b py-3 bg-white">
                <img className="h-9" src={logo} alt="Logo" />
                <p>Hi! Admin</p>
            </div>

            {/* Layout */}
            <div className="flex">
                
                {/* Sidebar */}
                <div className="md:w-64 w-16 border-r min-h-screen pt-4 flex flex-col">
                    {sidebarLinks.map((item) => (
                        <NavLink
                            to={item.path}
                            key={item.name}
                            end={item.path === '/admin'}
                            className={({ isActive }) =>
                                `flex items-center py-3 px-4 gap-3
                                ${isActive
                                    ? "bg-gray-200 text-gray-800"
                                    : "text-gray-600 hover:bg-gray-100"
                                }`
                            }
                        >
                            {item.icon}
                            <p className="md:block hidden">{item.name}</p>
                        </NavLink>
                    ))}
                </div>

                
                <div className="flex-1 p-6">
                    <Outlet />
                </div>

            </div>
        </>
    );
};

export default AdminLayout;