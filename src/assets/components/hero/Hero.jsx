import React from 'react';
import './hero.css'
import b from '../../../assets/vector1.png'
import a from '../../../assets/Clip path group.png'

const Hero = ({progress,resolved}) => {
    return (
       
        <div className='flex-col p-1 md:flex flex-row justify-between max-w-[1400px] mx-auto '>
            

            <div className=" p mt-10 h-[250px] md:w-[650px] flex flex-col justify-center items-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-2xl relative">
                <div className="absolute left-0 h-full top-0"> <img src={b} alt="" className="" /></div>
                <div className="absolute right-0 h-full top-0"> <img src={a} alt="" className="" /></div>
            
                <p className="text-[24px] text-white">In-Progress</p>
                <h3 className="font-semibold text-[60px] text-white">{progress}</h3>
            </div>
            <div className="mt-10 h-[250px] md:w-[650px] flex flex-col justify-center items-center bg-gradient-to-r from-[#54CF68] to-[#00827A] rounded-2xl relative">

                <div className="absolute left-0 h-full top-0"> <img src={b} alt="" className="" /></div>
                <div className="absolute right-0 h-full top-0"> <img src={a} alt="" className="" /></div>
            
                <p className="text-[24px] text-white">Resolved</p>
                <h3 className="font-semibold text-[60px] text-white">{resolved}</h3>
            </div>
        </div>
    );
};

export default Hero;