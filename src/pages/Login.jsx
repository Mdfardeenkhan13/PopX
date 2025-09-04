import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/userContext"

const Login = () => {
  const { setUser } = useContext(UserContext)
  const navigate = useNavigate()

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLoginClick = (e) => {
    e.preventDefault();

    if (email && password) {
      setUser({
        name: email.split("@")[0],
        email: email
      })
    }

    navigate("/account")
  }

  const isFormValid = email.trim() !== "" && password.trim() !== ""

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className=" h-[812px] w-[375px] bg-[#F7F8F9] p-6 space-y-5">
        <h1 className="font-medium text-[1.75rem] leading-[2.25rem] font-rubik w-[11.75rem] h-[4.313rem] text-[#1D2226]">Signin to your PopX account</h1>
        <p className="font-normal text-[1.125rem] leading-[1.625rem] font-rubik w-[14.5rem] h-12 opacity-60">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <form className="space-y-4" onSubmit={handleLoginClick}>
          <div className="relative">
            <label className="block text-sm text-[#6C25FF] w-25 bg-[#F7F8F9] pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Marry Doe"
              onChange={(e) => setEmail(e.target.value)}
              className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3  text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
            />
          </div>

          <div className="relative">
            <label className="block text-sm text-[#6C25FF] w-25 bg-[#F7F8F9] pl-1 absolute -top-2.5 left-2.5 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Marry Doe"
              onChange={(e) => setPassword(e.target.value)}
              className="w-[335px] h-[40px] border border-[#CBCBCB] rounded-md px-3 text-sm outline-none focus:ring-2 focus:ring-[#6C25FF]"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={!isFormValid}
              onClick={(e) => { handleLoginClick(e) }}
              className={`w-84 h-10  text-white font-medium rounded-md ${isFormValid ? "bg-[#6C25FF] cursor-pointer" : "bg-[#CBCBCB] cursor-not-allowed"}`}  >Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login