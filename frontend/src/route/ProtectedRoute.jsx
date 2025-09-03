import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import MainLoader from '../helpers/MainLoader';
import { UserContext } from '../contexts/UserContext';

const ProtectedRoute = ({ children }) => {
  const { authUser, isCheckingAuth } = useContext(UserContext);

  if (isCheckingAuth) {
    return (
      <div className='h-screen w-screen'>
        <MainLoader />
      </div>
    );
  }

  if (!authUser) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
