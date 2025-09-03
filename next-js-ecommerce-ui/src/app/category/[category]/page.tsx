'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState, useMemo, useRef } from 'react';
import Banner from '@/components/Banner';
import { FiGrid, FiList, FiEye, FiHeart, FiShoppingBag } from 'react-icons/fi';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { ArrowDownAZ, ArrowDownZA } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import QuickViewModal from '@/components/ui/QuickViewModal-1';
import useAddToCartWithToast from "@/components/hooks/useAddToCartWithToast"; 




const productsByCategory: Record<string, {
  id:number;
  name: string;
  price: number | string;
  unit?: string;
  image: string;
  gallery?: string[];
  sale?: string;
  originalPrice?: number;
  discount?: string;
  category?: string;
  subcategory?: string;

} []> = {
  Spices: [
    {id:1, name: "Cumin Seeds", price: "$3.50", image: "/images/spices.webp", subcategory: "Whole Spices" },
    {id:2, name: "Red Chili Powder",unit: 'Pack', price: "$2.00", image: "/images/chili.png", subcategory: "Ground Spices" },
    {id:3, name: "Black Pepper", price: "$4.00", image: "/images/pepper.png", subcategory: "Pepper Varieties" },
  ],
  Cooking: [
    {id:4, name: "Sunflower Oil", price: "$10.00", image: "/images/oil.png", subcategory: "Oil & Ghee" },
    {id:5, name: "White Vinegar", price: "$2.00", image: "/images/vinegar.png", subcategory: "Condiments" },
    {id:6, name: "Rock Salt", price: "$1.20", image: "/images/salt.png", subcategory: "Specialty Salt" },
  ],
  Household: [
    {id:7, name: "Dishwashing Liquid", price: "$3.00", image: "/images/dishwash.png", subcategory: "Cleaning Supplies" },
    {id:8, name: "Toilet Cleaner", price: "$3.50", image: "/images/toilet.png", subcategory: "Bathroom Essentials" },
    {id:9, name: "Laundry Detergent", price: "$6.00", image: "/images/detergent.png", subcategory: "Laundry Care" },
  ],
  Fresh: [
    {id:10, name: "Carrots", price: "$2.00", image: "/images/carrots.png", subcategory: "Vegetables" },
    {id:11, name: "Bananas", price: "$1.80", image: "/images/banana.png", subcategory: "Fruits" },
    {id:12, name: "Green Beans", price: "$2.20", image: "/images/beans.png", subcategory: "Greens" },
  ],
  "Dairy & Eggs": [
    {id:13, name: "Whole Milk", price: "$3.00", image: "/images/milk.png", subcategory: "Milk" },
    {id:14, name: "Butter", price: "$2.50", image: "/images/butter.png", subcategory: "Butter & Cream" },
    {id:15, name: "Farm Eggs", price: "$2.00", image: "/images/eggs.png", subcategory: "Eggs" },
  ],
  Meat: [
    {id:16, name: "Chicken Breast", price: "$5.00", image: "/images/chicken.png", subcategory: "Poultry" },
    {id:17, name: "Beef Steak", price: "$8.50", image: "/images/beef.png", subcategory: "Red Meat" },
    {id:18, name: "Lamb Chops", price: "$9.00", image: "/images/lamb.png", subcategory: "Lamb" },
  ],
  Seafood: [
    {id:19, name: "Salmon Fillet", price: "$10.00", image: "/images/salmon.png", subcategory: "Fish" },
    {id:20, name: "Shrimp", price: "$7.50", image: "/images/shrimp.png", subcategory: "Shellfish" },
    {id:21, name: "Crab", price: "$9.20", image: "/images/crab.png", subcategory: "Crustaceans" },
  ],
  Bakery: [
    {id:22, name: "White Bread", price: "$1.50", image: "/images/bread.png", subcategory: "Loaves" },
    {id:23, name: "Chocolate Muffin", price: "$2.00", image: "/images/muffin.png", subcategory: "Cakes & Muffins" },
    {id:24, name: "Croissant", price: "$2.20", image: "/images/croissant.png", subcategory: "Pastries" },
  ],
  Beverages: [
    {id:25, name: "Orange Juice", price: "$3.00", image: "/images/juice.png", subcategory: "Juices" },
    {id:26, name: "Green Tea", price: "$2.50", image: "/images/tea.png", subcategory: "Tea & Coffee" },
    {id:27, name: "Soda", price: "$1.50", image: "/images/soda.png", subcategory: "Soft Drinks" },
  ],
  Frozen: [
    {id:28, name: "Frozen Peas", price: "$2.00", image: "/images/peas.png", subcategory: "Vegetables" },
    {id:29, name: "Frozen Pizza", price: "$5.00", image: "/images/pizza.png", subcategory: "Meals" },
    {id:30, name: "Ice Cream", price: "$3.00", image: "/images/icecream.png", subcategory: "Desserts" },
  ],
  Pantry: [
    {id:31, name: "Pasta", price: "$2.00", image: "/images/pasta.png", subcategory: "Grains" },
    {id:32, name: "Rice", price: "$3.50", image: "/images/rice.png", subcategory: "Staples" },
    {id:33, name: "Canned Beans", price: "$1.80", image: "/images/beanscan.png", subcategory: "Canned Food" },
  ],
  Snacks: [
    {id:34, name: "Potato Chips", price: "$1.20", image: "/images/chips.png", subcategory: "Chips" },
    {id:35, name: "Cookies", price: "$2.00", image: "/images/cookies.png", subcategory: "Biscuits" },
    {id:36, name: "Granola Bar", price: "$1.50", image: "/images/granola.png", subcategory: "Healthy Snacks" },
  ],
  Health: [
    {id:37, name: "Multivitamins", price: "$8.00", image: "/images/vitamins.png", subcategory: "Supplements" },
    {id:38, name: "First Aid Kit", price: "$12.00", image: "/images/firstaid.png", subcategory: "Medical Supplies" },
    {id:39, name: "Thermometer", price: "$5.00", image: "/images/thermometer.png", subcategory: "Health Devices" },
  ],
  Personal: [
    {id:40, name: "Shampoo", price: "$4.00", image: "/images/shampoo.png", subcategory: "Hair Care" },
    {id:41, name: "Toothpaste", price: "$2.50", image: "/images/toothpaste.png", subcategory: "Oral Care" },
    {id:42, name: "Body Lotion", price: "$3.50", image: "/images/lotion.png", subcategory: "Skin Care" },
  ],
  "Baby care": [
    {id:43, name: "Baby Lotion", price: "$3.00", image: "/images/babylotion.png", subcategory: "Skin Care" },
    {id:44, name: "Baby Wipes", price: "$2.20", image: "/images/babywipes.png", subcategory: "Hygiene" },
    {id:45, name: "Infant Formula", price: "$10.00", image: "/images/formula.png", subcategory: "Nutrition" },
  ],
};


const allCategories = Object.keys(productsByCategory);

const getSubcategories = (category: string) => {
  const products = productsByCategory[category];
  const subSet = new Set(products?.map((p) => p.subcategory).filter(Boolean));
  return Array.from(subSet) as string[];
};

export default function CategoryPage() {
  const { category } = useParams();
  const categoryStr = Array.isArray(category) ? category[0] : category || '';
  const decodedCategory = decodeURIComponent(categoryStr);
  

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [allChecked, setAllChecked] = useState(true);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

function openQuickView(product: Product) {
  setQuickViewProduct(product);
}


function closeQuickView() {
  setQuickViewProduct(null);
}

 
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const containerRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (decodedCategory && allCategories.includes(decodedCategory)) {
      setSelectedCategories([decodedCategory]);
      const subs = getSubcategories(decodedCategory);
      setSelectedSubcategories(subs);
      setAllChecked(false);
      setVisibleCount(8); 
    }
  }, [decodedCategory]);

  const toggleCategory = (cat: string) => {
    const subcategoriesOfCat = getSubcategories(cat);
    setSelectedCategories((prev) => {
      const isSelected = prev.includes(cat);
      const updated = isSelected ? prev.filter((c) => c !== cat) : [...prev, cat];
      setSelectedSubcategories((prevSubs) => {
        return isSelected
          ? prevSubs.filter((sub) => !subcategoriesOfCat.includes(sub))
          : Array.from(new Set([...prevSubs, ...subcategoriesOfCat]));
      });
      setAllChecked(false);
      setVisibleCount(8);
      return updated;
    });
  };

  const toggleSubcategory = (sub: string) => {
    setAllChecked(false);
    setSelectedSubcategories((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
    setVisibleCount(8);
  };

  const handleAllToggle = () => {
    if (allChecked) {
      setSelectedCategories([]);
      setSelectedSubcategories([]);
      setAllChecked(false);
      setVisibleCount(8);
    } else {
      setSelectedCategories(allCategories);
      const allSubs = allCategories.flatMap(getSubcategories);
      setSelectedSubcategories(allSubs);
      setAllChecked(true);
      setVisibleCount(8);
    }
  };

  const allFilteredProducts = useMemo(() => {
    if (allChecked || (selectedCategories.length === 0 && selectedSubcategories.length === 0)) {
      return Object.values(productsByCategory).flat();
    }
    let products = selectedCategories.flatMap((cat) => productsByCategory[cat] || []);
    if (selectedSubcategories.length > 0) {
      products = products.filter((p) => selectedSubcategories.includes(p.subcategory || ""));
    }
    return products;
  }, [allChecked, selectedCategories, selectedSubcategories]);

  const visibleProducts = useMemo(
    () => allFilteredProducts.slice(0, visibleCount),
    [allFilteredProducts, visibleCount]
  );

  
  useEffect(() => {
    if (isLoadingMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry.isIntersecting && visibleCount < allFilteredProducts.length) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + 8, allFilteredProducts.length));
            setIsLoadingMore(false);
          }, 800);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    const current = loadMoreRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [visibleCount, allFilteredProducts.length, isLoadingMore]);

  
  function onQuickView(productName: string) {
    alert(`Quick View clicked for ${productName}`);
  }
  function onToggleWish(productName: string) {
    setWishlist((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(productName)) {
        newSet.delete(productName);
      } else {
        newSet.add(productName);
      }
      return newSet;
    });
  }
  function onAddToCart(productName: string) {
    alert(`Added ${productName} to cart`);
  }

  const addToCartWithToast = useAddToCartWithToast();


  return (
    
    <div className="bg-gray-50 min-h-screen pb-12 dark:bg-gray-900" ref={containerRef}>
      <Banner />
      
      <div className="max-w-7xl mx-auto px-4 pt-8 flex flex-col lg:flex-row gap-6">
        <aside className="w-full lg:w-1/5 bg-white rounded-md shadow p-4 dark:text-white dark:bg-black">
          <h2 className="text-lg font-semibold mb-4">Categories</h2>
          <div className="mb-2">
            <label className="inline-flex items-center space-x-2">
              <input
                type="checkbox"
                checked={allChecked}
                onChange={handleAllToggle}
                className="accent-green-600 w-5 h-5"
              />
              <span className="font-semibold">All</span>
            </label>
          </div>
          <ul className="space-y-2 max-h-[75vh] overflow-auto pr-1">
            {allCategories.map((cat) => {
              const isChecked = selectedCategories.includes(cat);
              const subcategories = getSubcategories(cat);
              return (
                <li key={cat}>
                  <label className="inline-flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleCategory(cat)}
                      className="accent-green-600 w-4 h-4"
                    />
                    <span className="font-medium">{cat}</span>
                  </label>
                  {isChecked && subcategories.length > 0 && (
                    <ul className="ml-6 mt-1 space-y-1 text-sm text-gray-600 dark:text-white">
                      {subcategories.map((sub) => (
                        <li key={sub}>
                          <label className="inline-flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="accent-green-600 w-4 h-4"
                              checked={selectedSubcategories.includes(sub)}
                              onChange={() => toggleSubcategory(sub)}
                            />
                            <span>{sub}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        <main className="flex-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
  <h1 className="text-xl font-bold dark:text-white">
    {allFilteredProducts.length} Items Found
  </h1>

 
  <div className="flex items-center gap-2 overflow-x-auto max-w-full md:max-w-none">
    <button
      onClick={() => setView('grid')}
      className={`p-2 border rounded ${view === 'grid' ? 'bg-green-100 text-green-600' : 'text-gray-600 dark:text-white hover:text-green-600'}`}
      aria-label="Grid view"
    >
      <FiGrid />
    </button>
    <button
      onClick={() => setView('list')}
      className={`p-2 border rounded ${view === 'list' ? 'bg-green-100 text-green-600 ' : 'text-gray-600 dark:text-white hover:text-green-600'}`}
      aria-label="List view"
    >
      <FiList />
    </button>
    <Select>
      <SelectTrigger className="w-[160px] md:w-[180px] dark:text-white">
        <SelectValue placeholder="Sort By" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="default">
          <span className="flex items-center gap-2">
            <ArrowDownAZ className="w-4 h-4" />
            Default
          </span>
        </SelectItem>
        <SelectItem value="low">
          <span className="flex items-center gap-2">
            <ArrowDownAZ className="w-4 h-4" />
            Price: Low to High
          </span>
        </SelectItem>
        <SelectItem value="high">
          <span className="flex items-center gap-2">
            <ArrowDownZA className="w-4 h-4" />
            Price: High to Low
          </span>
        </SelectItem>
      </SelectContent>
    </Select>

   
    <button
      className="ml-2 border rounded p-2 text-gray-600 sm:hidden"
      aria-label="Filter"
    >
      <FiList className="w-5 h-5" />
    </button>

    
    <button
      className="ml-2 border rounded px-3 py-2 text-sm text-gray-600 hidden sm:flex dark:text-white"
    >
      Filter
    </button>
  </div>
</div>


          {visibleProducts.length === 0 && (
            <p className="text-center text-gray-500 text-lg mt-12">No items found for selected filters.</p>
          )}

          <div className={view === 'grid' 
                                          ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6" 
                                          : "grid grid-cols-1 md:grid-cols-2 gap-4"}>

            {visibleProducts.map((item) => {
              const wished = wishlist.has(item.name);
              return (
                <div
                  key={item.name}
                  className={`bg-white p-4 dark:text-white dark:bg-gray-800 rounded shadow hover:shadow-md transition relative group ${
                    view === 'list' ? 'flex items-center space-x-4' : ''
                  }`}
                >
                  {item.discount && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full z-20">
                      {item.discount}
                    </span>
                  )}
                  
                  
                  <div className={`relative ${view === 'list' ? 'w-24 h-24 flex-shrink-0' : 'w-full h-48 mb-4'}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-contain w-full h-full rounded"
                    />
                    
                    <div
                      className="absolute inset-0  bg-opacity-30 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity rounded cursor-default z-10"
                      aria-label={`Actions for ${item.name}`}
                    >
                      <TooltipProvider>
                       <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity rounded-xl">
                                   <Tooltip>
                                     <TooltipTrigger asChild>
                                       <FiEye
                                          className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                                            //  onClick={() => onQuickView(item.name)}
                                            onClick={() => openQuickView(item)}
                                            />

                                     </TooltipTrigger>
                                     <TooltipContent side="top">Quick View</TooltipContent>
                                   </Tooltip>
                       
                                   <Tooltip>
                                     <TooltipTrigger asChild>
                                       <FiHeart className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700" />
                                     </TooltipTrigger>
                                     <TooltipContent side="top">Wishlist</TooltipContent>
                                   </Tooltip>
                       
                                   <Tooltip>
                                     <TooltipTrigger asChild>
                                       {/* <FiShoppingBag className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700" /> */}
                                       <FiShoppingBag
  className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
  onClick={() => addToCartWithToast({
    id: item.id,
    name: item.name,
    price: typeof item.price === 'string' ? parseFloat(item.price.replace('$', '')) : item.price,
    image: item.image,
  })}
/>

                                     </TooltipTrigger>
                                     <TooltipContent side="top">Add to Cart</TooltipContent>
                                   </Tooltip>
                                 </div>

                       
                      </TooltipProvider>
                    </div>
                  </div>

                  <div className={view === 'grid' 
                    ? 'flex-1 flex flex-col items-center justify-center text-center' 
                    : 'flex flex-col justify-center'}>
                      <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500">Organic Shop</p>
                    <p className="text-green-600 font-bold">{item.price}</p>
                  </div>
                </div>
              );
            })}

            
            {visibleCount < allFilteredProducts.length && (
              <div
                ref={loadMoreRef}
                className="col-span-full flex flex-col items-center justify-center py-10"
              >
                <div className="relative">
                  <svg
                    className="animate-spin h-10 w-10 text-green-600 dark:text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                </div>
                <p className="mt-3 text-sm text-muted-foreground dark:text-white">Loading more items...</p>
              </div>            
            )}
            
          </div>
          
        </main>
        
      </div>
   
   {quickViewProduct && (
  <QuickViewModal
  product={quickViewProduct}
  onClose={closeQuickView}
  onAddToCart={async (product: Product, qty: number) => {
    // alert(`Added ${qty} × ${product.name} to cart`);
  }}
  onBuyNow={async (product: Product, qty: number) => {
    // alert(`Buying now: ${qty} × ${product.name}`);
  }}
/>

)}

    </div> 
     
  );
}