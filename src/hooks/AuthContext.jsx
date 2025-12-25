import { createContext, useContext, useEffect, useRef, useState } from "react";
import { toastError, toastSuccess } from "../utils/toast";
import { check_current_user, login_user, LogoutApi } from "../api_services/sales/apiService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const hasFetchedUser = useRef(false)
  // Function to fetch the user only if a valid session exists
  const fetchUser = async () => {
    try {
      const response = await check_current_user();
      setUser(response.data.userDetails);
      localStorage.setItem("image",response?.data?.userDetails?.profile_img)
      setIsAuthenticated(true);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!hasFetchedUser.current) {
      console.log("fetching user")
      fetchUser()
      hasFetchedUser.current = true
    }
  }, [])


  // Login function
  const login = async (loginData) => {
    try {
      setUser(null)
      try {
        const response = await login_user(loginData);
      console.log("response", response)
      if (response.message === "User is not confirmed.") {
        toastError("User is not confirmed.");
        return { statusCode: 401, message: "User is not confirmed." };
      } else if (response.message === "Invalid credentials - Incorrect password") {
        toastError("Invalid credentials - Incorrect password");
        return { statusCode: 401, message: "Invalid credentials - Incorrect password" };
      }
      setIsAuthenticated(true);
      setTimeout(() => {
        setUser(response.userDetails);

      }, 2000)
      return response;
      } catch (error) {
        console.log("error dmcd ", error)
        return { statusCode: error.statusCode || 400 , message : error.message || "Something went wrong"}
      }
      
      
    } catch (error) {
      return { statusCode: 401, message: error.message };
    }
  };

  const logout = async () => {
    try {
      await LogoutApi();
        
      setUser(null);
      setIsAuthenticated(false)
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  };



  return (
    <AuthContext.Provider value={{
      user, setUser, loading, login, fetchUser, isAuthenticated,logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);