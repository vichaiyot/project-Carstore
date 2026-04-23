import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/UserAuthContext';

const Register = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user , setUser] = useState("")
  const [error, setError] = useState("")
  const { signUp } = useUserAuth()
  let navigate = useNavigate()

const handleSubmit = async (e)=>{
  e.preventDefault();
  setError("")

  try{
    await signUp(email, password)   // ✅ เอา user ออก
    alert("สมัครเป็นสมาชิกเรียบร้อบ!!")
 navigate("/")                 // ✅ ใช้ได้แล้ว
  } catch(err){
    alert("มีบางอย่างผิดปกติ"+ err.message);

  }
}
    


  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-header">
          <h2>สมัครสมาชิก</h2>
          <p>เข้าร่วมกับ CAR hand 2 เพื่อรับสิทธิพิเศษมากมาย</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>ชื่อผู้ใช้งาน</label>
            <input 
              type="text" 
              name="username" 
              placeholder="ระบุชื่อผู้ใช้งาน" 
              onChange={(e)=>setUser(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>อีเมล</label>
            <input 
              type="email" 
              name="email" 
              placeholder="example@mail.com" 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>รหัสผ่าน</label>
            <input 
              type="password" 
              name="password" 
              placeholder="อย่างน้อย 6 ตัวอักษร" 
              onChange={(e) =>{setPassword(e.target.value)}} 
              required 
            />
          </div>

          <button type="submit" variant='primary' className="btn-register">สร้างบัญชีผู้ใช้</button>
        </form>

        <div className="register-footer">
          <p>มีบัญชีอยู่แล้วใช่หรือไม่? <Link to="/">เข้าสู่ระบบ</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;