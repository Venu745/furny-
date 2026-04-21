
import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext';
import { Link, useParams, useNavigate } from 'react-router-dom';

const ProductDetail = () => {

    const { products, currency, addToCart } = useAppContext()
    const navigate = useNavigate()
    const { id } = useParams()

    const product = (products || []).find((item) => item._id === id);

    const [thumbnail, setThumbnail] = useState(null)
    const [months, setMonths] = useState(1);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    // auto set thumbnail
    useEffect(() => {
        setThumbnail(product?.images?.[0] || null)
    }, [product])

    // auto calculate end date
    useEffect(() => {
        if (fromDate && months) {
            const start = new Date(fromDate);
            const end = new Date(start);
            end.setMonth(end.getMonth() + Number(months));
            setToDate(end.toISOString().split('T')[0]);
        }
    }, [fromDate, months]);

    if (!product) return null;

    const totalPrice = months * product.offerPrice;

    return (
        <div className="max-w-6xl w-full px-6 mt-12">

            <p>
                <Link to="/">Home</Link> /
                <Link to="/products"> Products</Link> /
                <span className="text-gray-500"> {product.name}</span>
            </p>

            <div className="flex flex-col md:flex-row gap-16 mt-4">

                {/* IMAGES */}
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        {(product.images || []).map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                onClick={() => setThumbnail(img)}
                                className="w-20 border cursor-pointer"
                            />
                        ))}
                    </div>

                    <img src={thumbnail} className="w-80 border" />
                </div>

                {/* DETAILS */}
                <div className="w-full md:w-1/2">

                    <h1 className="text-3xl font-medium">{product.name}</h1>

                    {/* RENTAL SECTION */}
                    <div className="mt-6 space-y-4">

                        {/* MONTHS */}
                        <div>
                            <p>Select Duration</p>
                            <select
                                value={months}
                                onChange={(e) => setMonths(e.target.value)}
                                className="border p-2 w-full"
                            >
                                {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i} value={i + 1}>
                                        {i + 1} Month{i > 0 && 's'}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* DATES */}
                        <div className="flex gap-4">
                            <input
                                type="date"
                                value={fromDate}
                                min={new Date().toISOString().split("T")[0]}
                                onChange={(e) => setFromDate(e.target.value)}
                                className="border p-2 w-full"
                            />

                            <input
                                type="date"
                                value={toDate}
                                readOnly
                                className="border p-2 w-full bg-gray-100"
                            />
                        </div>

                        {/* PRICE */}
                        <div>
                            <p>Monthly: {currency}{product.offerPrice}</p>
                            <p className="text-2xl font-bold">
                                Total: {currency}{totalPrice}
                            </p>
                        </div>

                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-4 mt-6">

                        <button
                            disabled={!fromDate}
                            onClick={() =>
                                addToCart(product._id, {
                                    months,
                                    fromDate,
                                    toDate,
                                    totalPrice
                                })
                            }
                            className="w-full bg-gray-200 py-3"
                        >
                            Add to Cart
                        </button>

                        <button
                            disabled={!fromDate}
                            onClick={() => {
                                addToCart(product._id, {
                                    months,
                                    fromDate,
                                    toDate,
                                    totalPrice
                                });
                                navigate('/cart');
                            }}
                            className="w-full bg-black text-white py-3"
                        >
                            Rent Now
                        </button>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default ProductDetail;