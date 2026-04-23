import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';


const Login = () => {
 const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { logIn } = useUserAuth()
  let navigate = useNavigate()

  const handleSubmit = async (e)=>{
  e.preventDefault();


  try{
    await logIn(email, password)  
    alert("ขอต้อนรับกลับมา!!")
 navigate("/Home")                
  } catch(err){
  console.log(err.code);

  if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
    alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง ");
  } else {
    alert("เกิดข้อผิดพลาด: " + err.message);
  }
}
}

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>ยินดีต้อนรับกลับมา</h2>
          <p>เข้าสู่ระบบเพื่อจัดการข้อมูลของคุณ</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>อีเมล / ชื่อผู้ใช้งาน</label>
            <input 
              type="text" 
              name="email"
              placeholder="example@mail.com" 
              onChange={(e)=>setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="form-group">
            <label>รหัสผ่าน</label>
            <input 
              type="password" 
              name="password"
              placeholder="ระบุรหัสผ่านของคุณ" 
              onChange={(e)=>setPassword(e.target.value)}
              required 
            />
          </div>

         

          <button type="submit" className="btn-login">เข้าสู่ระบบ</button>
        </form>

       

        <div className="login-footer">
          <p>ยังไม่มีบัญชี? <Link to="/register">สมัครสมาชิกฟรี</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;