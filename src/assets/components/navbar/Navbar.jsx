import React from "react";

const Navbar = () => {
  return (
    <div className="flex px-1 justify-between max-w-[1400px] mx-auto h-[70px] items-center ">
        <div className="">
            <p className="font-bold text-[24px]">CS — Ticket System</p>
        </div>
        <div className="">
            <ul className="flex gap-7 items-center">
                <li className="hidden md:block">Home</li>
                <li className="hidden md:block">FAQ</li>
                <li className="hidden md:block">Changelog</li>
                <li className="hidden md:block">Blog</li>
                <li className="hidden md:block">Download</li>
                <li className="hidden md:block">Contact</li>
                <li className=""><button className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:bg-gradient-to-l from-[#9F62F2] to-[#9F62F2#632EE3] text-white">+ New Ticket</button></li>
            </ul>
        </div>
    </div>
  );
};

export default Navbar;
