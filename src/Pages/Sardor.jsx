import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";

const PRODUCTS_API_URL = "https://steam-users-backend-for-command-1.onrender.com/get/all/products";

const getImageUrl = (images) => {
if (images && images.length > 0) {
const firstImage = images[0];
if (firstImage.startsWith('data:image')) return firstImage;
else if (firstImage.startsWith('http')) return firstImage;
}
return '[https://via.placeholder.com/300?text=No+Image](https://via.placeholder.com/300?text=No+Image)';
};

const Sardor = () => {
const [category, setCategory] = useState("Любая категория");
const [priceFrom, setPriceFrom] = useState("");
const [priceTo, setPriceTo] = useState("");
const [condition, setCondition] = useState("Все объявления");
const [screenSize, setScreenSize] = useState("Все объявления");
const [brand, setBrand] = useState("Все объявления");
const [oblast, setOblast] = useState("Все области");
const [searchTerm, setSearchTerm] = useState("");

const [allProducts, setAllProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const oblasts = [
    "Все области",
    "Андижанская область",
    "Бухарская область",
    "Джизакская область",
    "Кашкадарьинская область",
    "Навоийская область",
    "Наманганская область",
    "Самаркандская область",
    "Сурхандарьинская область",
    "Сырдарьинская область",
    "Ташкентская область",
    "Ферганская область",
    "Хорезмская область",
    "г. Ташкент",
    "Республика Каракалпакстан",
];

useEffect(() => {
    const fetchProducts = async () => {
        try {
            const response = await fetch(PRODUCTS_API_URL);
            if (!response.ok) throw new Error(`HTTP xato! Status: ${response.status}`);
            const data = await response.json();
            setAllProducts(data.products || []);
        } catch (err) {
            console.error(err);
            setError("Mahsulotlarni yuklashda xato yuz berdi.");
        } finally {
            setLoading(false);
        }
    };
    fetchProducts();
}, []);

const filteredProducts = useMemo(() => {
    let currentProducts = allProducts;

    if (searchTerm) {
        const lower = searchTerm.toLowerCase();
        currentProducts = currentProducts.filter(p =>
            p.title?.toLowerCase().includes(lower) ||
            p.description?.toLowerCase().includes(lower)
        );
    }

    const from = parseFloat(priceFrom);
    const to = parseFloat(priceTo);
    if (!isNaN(from)) currentProducts = currentProducts.filter(p => p.price >= from);
    if (!isNaN(to)) currentProducts = currentProducts.filter(p => p.price <= to);

    if (category && category !== "Любая категория") currentProducts = currentProducts.filter(p => p.category === category);
    if (condition && condition !== "Все объявления") currentProducts = currentProducts.filter(p => p.condition === condition);
    if (screenSize && screenSize !== "Все объявления") currentProducts = currentProducts.filter(p => p.screenSize === screenSize);
    if (brand && brand !== "Все объявления") currentProducts = currentProducts.filter(p => p.brand === brand);
    if (oblast && oblast !== "Все области") currentProducts = currentProducts.filter(p => p.oblast === oblast);

    return currentProducts;
}, [allProducts, searchTerm, priceFrom, priceTo, category, condition, screenSize, brand, oblast]);

const handleSearch = () => {
    console.log("Filtrlar:", { searchTerm, priceFrom, priceTo, category, condition, screenSize, brand, oblast });
};

const ProductCard = ({ product }) => {
    const imageUrl = getImageUrl(product.images);
    const displayPrice = product.price > 0 ? `$${product.price.toFixed(2)}` : "Bepul / Kelishilgan narx";

    return (
        <Link to={`/product/details/${product._id}`} state={{ product }} className="block">
            <div className="flex flex-row bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition duration-300">
                <img src={imageUrl} alt={product.title.slice(0,6) || "Mahsulot"} className=" h-48 min-w-30" />
                <div className="p-4 flex flex-col justify-between flex-grow">
                    <h4 className="font-bold text-lg mb-1 truncate">{product.title || "Nomsiz mahsulot"}</h4>
                    <p className="text-sm hidden md:flex text-gray-500 mb-2 line-clamp-3">{product.description.slice(0,100) || "Ta'rif yo'q."}</p>
                    <p className="text-sm flex md:hidden text-gray-500 mb-2 line-clamp-3">{product.description.slice(0,10) || "Ta'rif yo'q."}</p>
                    <p className="text-xl font-extrabold text-green-700 mb-2">{displayPrice}</p>
                    <div className="flex justify-between text-sm text-gray-500">
                        <span className="bg-gray-200 px-2 py-0.5 rounded">Rating: {product.rating || 'N/A'}</span>
                        <span className="hidden md:flex">{product.seller?.name || "Anonim"}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen font-sans">
        {/* Search & Oblast */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            <input type="text" placeholder="Mahsulotlarni qidirish..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="p-2 border border-gray-300 rounded w-full" />
            <select value={oblast} onChange={e => setOblast(e.target.value)} className="p-2 border border-gray-300 rounded w-full">
                {oblasts.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <button onClick={handleSearch} className="bg-green-700 hover:bg-green-800 text-white px-4 rounded w-full hidden">Поиск</button>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded shadow mb-6">
            <h2 className="text-lg font-semibold mb-4">Фильтры</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
                <select value={category} onChange={e => setCategory(e.target.value)} className="p-2 border border-gray-300 rounded w-full">
                    <option>Любая категория</option>
                    <option>Электроника</option>
                    <option>Бизнес и услуги</option>
                </select>
                <input type="number" placeholder="Narxi: От" value={priceFrom} onChange={e => setPriceFrom(e.target.value)} className="p-2 border border-gray-300 rounded w-full" />
                <input type="number" placeholder="Narxi: До" value={priceTo} onChange={e => setPriceTo(e.target.value)} className="p-2 border border-gray-300 rounded w-full" />
                <select value={condition} onChange={e => setCondition(e.target.value)} className="p-2 border border-gray-300 rounded w-full">
                    <option>Все объявления</option>
                    <option>Новые</option>
                    <option>Б/у</option>
                </select>
                <select value={screenSize} onChange={e => setScreenSize(e.target.value)} className="p-2 border border-gray-300 rounded w-full">
                    <option>Все объявления</option>
                    <option>13"</option>
                    <option>15"</option>
                    <option>17"</option>
                </select>
                <select value={brand} onChange={e => setBrand(e.target.value)} className="p-2 border border-gray-300 rounded w-full col-span-2">
                    <option>Все объявления</option>
                    <option>Lenovo</option>
                    <option>HP</option>
                    <option>Dell</option>
                    <option>Apple</option>
                </select>
            </div>
        </div>

        {/* Product List */}
        <div className="mt-4">
            <h3 className="text-xl font-bold mb-4">Mahsulotlar Natijalari ({filteredProducts.length} ta)</h3>
            {loading && <p className="text-blue-600">Mahsulotlar yuklanmoqda...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {!loading && !error && filteredProducts.length === 0 && <p className="text-gray-500">Hech qanday mahsulot topilmadi.</p>}
            <div className="flex flex-col gap-4">
                {filteredProducts.map(p => <ProductCard key={p._id || Math.random()} product={p} />)}
            </div>
        </div>

        <div className="text-gray-600 text-sm mt-8 pt-4 border-t">
            OLX - сервис объявлений Бухара - ноут
        </div>
    </div>
);

};

export default Sardor;
