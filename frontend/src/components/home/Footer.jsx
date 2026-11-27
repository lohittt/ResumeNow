import React from 'react'

const Footer = () => {
  return (
    <>
    <style>{`
                @import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
            
                * {
                    font-family: "Poppins", sans-serif;
                }
            `}</style>




            <footer className='bg-gradient-to-r from-gray-500 via-green-500 to-gray-500 py-12 px-4 sm:px-6 lg:px-8 '>
                <div className='w-full max-w-7xl mx-auto'>
            
                    <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
            
                        <div className="w-full md:w-[45%] lg:w-[35%] flex flex-col items-center md:items-start text-center md:text-left">
                            <a href="https://prebuiltui.com">
                               <img src = '/logo.svg' alt="Logo" className='w-full max-w-52 h-auto'/>   
                            </a>
                            <div className='w-full max-w-52 h-px mt-8 bg-linear-to-r from-black via-white/25 to-black'></div>
                            
                        </div>
            
                        <div className="w-full md:w-[45%] lg:w-[15%] flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className='text-sm text-white font-medium'>Important Links</h3>
                            <div className="flex flex-col gap-2 mt-6">
                                <a href="#" className='text-sm text-black/60 hover:text-white transition-colors'>Home</a>
                                <a href="#" className='text-sm text-black/60 hover:text-white transition-colors'>About</a>
                                <a href="#" className='text-sm text-black/60 hover:text-white transition-colors'>Portfolio</a>
                                <a href="#" className='text-sm text-black/60 hover:text-white transition-colors'>Contact</a>
                                <a href="#" className='text-sm text-black/60 hover:text-white transition-colors'>FAQ</a>
                            </div>
                        </div>
            
                        
            
            
            
                    </div>
            
                    <div className='w-full h-px mt-16 mb-4 bg-linear-to-r from-black via-white/25 to-black'></div>
            
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className='text-xs text-white/60'>© 2025 ResumeNow</p>
                        <div className="flex items-center gap-6">
                            <a href='#' className='text-xs text-white/60 hover:text-white transition-colors'>Terms & Conditions</a>
                            <div className='w-px h-4 bg-white/20'></div>
                            <a href='#' className='text-xs text-white/60 hover:text-white transition-colors'>Privacy Policy</a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
  )
}

export default Footer
