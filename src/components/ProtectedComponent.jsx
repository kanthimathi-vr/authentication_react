const ProtectedComponent = () => {
  return (
    <div className="p-10 bg-green-100 text-green-800 rounded shadow text-center">
      <h1 className="text-2xl font-bold">Welcome to the Protected Page!</h1>
      <p>You are authenticated and can see this content.</p>
    </div>
  );
};

export default ProtectedComponent;
