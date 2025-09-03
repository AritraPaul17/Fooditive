import { createContext, useState, useContext } from "react";
import { toast } from "react-toastify";
import { localstorageName, port } from "../utils/backendapi";
import { UserContext } from "./UserContext";

export const AdminFoodContext = createContext();

export const AdminFoodContextProvider = (props) => {

    const { authUser } = useContext(UserContext)

    const [foods, setFoods] = useState([]);
    const [allOrders, setAllOrders] = useState([]);
    const [delivered, setDelivered] = useState([]);
    const [orders, setOrders] = useState([]);
    const [fetchingFoods, setFetchingFoods] = useState(false);

    const getAllFoods = async () => {
        try {
            setFetchingFoods(true);
            const url = `${port}/api/auth/getfoods`
            let response = await fetch(url, {
                method: "GET",
            })
            response = await response.json();
            if (!response.success) {
                toast.error(response.message);
                return;
            }
            setFoods(response.data);

        } catch (err) {
            toast.error(err.message);
        } finally {
            setFetchingFoods(false);
        }
    }

    const deleteFood = async (id) => {
        try {
            if (authUser.role !== 'Admin') {
                toast.error("You are not an admin");
                return;
            }
            setFetchingFoods(true);
            const url = `${port}/api/auth/deletefood/${id}`
            const token = localStorage.getItem(localstorageName);
            let response = await fetch(url, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
            })
            response = await response.json();
            if (!response.success) {
                toast.error(response.message);
                return;
            }
            setFoods(foods.filter(item => item._id !== id));
            toast.success(response.message);
        } catch (err) {
            toast.error(err.message);
            console.log(err.message)
        } finally {
            setFetchingFoods(false);
        }
    }

    const getOrders = async () => {
        try {
            setFetchingFoods(true);
            const token = localStorage.getItem(localstorageName);
            const url = `${port}/api/auth/getorder`
            let response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
            })
            response = await response.json();
            if (!response.success) {
                toast.error(response.message);
                setOrders([]);
                return;
            }
            setAllOrders(response.data);
            // if (allOrders) {
            //     setDelivered(allOrders.filter(item => item.orderStatus === 'Delivered'));
            // }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setFetchingFoods(false);
        }
    }


    return (
        <AdminFoodContext.Provider value={{ getAllFoods, getOrders, foods, setFoods, deleteFood, fetchingFoods, orders, setOrders, allOrders, setAllOrders, delivered, setDelivered }}>
            {props.children}
        </AdminFoodContext.Provider>
    )
}