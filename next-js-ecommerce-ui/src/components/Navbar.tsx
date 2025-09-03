"use client";

import { useContext, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { MdLocalOffer, MdLocalPhone, MdOutlineLocalOffer, MdOutlineShoppingBag, MdOutlineShoppingCart } from "react-icons/md";
import { FiTruck } from "react-icons/fi";
import {
  FaBars,
  FaTimes,
  FaUserCircle,
  FaLock,
  FaRegHeart,
  FaArrowAltCircleRight,
  FaCog,
  FaSignOutAlt,
  FaWallet,
  FaAddressCard,
  FaShoppingBag,
} from "react-icons/fa";
import { BsFillGridFill } from "react-icons/bs";
import { ImAddressBook } from "react-icons/im";

import { useCart } from "@/components/shopping_cart/CartContext";
import { ThemeContext } from "@/context/themeContext";
import SignInModal from "@/components/SignInModal";
import SignUpModal from "@/components/SignUpModal";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import LocationSelector from "@/components/LocationSelector";
import ModuleSelectorModal from "./ModuleSelectorModal";
import Logo from "../app/images/logo.png";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showModuleModal, setShowModuleModal] = useState(false);
  const [activeModule, setActiveModule] = useState("");

  const { isDarkMode, toggleTheme }: any = useContext(ThemeContext);
  const { toggleCart, items } = useCart();

  const [signInOpen, setSignInOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);

  
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn === "true") setIsLoggedIn(true);
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };


  const [userName, setUserName] = useState<string | null>(null);

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    const parsedUser = JSON.parse(storedUser);
    setUserName(parsedUser.name || "Guest User");
  }
}, []);




const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("isLoggedIn");
  setIsLoggedIn(false);
  window.location.href = "/"; 
};
  
  return (
    <header
      className={`shadow-md sticky top-0 z-50 bg-white dark:bg-black ${
        isDarkMode ? "bg-gray-900 text-white" : ""
      }`}
    >
      {/* Mobile Navbar */}
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-4 py-3">
        <div className="flex items-center space-x-8">
          <BsFillGridFill
            onClick={() => setShowModuleModal(true)}
            className="lg:hidden text-2xl text-gray-500 cursor-pointer"
          />

          <LocationSelector />
        </div>

        <div className="lg:hidden flex items-center space-x-2">
          <div className="flex items-center px-3 text-xl text-gray-500">
            {isLoggedIn ? (
           <DropdownMenu>
  <DropdownMenuTrigger asChild>
  <div className="flex items-center gap-2 cursor-pointer">
    <FaUserCircle className="text-2xl text-green-600" />
    <span className="text-sm sm:text-base font-bold text-gray-800 uppercase">
      {userName || "Guest User"}
    </span>
  </div>
</DropdownMenuTrigger>

  <DropdownMenuContent align="end" className="w-56">
    <DropdownMenuItem asChild>
      <Link href="/account?tab=profile" className="flex items-center gap-2 ">
        <FaUserCircle className="text-gray-600 " />
        Profile Settings
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=orders" className="flex items-center gap-2">
        <MdOutlineShoppingBag className="text-gray-600 " />
        My Orders
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=wallet" className="flex items-center gap-2">
        <FaWallet className="text-gray-600" />
        Wallet
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=coupons" className="flex items-center gap-2">
        <MdOutlineLocalOffer className="text-gray-600" />
        Coupons
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=settings" className="flex items-center gap-2">
        <FaCog className="text-gray-600" />
        Settings
      </Link>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem
      onClick={handleLogout}
      className="flex items-center gap-2 text-red-600"
    >
      <FaSignOutAlt />
      Logout
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

            ) : (
              <FaUserCircle onClick={() => setSignInOpen(true)} />
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-xl text-green-600" />
            )}
          </button>
        </div>

        {/* Desktop Topbar */}
        <div className="hidden lg:flex items-center">
          <div className="flex items-center mr-4">
            <Switch onClick={toggleTheme} className="cursor-pointer" />
            <span className="ml-2">Dark Mode</span>
          </div>
          <div>
            <Button variant="ghost" className="border-0 mr-4 cursor-pointer">
              <MdLocalPhone /> 01958000000
            </Button>
          </div>
          <div className="items-center">
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="absolute right-0 top-full h-screen w-64 z-40 lg:hidden bg-white shadow-md p-4 space-y-4 dark:bg-gray-900 dark:text-green-600">
          <ul className="space-y-4">
            <li>
              <Link href="/home">Home</Link>
            </li>
            <li>
              <Link href="#">Categories</Link>
            </li>
            <li>
              <Link href="#">Stores</Link>
            </li>
          </ul>
          <div onClick={toggleTheme} className="flex items-center">
            <Switch />
            <span className="ml-2">Dark Mode</span>
          </div>
          <div>
            <LanguageSwitcher />
          </div>
        </div>
      )}

      {/* Desktop Navbar */}
      <nav className="max-w-7xl mx-auto hidden lg:flex justify-between items-center px-4 py-3">
        <div className="flex items-center space-x-4">
          <Link href="/home">
            <Image src={Logo} alt="logo" className="h-8 w-28" />
          </Link>

          {/* NavigationMenu */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/home"
                    className="font-semibold px-4 py-2 hover:text-green-600 dark:hover:text-green-400"
                  >
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold hover:text-green-600 dark:hover:text-green-400 cursor-pointer">
                  Categories
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-6 bg-white shadow-md rounded-xl min-w-[700px] dark:bg-gray-900 dark:text-white">
                  <div className="grid grid-cols-5 gap-6 mt-5 ">
                    
                    <div>
                <h4 className="font-semibold mb-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer">Beverages</h4>
                <ul className="space-y-4 text-sm text-gray-700 dark:bg-gray-900 dark:text-white">
                  {/* <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Water</a></li> */}
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="/category/${category}">Water</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Soft Drinks</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Juices</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Tea</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Coffee</a></li>
                </ul>
                <Link href="/category/${category}">
                <Button variant="destructive" className="mt-3 text-sm items-center dark:bg-green-600 dark:text-white cursor-pointer">
                  View All <span><FaArrowAltCircleRight /></span>
                </Button>
                </Link>
              </div>
               <div>
                <h4 className="font-semibold mb-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer">Pantry</h4>
                <ul className="space-y-4 text-sm text-gray-700 dark:bg-gray-900 dark:text-white">
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Rice</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Pasta</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Flour</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Sugar</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Canned Goods</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer">Cooking</h4>
                <ul className="space-y-4 text-sm text-gray-700 dark:bg-gray-900 dark:text-white">
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Oils</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Vinegar</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Ghee</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Cooking Sauces</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer">Dairy & Eggs</h4>
                <ul className="space-y-4 text-sm text-gray-700 dark:bg-gray-900 dark:text-white">
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Milk</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Cheese</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Eggs</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Butter</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-6 hover:text-green-600 dark:hover:text-green-400 cursor-pointer">Meat</h4>
                <ul className="space-y-4 text-sm text-gray-700 mb-3 dark:bg-gray-900 dark:text-white">
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Processed Meat</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Lamb</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Beef</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Chicken</a></li>
                </ul>
                
              </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="font-semibold hover:text-green-600 dark:hover:text-green-400 cursor-pointer">
                  Stores
                </NavigationMenuTrigger>
                <NavigationMenuContent className="p-6 bg-white shadow-md rounded-xl min-w-[800px] dark:bg-gray-900 dark:text-white">
                  <div className="grid grid-cols-3 gap-6">
                   
                    <div>
                <h4 className="font-semibold mb-4">Popular Stores</h4>
                <ul className="space-y-4 text-sm text-gray-700 dark:bg-gray-900 dark:text-white">
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Family supermarket</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Veggie Market</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Supermarket</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Eco Market</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Online market</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Fresh supermarket</a></li>
                </ul>
                <Button variant="destructive" className="mt-3 text-sm dark:bg-green-600 dark:text-white">
                  View All <span><FaArrowAltCircleRight /></span>
                </Button>
              </div>
              <div>
                <h4 className="font-semibold mb-4">New On 6amMart</h4>
                <ul className="space-y-4 text-sm text-gray-700 dark:bg-gray-900 dark:text-white">
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Supermarket</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Fast Market</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Morning Mart</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Eco Market</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Veggie Market</a></li>
                  <li className="hover:text-green-600 dark:hover:text-green-400"><a href="#">Vegan Market</a></li>
                </ul>
                <Button variant="destructive" className="mt-3 text-sm dark:bg-green-600 dark:text-white">
                  View All <span><FaArrowAltCircleRight /></span>
                </Button>
              </div>

              <div className="bg-green-50 p-4 rounded-lg space-y-4">
                <h4 className="font-semibold text-lg text-green-800 items-center">Campaigns</h4>

                <div className="flex items-start gap-3">
                  <Image
                    src="/images/buy one get one.jpg"
                    alt="Buy One"
                    width={70}
                    height={70}
                    className="rounded-md"
                  />
                  <div>
                    <p className="font-semibold text-green-700">Buy One Get One <span><FaArrowAltCircleRight /></span></p>
                    <p className="text-sm text-gray-700">
                      ‘Buy One Get One FREE’ on all Signature Burgers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Image
                    src="/images/grocery.jpg"
                    alt="Grocery"
                    width={70}
                    height={70}
                    className="rounded-md"
                  />
                  <div>
                    <p className="font-semibold text-green-700">Get Your Grocery Items <span><FaArrowAltCircleRight /></span></p>
                    <p className="text-sm text-gray-700">Get Your Grocery Items</p>
                  </div>
                </div>
              </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center space-x-6">
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-[#27272A] dark:hover:text-[#08D972]">
            <FiTruck className="text-xl cursor-pointer" />
          </button>
          <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-[#27272A] dark:hover:text-[#08D972]">
            <FaRegHeart className="text-xl cursor-pointer" />
          </button>
          <div className="relative">
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                {items.length}
              </span>
            )}
            <button
              onClick={toggleCart}
              className="p-1 rounded hover:bg-gray-200 dark:hover:bg-[#27272A] dark:hover:text-[#08D972]"
            >
              <MdOutlineShoppingCart className="text-2xl cursor-pointer" />
            </button>
          </div>

          {isLoggedIn ? (
            <DropdownMenu>
  <DropdownMenuTrigger asChild>
  <div className="flex items-center gap-2 cursor-pointer">
    <FaUserCircle className="text-2xl text-green-600" />
    <span className="text-sm sm:text-base  text-gray-800 dark:text-white">
      {userName || "Guest User"}
    </span>
  </div>
</DropdownMenuTrigger>

  <DropdownMenuContent align="end" className="w-56">
    <DropdownMenuItem asChild>
      <Link href="/account?tab=profile" className="flex items-center gap-2 cursor-pointer">
        <FaUserCircle className="text-gray-600 dark:text-white " />
        Profile Settings
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=address" className="flex items-center gap-2 cursor-pointer">
        <ImAddressBook className="text-gray-600 dark:text-white" />
        Address Book
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=orders" className="flex items-center gap-2 cursor-pointer">
        <FaShoppingBag className="text-gray-600 dark:text-white" />
        My Orders
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=wallet" className="flex items-center gap-2 cursor-pointer">
        <FaWallet className="text-gray-600 dark:text-white" />
        Wallet
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=coupons" className="flex items-center gap-2 cursor-pointer">
        <MdLocalOffer className="text-gray-600 dark:text-white" />
        Coupons
      </Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/account?tab=settings" className="flex items-center gap-2 cursor-pointer">
        <FaCog className="text-gray-600 dark:text-white" />
        Settings
      </Link>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem
      onClick={handleLogout}
      className="flex items-center gap-2 text-red-600 cursor-pointer dark:text-white dark:hover:text-red-500"
    >
      <FaSignOutAlt className="dark:text-white"/>
      Logout
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

          ) : (
            <button
              className="flex items-center bg-green-600 text-white px-4 py-1.5 rounded-full hover:bg-green-700 cursor-pointer"
              onClick={() => setSignInOpen(true)}
            >
              <FaLock className="mr-1" />
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* Modals */}
      <ModuleSelectorModal
        visible={showModuleModal}
        setVisible={setShowModuleModal}
        active={activeModule}
        setActive={setActiveModule}
      />

      <SignInModal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onSignUpClick={() => {
          setSignInOpen(false);
          setSignUpOpen(true);
        }}
        onLoginSuccess={handleLoginSuccess}
      />

      <SignUpModal
        open={signUpOpen}
        onClose={() => setSignUpOpen(false)}
        onSignInClick={() => {
          setSignUpOpen(false);
          setSignInOpen(true);
        }}
      />
    </header>
  );
};

export default Navbar;
