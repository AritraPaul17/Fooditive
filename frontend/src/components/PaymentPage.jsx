import { useContext, useRef, useState } from 'react';
import { localstorageName, port } from '../utils/backendapi';
import { CartContext } from '../contexts/CartContext';
import { UserContext } from '../contexts/UserContext';
import { toast } from 'react-toastify';
import ThankYouPage from './ThankYouPage';

const PaymentPage = ({ setShowPayment }) => {
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [expiryError, setExpiryError] = useState('');
    const [cvv, setCvv] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [otp, setOtp] = useState(Array(6).fill(''));
    const inputsRef = useRef([]);
    const [showPage, setShowPage] = useState("payment")
    const [error, setError] = useState(null);

    const { items, setItems, total, deliveryAddress, setDeliveryAddress } = useContext(CartContext);
    const { getUserOrders } = useContext(UserContext);

    const handleExpiryChange = (e) => {
        let input = e.target.value.replace(/[^\d]/g, '');

        if (input.length > 4) input = input.slice(0, 4);

        // Validate month
        if (input.length >= 2) {
            const month = parseInt(input.slice(0, 2));
            if (month < 1 || month > 12) {
                setExpiryError('Invalid month');
                return;
            } else {
                setExpiryError('');
            }
        }

        if (input.length >= 3) {
            input = `${input.slice(0, 2)}/${input.slice(2)}`;
        }

        setExpiry(input);

        // Validate full MM/YY format if input is complete
        if (input.length === 5) {
            const [mm, yy] = input.split('/');
            const enteredMonth = parseInt(mm, 10);
            const enteredYear = parseInt(`20${yy}`, 10); // Converts '25' → 2025

            const today = new Date();
            const currentMonth = today.getMonth() + 1; // 0-indexed
            const currentYear = today.getFullYear();

            if (
                enteredYear < currentYear ||
                (enteredYear === currentYear && enteredMonth < currentMonth)
            ) {
                setExpiryError('Card expired');
            } else {
                setExpiryError('');
            }
        }
    };

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/, ''); // Allow only digits
        if (!value) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move focus to next input
        if (index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace') {
            if (otp[index]) {
                const newOtp = [...otp];
                newOtp[index] = '';
                setOtp(newOtp);
            } else if (index > 0) {
                inputsRef.current[index - 1]?.focus();
            }
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (pasted.length === 6) {
            const newOtp = pasted.split('');
            setOtp(newOtp);
            newOtp.forEach((digit, i) => {
                inputsRef.current[i].value = digit;
            });
            inputsRef.current[5]?.focus();
        }
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();

        if (cardNumber.length < 16) {
            toast.error("cardNumber is too short.")
            return;
        }
        if (cvv.length < 3) {
            toast.error("Wrong cvv number.")
            return;
        }
        setShowPage("otp")
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        const otpValue = otp.join('');

        if (otpValue.length < 6) {
            toast.error("Please enter the full 6-digit OTP.");
            return;
        }
        const foods = [];
        for (let i = 0; i < items.length; i++) {
            foods.push({
                foodItem: items[i].foodItem._id,
                quantity: items[i].quantity,
                price: items[i].price
            })
        }

        const backendPort = `${port}/api/auth/placeorder`;
        try {
            setIsProcessing(true);
            const token = localStorage.getItem(localstorageName);
            let result = await fetch(backendPort, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    token
                },
                body: JSON.stringify({
                    items: foods,
                    deliveryAddress,
                    totalPrice: total,
                })
            })
            result = await result.json();
            if (!result.success) {
                toast.error(result.message);
                return;
            }
            setShowPage("thank");
            toast.success(result.message);
            setItems([]);
            setDeliveryAddress({
                city: "",
                state: "",
                pinCode: "",
                houseNo: "",
                description: ""
            })
            getUserOrders();

        } catch (err) {
            console.log(err);
        } finally {
            setIsProcessing(false);
        }

    };

    return (
        <div className="w-screen h-screen text-gray-900 bg-gray-50 flex items-center justify-center px-4 overflow-y-auto z-40 absolute top-0 left-0">
            {showPage === "payment" ?
                <div className="bg-white shadow-lg rounded-md p-8 w-full max-w-md">
                    <h2 className="text-2xl font-semibold mb-6">Payment</h2>

                    <div className="mb-4">
                        <p className="text-sm font-medium mb-2">Pay With:</p>
                        <div className="flex items-center space-x-4">
                            <label className="flex items-center space-x-1">
                                <input type="radio" name="payment" defaultChecked />
                                <span>Card</span>
                            </label>
                            {/* cursor-not-allowed */}
                            {/* <label className="flex items-center space-x-1 "> 
              <input type="radio" name="payment" disabled />
              <span>Bank Transfer</span>
            </label> */}
                            {/* <label className="flex items-center space-x-1 text-gray-400 cursor-not-allowed">
              <input type="radio" name="payment" disabled />
              <span>Cryptocurrency</span>
            </label> */}
                        </div>

                        <div className="flex items-center space-x-3 mt-2">
                            <img src="https://img.icons8.com/color/48/000000/mastercard-logo.png" alt="MasterCard" className="w-8 h-6" />
                            <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" className="w-8 h-6" />
                        </div>
                    </div>

                    <form onSubmit={handlePaymentSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Card Number</label>
                            <input
                                type="text"
                                placeholder="5399 0000 0000"
                                maxLength={16}
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                                className="w-full border px-3 py-2 rounded outline-none focus:ring focus:ring-green-200"
                                required
                            />
                        </div>

                        <div className="flex space-x-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium mb-1">Expiration Date</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    maxLength={5}
                                    value={expiry}
                                    onChange={handleExpiryChange}
                                    className={`w-full border px-3 py-2 rounded outline-none focus:ring ${expiryError ? 'border-red-500 ring-red-200' : 'focus:ring-green-200'
                                        }`}
                                    required
                                />
                                {expiryError && (
                                    <p className="text-red-500 text-xs mt-1">{expiryError}</p>
                                )}
                            </div>

                            <div className="flex-1">
                                <label className="block text-sm font-medium mb-1">CVV</label>
                                <input
                                    type="password"
                                    placeholder="***"
                                    maxLength={3}
                                    minLength={3}
                                    value={cvv}
                                    onChange={(e) => setCvv(e.target.value)}
                                    className="w-full border px-3 py-2 rounded outline-none focus:ring focus:ring-green-200"
                                    required
                                />
                            </div>
                        </div>

                        <label className="flex items-center space-x-2 text-sm">
                            <input type="checkbox" />
                            <span>Save card details</span>
                        </label>

                        <button
                            type="submit" disabled={isProcessing}
                            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded mt-2 cursor-pointer"
                        >
                            Pay ₹{total} /-
                        </button>
                    </form>

                    <p className="text-xs text-gray-500 mt-4">
                        Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                    </p>
                </div>
                :
                showPage === "otp" ? <div className="bg-white shadow-lg rounded-md p-8 w-full max-w-md">
                    <h2 className="text-2xl font-semibold mb-6">Enter OTP</h2>
                    <form onSubmit={handleOtpSubmit} className="space-y-4">
                        <div className="flex space-x-2 justify-center" onPaste={handlePaste}>
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    ref={(el) => (inputsRef.current[index] = el)}
                                    onChange={(e) => handleChange(e, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    className="w-12 h-12 text-center border rounded text-lg focus:outline-none focus:ring-2 focus:ring-green-300"
                                />
                            ))}
                        </div>
                        <p className="text-sm text-gray-800 mt-4">
                            *An OTP has been sent to your registered phone number with the card.
                        </p>
                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="w-full font-semibold bg-green-500 hover:bg-green-600 text-white py-2 rounded mt-2 cursor-pointer"
                        >
                            {isProcessing ? 'Processing...' : 'Confirm'}
                        </button>
                    </form>
                </div>
                :
                showPage === "thank" ? <div className="bg-white shadow-lg rounded-md p-8 h-min w-sm "> <ThankYouPage/> </div>
                : null
            }

        </div>
    );
};

export default PaymentPage;