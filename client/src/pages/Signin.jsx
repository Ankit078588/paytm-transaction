import { useState } from "react";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";


const Signin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleFormSubmit() {
    if(!email.trim() || !password.trim()) {
      return toast.error('All fields are required.')
    }

    try {
      setLoading(true);
      const res = await axios.post('http://localhost:3000/api/auth/signin', {email, password}, {
        credientials: true
      })
      toast.success(res.data.message);
      navigate('/dashboard');
    } catch(e) {
      if(e.response) toast.error(e.response.data?.message || 'Something went wrong.');
      else toast.error(e?.message || 'Internal Server Error.');         // To handle : Network error case, in case of offline.
    } finally {
      setLoading(false);
    }
  }


  return (
    <>
      <div className="w-full h-screen max-h-screen flex justify-center items-center bg-zinc-300">
        <div className="bg-white w-sm px-5 py-10 rounded-md">
          <h1 className="text-center font-bold text-2xl mb-1">Login Form</h1>
          <p className="text-sm text-center mb-5">Please login to your account.</p>

          {/* Form */}
          <Button label='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button label='Password' value={password} onChange={(e) => setPassword(e.target.value)}  />

          {/* Signin Button */}
          <div className="flex justify-center items-center  flex-col">
            <button className="w-[150px] px-2 py-2 rounded-md bg-black text-white mb-2 cursor-pointer hover:bg-gray-800" onClick={handleFormSubmit}>{loading? 'Loading...' : 'Login'}</button>
            <p className="text-sm"> 
              <span className="mr-1">Already have an account? </span>
              <Link to={'/signup'} className="underline cursor-pointer">Signup</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Signin;