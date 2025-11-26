import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const PRODUCTS_API_URL = "https://steam-users-backend-for-command-1.onrender.com/get/all/products";

const getImageUrl = (images) => {
    if (images && images.length > 0) {
        const firstImage = images[0];
        if (firstImage.startsWith('data:image')) return firstImage;
        else if (firstImage.startsWith('http')) return firstImage;
    }
    return 'https://via.placeholder.com/300?text=No+Image';
};

const SardorDetails = () => {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // DIQQAT: API barcha mahsulotlarni yuklaydi, keyin uni JavaScriptda filtrlaydi.
                // Bu katta ma'lumotlar bazasi uchun samarali emas, lekin hozircha ishlaydi.
                const response = await fetch(PRODUCTS_API_URL);
                if (!response.ok) throw new Error(`HTTP xato! Status: ${response.status}`);
                const data = await response.json();
                
                // ID bo'yicha mahsulotni topish
                const foundProduct = data.products.find(p => p._id === id);
                
                if (!foundProduct) {
                    setError("Mahsulot topilmadi!");
                } else {
                    setProduct(foundProduct);
                }
            } catch (err) {
                console.error(err);
                setError("Mahsulotni yuklashda xato yuz berdi.");
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <p className="text-blue-600 p-6">Yuklanmoqda...</p>;
    if (error) return <p className="text-red-600 p-6">{error}</p>;
    if (!product) return null;

    const displayPrice = product.price > 0 ? `$${product.price.toFixed(2)}` : "Bepul / Kelishilgan narx";

    return (
        <div className="p-6 bg-gray-100 min-h-screen font-sans">
            <button
                onClick={() => navigate(-1)}
                className=""
            >
                ⇦ Back
            </button>

            <div className="bg-white rounded-lg shadow-lg flex flex-col md:flex-row gap-1">
                <img 
                    src={getImageUrl(product.images)}
                    alt={product.title || "Mahsulot"}
                    className="  object-cover rounded"
                />

                <div className="flex-1 p-4 flex flex-col gap-2">
                    <h1 className="text-2xl font-bold">{product.title || "Nomsiz mahsulot"}</h1>
                    <div className="flex justify-between mt-4 text-gray-700">
                        <span>Rating: {product.rating || "N/A"}</span>
                        <span>Sotuvchi: {product.seller?.name || "Anonim"}</span>
                    </div>
                    
                    <p className="text-xl font-extrabold text-green-700 mt-2">{displayPrice}</p>
                    <p className="text-gray-600">{product.description || "Ta'rif mavjud emas."}</p>
                    <div className="mt-4 text-sm text-gray-500">
                        <p>Category: {product.category || "N/A"}</p>
                        <p>Yaratilgan: {new Date(product.createdAt).toLocaleDateString()}</p>
                        {/* Qo'shimcha maydonlar bo'lsa shu yerga qo'shish mumkin */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SardorDetails;