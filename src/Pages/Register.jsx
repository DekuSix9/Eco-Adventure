import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {AuthContext} from '../layout/AuthProvider'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const Register = () => {
     const{createUser}=useContext(AuthContext);
     const navigete=useNavigate();
     const[error,setError]=useState('');
     const [showPassword,setShowPassword]=useState(false)

      const handleSubmit=(e)=>{
        e.preventDefault();
          
        const name=e.target.name.value;
         const email=e.target.email.value;
          const password=e.target.password.value;
          console.log(name,email,password);

            if(password.length<6){
              setError("password must be 6 characters or longer")
              return;
            }


           createUser(email,password)
           .then(result=>{
            console.log(result.user);
            navigete('/login')
           })
           .catch(error=>{
            console.log(error.message)
           })



      }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-green-700">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <h2 className="text-3xl font-bold text-center text-green-800">Create an Account</h2>
        <p className="text-gray-500 text-center mt-2">Sign up to get started</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
            name="name"
              type="text"
              placeholder="Enter your name"
              className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
              
            />
          
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
            name="email"
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Password */}
          <div className=" relative">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
            name="password"
             type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              className="mt-1 w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
             <button 
            type="button"
            onClick={()=>setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 top-8 px-3 flex items-center text-gray-500">

            {
              showPassword ? (<AiOutlineEyeInvisible size={20}></AiOutlineEyeInvisible>):(<AiOutlineEye size={20}></AiOutlineEye>)
            }

            </button>
          </div>
              {
                error && <p className=" text-red-600">{error}</p>
              }
          {/* Button */}
          <button
            type="submit"
            className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition"
          >
            Register
          </button>
        </form>

        {/* Footer Links */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-green-700 hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
