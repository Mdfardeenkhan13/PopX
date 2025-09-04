import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center">
      <div className="w-[23.5rem] h-[50.75rem] bg-[#F7F8F9] px-5 pb-10 flex flex-col-reverse">
        <div className="space-y-4">
          <h1 className="font-rubik font-medium text-[28px] leading-[17px] text-[#1D2226] w-[14.5rem] h-[2rem]">
            Welcome to PopX
          </h1>
          <p className="font-rubik font-normal text-[18px] leading-[26px] text-[#1D2226] w-[14.5rem] h-[3rem] opacity-60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <div className="grid grid-rows-2 gap-3 pt-4">
            <button
              onClick={() => navigate("/register")}
              className="w-[21rem] h-[2.875rem] bg-[#6C25FF] text-white font-medium rounded-md cursor-pointer"
            >
              Create Account
            </button>

            <button
              onClick={() => navigate("/login")}
              className="w-[21rem] h-[2.875rem] bg-[#6C25FF4B] text-[#1D2226] font-medium rounded-md cursor-pointer"
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;