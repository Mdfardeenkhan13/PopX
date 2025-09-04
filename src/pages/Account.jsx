import { useContext } from "react";
import { UserContext } from "../context/userContext";

const Account = () => {
  const { user } = useContext(UserContext);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-[375px] h-[812px] bg-[#F7F8F9] overflow-hidden">
        <div className="flex items-center h-16 bg-white px-4">
          <h1 className="font-rubik font-normal text-[18px] leading-[21px] text-[#1D2226] capitalize">
            Account Settings
          </h1>
        </div>

        <div className="flex items-center gap-4 p-6 pb-8">
          <div className="relative w-20 h-20 border rounded-full">
            <img src="/Ellipse.png" alt="profile" className="object-cover w-full h-full" />
            <div className="absolute bottom-0 right-0 w-6 h-5 cursor-pointer">
              <img src="/Group.png" alt="camera" />
            </div>
          </div>

          <div>
            <p className="font-rubik font-medium text-[15px] leading-[19px] text-[#1D2226] capitalize">
              {user?.name || "Marry Doe"}
            </p>
            <p className="font-rubik font-normal text-[15px] leading-[19px] text-[#1D2226] capitalize">
              {user?.email || "marry@Gmail.Com"}
            </p>
          </div>
        </div>

        <div className="px-4">
          <p className="font-rubik font-normal text-[14px] leading-[22px] text-[#1D2226] opacity-60 capitalize">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy 
            Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
};

export default Account;