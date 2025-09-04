import { useContext, useState } from "react"
import { UserContext } from "../context/userContext"
import { useNavigate } from "react-router-dom"


const Register = () => {
  const { setUser } = useContext(UserContext)
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    companyName: "",
    agency: "yes"
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmitButton = (e) => {
    e.preventDefault();

    setUser({
      name: formData.name,
      email: formData.email,
    })

    navigate("/account")
  }

  const isFormValid = !!(
    formData.name &&
    formData.phone &&
    formData.email &&
    formData.password &&
    formData.companyName
  )


  return (
    <div className="flex items-center justify-center min-h-screen  bg-white">
      <div className=" h-[812px] w-[375px] bg-[#F7F8F9] p-6 flex flex-col justify-between">

        <h1 className="text-[28px] leading-[36px] font-medium text-[#1D2226] mb-6">
          Create your <br /> PopX account
        </h1>

        <form className="flex flex-col justify-between h-full" onSubmit={handleSubmitButton}>
          {/* Full Name */}
          <div className="space-y-5">
            <div className="relative">
              <label className="block text-sm text-[#6C25FF] bg-[#F7F8F9]  w-25 pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
                Full Name<span className="text-[#DD4A3D]">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                onChange={handleInputChange}
                className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
              />
            </div>

            {/* Phone Number */}
            <div className="relative">
              <label className="block text-sm text-[#6C25FF] bg-[#F7F8F9] w-27 pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
                Phone number<span className="text-[#DD4A3D]">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                onChange={handleInputChange}
                className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label className="block text-sm text-[#6C25FF] bg-[#F7F8F9] w-25 pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
                Email address<span className="text-[#DD4A3D]">*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleInputChange}
                className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm text-[#6C25FF] bg-[#F7F8F9] w-25 pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
                Password <span className="text-[#DD4A3D]">*</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleInputChange}
                className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
              />
            </div>

            {/* Company Name */}
            <div className="relative">
              <label className="block text-sm text-[#6C25FF] bg-[#F7F8F9] w-26 pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
                Company name
              </label>
              <input
                type="text"
                name="companyName"
                placeholder="Enter your company name"
                onChange={handleInputChange}
                className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
              />
            </div>

            {/* Agency Radio */}
            <div>
            <label className="block text-sm text-[#1D2226] font-medium mb-2">
              Are you an Agency?<span className="text-[#DD4A3D]">*</span>
            </label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={formData.agency === "yes"}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#6C25FF]"
                />
                <span className="text-sm text-[#1D2226]">Yes</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={formData.agency === "no"}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#6C25FF]"
                />
                <span className="text-sm text-[#1D2226]">No</span>
              </label>
            </div>
          </div>
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-[335px] h-[46px] ${isFormValid
                ? "bg-[#6C25FF] hover:bg-[#5a1fd9] cursor-pointer"
                : "bg-[#CBCBCB] cursor-not-allowed"
              } text-white font-medium rounded-md mt-6 transition`}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;