import React from "react";
import { useNavigate } from "react-router-dom";


function Footer() {
  let navigate = useNavigate()
  const nextpage = ()=>{
    navigate("/hero")
  }
  return (
    <footer>
      <div className="footer-con">
        <div className="footer-con-item">

          <div className="footer-item-1">
            <h4>ดาวน์โหลดแอป CARSOME วันนี้</h4>
            <button className="item-btn" onClick={nextpage}>Download</button>
          </div>

          <div className="footer-item-2">
            <h4>ติดต่อเราได้ที่</h4>
            <p>Facebook</p>
            <p>Twitter</p>
            <p>Google</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>Copyright 2025 , All reserved</p>
         
        </div>
      </div>
    </footer>
  );
}

export default Footer;