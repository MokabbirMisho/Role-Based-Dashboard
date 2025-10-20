import { useAuth } from "../../auth/AuthContext";

const Header = ({ title }) => {
  const { logout } = useAuth();
  return (
    <header className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg border-b border-gray-700 ">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Left: Title */}
        <h1 className="text-2xl font-semibold text-gray-100">{title}</h1>

        {/* Right: Logout Button */}
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-bold transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
