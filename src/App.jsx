import { Navigate, Route, Routes } from "react-router-dom"
import Welcome from "./pages/Welcome"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Account from "./pages/Account"
import { UserContextProvider } from "./context/userContext"


function App() {

  return (
    <UserContextProvider>
      <Routes>
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </UserContextProvider>
  )
}

export default App