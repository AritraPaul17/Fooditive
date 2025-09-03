import React, { useContext } from 'react'
import { PageContext } from '../contexts/PageContext';
import { UserContext } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { localstorageName } from '../utils/backendapi';

const Logout = () => {
    const {getUser} = useContext(UserContext);
    const {setShowLogout} = useContext(PageContext);

    const navigate = useNavigate();

    const toastOptions = {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      }

    const handleLogout = async () => {
        try {
            localStorage.removeItem(localstorageName);
            toast.success("logged out successfully", toastOptions);
            getUser();
            navigate('/');
        } catch (err) {
            toast.error("Some internal error occured.", toastOptions);
        }finally{
            setShowLogout(false)
        }
    }

    return (
        <div className='min-h-screen min-w-screen z-40 bg-transparent backdrop-blur-md absolute top-0 left-0 flex justify-center items-center'>
            <div className='h-28 w-64 rounded-xl bg-gray-800 relative '>
                <p className='text-white text-lg p-2'>Do, You want to logout ?</p>
                <div className='flex justify-end gap-2 absolute right-2 bottom-2'>
                    <button className="btn btn-dash btn-success text-md font-semibold" onClick={()=>setShowLogout(false)}>Cancel</button>
                    <button className="btn btn-dash btn-error text-md font-semibold" onClick={handleLogout}>Confirm</button>
                </div>
            </div>
        </div>
    )
}

export default Logout
