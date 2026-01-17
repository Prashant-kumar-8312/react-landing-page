import { IoSearchOutline } from "react-icons/io5";


const NavBar = () => {     
    return (

       <div >

            <div className="h-17 w-303 flex items-center backdrop-blur-lg justify-between fixed top-7 ml-8 rounded-2xl border border-neutral-400  shadow-md">

                <div className="text-2xl font-bold pl-4 text-blue-600">
                    Sitemark
                </div>

                <div className="flex space-x-6 ">
                    <a href="#" className="text-gray-600 hover:text-blue-600">Docs</a>
                    <a href="#" className="text-gray-600 hover:text-blue-600">Tutorials</a>
                    <a href="#" className="text-gray-600 hover:text-blue-600">Blog</a>
                    <a href="#" className="text-gray-600 hover:text-blue-600">Community</a>
                    <a href="#" className="text-gray-600 hover:text-blue-600">GitHub</a>
                    <a href="#" className="text-gray-600 hover:text-blue-600">About</a>

                </div>

                <div className="flex space-x-4">

                    <button className=" text-white  px-4 py-2  h-11 w-23 rounded-2xl hover:bg-blue-400">
                      Sign In
                    </button>   

                    <button className="bg-white text-black border mr-4 h-11 w-23 rounded-2xl hover:bg-blue-400">Sign Up</button>

              </div>


     </div>
            


            <div className="mt-32 ml-8 h-44 flex flex-col justify-center items-start space-y-4">
                <h2 className="text-7xl font-bold">Blog</h2>
                <span className=" text-2xl">Stay in the loop with the latest about our products</span>
            </div>

            <div className="h-24 ml-8 flex items-center justify-between">

                <div className="flex space-x-8">

                    <a className="border border-neutral-400 rounded-2xl h-7 px-3 w-33 hover:bg-gray-400">All categories</a>
                    <a className=" h-7 w-32 rounded-2xl px-4 hover:bg-gray-400" >Company</a>
                    <a  className=" h-7 w-32 rounded-2xl px-4 hover:bg-gray-400">Product</a>
                    <a className=" h-7 w-32 rounded-2xl px-4 hover:bg-gray-400">Design</a>
                    <a className=" h-7 w-32 rounded-2xl px-4 hover:bg-gray-400">Engineering</a>
                     
                 </div>  

                 <div>
                    
                        
                  <button type="text"  className=" border h-9  hover:border-neutral-400 rounded-2xl h-10  gap-8 w-52 flex items-center justify-between mr-19 px-4"><span className="font-medium text-gray-400"><IoSearchOutline /></span>
                     Search
                  </button>

                 

                  
                   
              </div>  


            </div>


            


       </div>
    )

}


export default NavBar