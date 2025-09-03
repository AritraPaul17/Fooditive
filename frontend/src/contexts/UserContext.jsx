import { createContext, useState } from "react";
import { localstorageName, port } from "../utils/backendapi";

export const UserContext = createContext();

export const UserContextProvider = (props) => {

    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    const [authUser, setAuthUser] = useState(null);
    const [orders, setOrders] = useState([]);

    const getUser = async () => {
        setIsCheckingAuth(true);
        const backendPort = `${port}/api/auth/getuser`;
        try {
            const token = localStorage.getItem(localstorageName);
            if (!token) {
                setAuthUser(null);
                return;
            }
            const userData = await fetch(backendPort, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
            })
            const result = await userData.json();
            if (!result.success) {
                setAuthUser(null);
            }
            else {
                setAuthUser(result.data);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setIsCheckingAuth(false);
        }
    }

    const getUserOrders = async () => {
        if (!localStorage.getItem(localstorageName)) {
            return;
        }
        const backendPort = `${port}/api/auth/getuserorder`;
        try {
            const token = localStorage.getItem(localstorageName);
            const response = await fetch(backendPort, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
            })
            const result = await response.json();
            if(!result.success){
                return
            }
            let sortedOrders = result.data.sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));
            setOrders(sortedOrders);
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <UserContext.Provider value={{ authUser, isCheckingAuth, getUser, getUserOrders, orders }}>
            {props.children}
        </UserContext.Provider>
    )
}