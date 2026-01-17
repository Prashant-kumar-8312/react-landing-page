const Footer = () => {
    return (

        <div>

            <div className="h-83 flex justify-between items-center">

                <div className="h-75 pl-4 w-1/3 ml-7">
                  
                  <h2  className="text-2xl text-blue-600 font-bold mt-4">Sitemark</h2>
                  <h2 className="mt-8 text-2xl font-bold">Join the newsletter</h2>
                  <p className="mt-2 text-gray-400">Subscribe for weekly updates . No spams ever</p>
                  <p className="mt-8 text-gray-400">Email</p>

                  <div className="mt-4">

                    <input placeholder="Your email address"  className="border  hover:border-neutral-400 rounded-md w-53 h-8 pl-4" />
                    <button className="bg-white h-8 w-24 text-black rounded-md  ml-7 hover:bg-gray-600">Subscribe</button>

                  </div>


                </div>


                <div className="flex flex-wrap gap-17 h-75 mr-7 w-1/3">

                   <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-bold mt-4">Product</h2>

                    <a className="text-gray-400">Features</a>
                     <a className="text-gray-400">Testimonials</a>
                      <a className="text-gray-400">Highlights</a>
                       <a className="text-gray-400">Pricing</a>
                        <a className="text-gray-400">FAQs</a>


                   </div>


                    <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-bold mt-4">Company</h2>

                    <a className="text-gray-400">About us</a>
                     <a className="text-gray-400">Careers</a>
                      <a className="text-gray-400">Press</a>
                       


                   </div>


                    <div className="flex flex-col gap-4">
                    <h2 className="text-2xl font-bold mt-4">Legal</h2>

                    <a className="text-gray-400">Terms</a>
                     <a className="text-gray-400">Privacy</a>
                      <a className="text-gray-400">Contact</a>
                      


                   </div>




                </div>





            </div>

            
        </div>
    )
}

export default Footer