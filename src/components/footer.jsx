import logo from '../assets/logo.png'
import { FiFacebook } from "react-icons/fi";
import { FiInstagram } from "react-icons/fi";
import { FiTwitter } from "react-icons/fi";
function Footer() {
    return (
        <footer className="w-full bg-slate-900 text-slate-200 pt-[40px] pb-5 px-[5%] md:pt-[60px] font-sans mt-auto">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[40px] max-w-[1200px] mx-auto pb-[40px] border-b border-slate-700 md:pl-20">
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <img src={logo} alt="Logo" className="h-13 w-auto"/>
                        <h1 className="mb-0 text-2xl text-sky-400 font-bold">Cleanlee</h1>
                    </div>
                    <p className="text-slate-400 leading-[1.6]">Professional cleaning services for homes and businesses. Making your space sparkle since 2014.</p>
                </div>
                <div>
                    <h2 className="text-white text-xl mb-5 font-semibold">Services</h2>
                    <ul className="flex flex-col gap-3">
                        <li className="text-slate-400">Residential Cleaning</li>
                        <li className="text-slate-400">Commercial Cleaning</li>
                        <li className="text-slate-400">Deep Cleaning</li>
                        <li className="text-slate-400">Move In/Out Cleaning</li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-white text-xl mb-5 font-semibold">Links</h2>
                    <ul className="flex flex-col gap-3">
                        <li><a href="#" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline">Home</a></li>
                        <li><a href="#" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline">About</a></li>
                        <li><a href="#" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline">Services</a></li>
                        <li><a href="#" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-white text-xl mb-5 font-semibold">Connect with us</h2>
                    <div className="flex gap-7 md:text-2xl mt-5 ml-2">
                        <a href="https://www.facebook.com" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline"><FiFacebook /></a>
                        <a href="https://www.instagram.com" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline"><FiInstagram /></a>
                        <a href="https://www.twitter.com" className="text-slate-400 transition-colors duration-300 hover:text-sky-400 hover:underline"><FiTwitter /></a>
                    </div>
                    <p className="text-slate-400 mt-5 w-40">Follow us for cleaning tips and special offers</p>
                </div>
            </div>
            <div className="text-center pt-5 text-slate-500 text-sm">
                © {new Date().getFullYear()} Cleanlee. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer;