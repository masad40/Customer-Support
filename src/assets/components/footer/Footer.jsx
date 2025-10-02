import React from 'react';
import x from "../../../assets/icons8-twitter-20.png"
import n from "../../../assets/icons8-linkedin-20.png"
import f from "../../../assets/icons8-facebook-20.png"
import g from "../../../assets/icons8-gmail-20.png"

const Footer = () => {
    return (
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10 ">
  <nav>
    <h6 className="font-bold text-white">CS — Ticket System</h6>
    <p className="">Our goal is to resolve all your <br /> questions and issues quickly <br /> and efficiently. You can submit <br /> your requests anytime through <br /> our automated ticket system.</p>
  </nav>
  <nav>
    <h6 className="font-bold text-white">Company</h6>
    <p className="link link-hover">About us</p>
    <p className="link link-hover">Contact</p>
    <p className="link link-hover">Jobs</p>
    <p className="link link-hover">Press kit</p>
  </nav>
  <nav>
    <h6 className="font-bold text-white">Services</h6>
    <p className="link link-hover">Products & Services</p>
    <p className="link link-hover">Customer Stories</p>
    <p className="link link-hover">Join Us</p>
  </nav>
  <nav>
    <h6 className="font-bold text-white">Information</h6>
    <p className="link link-hover">Terms of use</p>
    <p className="link link-hover">Privacy policy</p>
    <p className="link link-hover">Download Apps</p>
  </nav>
  <nav>
    <h6 className="font-bold text-whites">Social Links</h6>
    <p className="link link-hover flex gap-1"><img src={x} alt="" />@CS — Ticket System</p>
    <p className="link link-hover flex gap-1"><img src={n} alt="" />@CS — Ticket System</p>
    <p className="link link-hover flex gap-1"><img src={f} alt="" />@CS — Ticket System</p>
    <p className="link link-hover flex gap-1"><img src={g} alt="" />support@cst.com</p>
  </nav>
</footer>
    );
};

export default Footer;