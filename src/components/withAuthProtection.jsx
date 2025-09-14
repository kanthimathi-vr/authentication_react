import { useAuth } from '../context/AuthContext';

const withAuthProtection = (WrappedComponent) => {
  return (props) => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
      return (
        <div className="text-center text-red-600 mt-10 text-xl font-semibold">
          Access Denied. Please log in to view this page.
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthProtection;
