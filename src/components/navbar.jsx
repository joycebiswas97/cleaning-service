import { FaHome,FaStar } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { MdMiscellaneousServices } from "react-icons/md";
import icon from '../assets/icon.png'

const menu=[
    {
        title:"Home",
        icon:<FaHome />
    },
    {
        title:"About",
        icon:<FcAbout className='text-black'/>
    },
    {
        title:"Services",
        icon:<MdMiscellaneousServices />
    },
    {
        title:"Testimonials",
        icon:<FaStar />
    }
]
function Navbar() {
    return(
        <div className="flex justify-between items-center h-25 md:h-20 p-3 md:p-10 bg-[#5E7AC4]">
            <div className="flex flex-col md:flex-row items-center gap-2">
                <img src={icon} alt="icon" className="w-10 h-10 md:w-15 md:h-15 rounded mt-3 md:mt-0" />
                <h1 className="text-lg md:text-2xl">SparkleClean</h1>
            </div>
            
            <ul className='gap-3 text-sm md:text-base flex md:flex-row md:gap-10 items-center'> 
                {menu.map((item,index)=>(
                    <li key={index} className="icons">{item.icon}
                    <span className="hidden md:block">{item.title}</span></li>
                ))}
                
                <li className='bg-[#3852B4] text-white px-2 py-1 md:px-4 md:py-2 rounded-full text-sm md:text-base cursor-pointer'>Get a Quote</li>
            </ul>
        </div>
    )
}
export default Navbar