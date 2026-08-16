import { createContext, useContext, useState } from "react";
import { toast } from 'react-toastify';
import { localstorageName, port } from "../utils/backendapi";
import { UserContext } from "./UserContext";
import { useNavigate } from 'react-router-dom'

export const CartContext = createContext();

const initialItems = [
    {
        id: 1,
        name: 'Egg Biriyani',
        isVeg: true,
        price: 75,
        imageUrl: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/02/instant-pot-egg-biryani-500x500.jpg',
        quantity: 1,
    },
    {
        id: 2,
        name: 'Chicken Pizza',
        isVeg: false,
        price: 80,
        imageUrl: 'https://chefadora.b-cdn.net/medium_1000529681_7684043161.jpg',
        quantity: 1,
    },
    {
        id: 3,
        name: 'Chicken Pizza',
        isVeg: false,
        price: 80,
        imageUrl: 'https://chefadora.b-cdn.net/medium_1000529681_7684043161.jpg',
        quantity: 1,
    },
    {
        id: 4,
        name: 'Chicken Pizza',
        isVeg: true,
        price: 80,
        imageUrl: 'https://chefadora.b-cdn.net/medium_1000529681_7684043161.jpg',
        quantity: 1,
    },
    {
        id: 5,
        name: 'Chicken Pizza',
        isVeg: false,
        price: 80,
        imageUrl: 'https://chefadora.b-cdn.net/medium_1000529681_7684043161.jpg',
        quantity: 1,
    },
];

export const CartContextProvider = (props) => {

    const [deliveryAddress, setDeliveryAddress] = useState({
        city: "",
        state: "",
        pinCode: "",
        houseNo: "",
        description: ""
    });
    const [items, setItems] = useState([]);
    const [isFetchingCart, setIsFetchingCart] = useState(false);

    const navigate = useNavigate();

    const { authUser } = useContext(UserContext)

    const updateQuantity = (id, delta) => {
        setItems(prev =>
            prev.map(item =>
                item.foodItem._id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta), price: item.foodItem.price * (item.quantity + 1) }
                    : item
            )
        );
    };

    const addItem = async (foodItem) => {
        if (!authUser) {
            navigate('/login');
            return;
        }
        for (let i = 0; i < items.length; i++) {
            if (items[i].foodItem._id === foodItem._id) {
                toast.error("Item is already added.");
                return;
            }
        }
        const backendPort = `${port}/api/auth/addcart`;
        try {
            const token = localStorage.getItem(localstorageName);
            let result = await fetch(backendPort, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
                body: JSON.stringify({
                    foodItem: foodItem._id, quantity: 1, price: foodItem.price
                })
            })
            result = await result.json();
            if (!result.success) {
                toast.error(result.message);
                return;
            }
            toast.success("Item is added to cart.");
            setItems([...items, {
                foodItem: {
                    _id: foodItem._id,
                    category: foodItem.category,
                    description: foodItem.description,
                    imageUrl: foodItem.imageUrl,
                    isVeg: foodItem.isVeg ? true : false,
                    name: foodItem.name,
                    price: foodItem.price,
                    rating: { average: 0, count: 0 }
                },
                quantity: 1,
                price: foodItem.price
            }]);
        } catch (err) {
            console.log(err);
        }
    };

    const updateItem = async () => {
        if (items.length === 0) {
            return;
        }
        const backendPort = `${port}/api/auth/updatecart`;
        let foodItems = [];
        for (let i = 0; i < items.length; i++) {
            foodItems.push({
                foodItem: items[i].foodItem._id,
                quantity: items[i].quantity,
                price: items[i].price
            })
        }
        try {
            const token = localStorage.getItem(localstorageName);
            let result = await fetch(backendPort, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
                body: JSON.stringify(foodItems)
            })
            result = await result.json();
            if (!result.success) {
                toast.error(result.message);
                return;
            }
            toast.success(result.message)
        } catch (err) {
            console.log(err);
        }
    }

    const getCartItem = async () => {
        if (!localStorage.getItem(localstorageName)) {
            return;
        }
        const backendPort = `${port}/api/auth/getcart`;
        try {
            setIsFetchingCart(true);
            const token = localStorage.getItem(localstorageName);
            let result = await fetch(backendPort, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
            })
            result = await result.json();
            if (!result.success) {
                setItems([]);
                return;
            }
            setItems(result.data.items);
        } catch (err) {
            console.log(err);
        } finally {
            setIsFetchingCart(false);
        }
    }

    const removeItem = async (id) => {
        const backendPort = `${port}/api/auth/deletecart/${id}`;
        try {
            const token = localStorage.getItem(localstorageName);
            let result = await fetch(backendPort, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
            })
            result = await result.json();
            if (!result.success) {
                toast.error(result.message);
                return;
            }
            toast.success(result.message);
            setItems(items.filter(item => item.foodItem._id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    const subtotal = items.reduce((acc, item) => acc + item.foodItem?.price * item.quantity, 0);
    const shipping = items.length > 0 ? 20 : 0;
    const total = subtotal + shipping;

    return (
        <CartContext.Provider value={{ items, setItems, subtotal, shipping, total, getCartItem, addItem, updateItem, removeItem, updateQuantity, isFetchingCart, deliveryAddress, setDeliveryAddress }}>
            {props.children}
        </CartContext.Provider>
    )
}
