import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("id_token");
    const userId = localStorage.getItem("user_id");

    console.log({ token }, { userId });

    if (token && userId) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleSignIn = () => {
    navigate("/signin");
  }



  const handleSignOut = () => {
    // Clear all auth-related data from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("id_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("ai_analysis");
    localStorage.removeItem("appointments");
    
    // Redirect to sign in page
    navigate("/signin");
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-blue-600">CareAI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            {/* <Link to="/book-appointment" className="text-gray-600 hover:text-gray-900">
              Book Appointment
            </Link>
            <Link to="/appointment-history" className="text-gray-600 hover:text-gray-900">
              Appointment History
            </Link> */}

            {isLoggedIn ? (
              <Button 
                variant="ghost" 
                className="text-gray-600 hover:text-gray-900 flex items-center gap-2"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>

            ): (
              <Button 
                variant="ghost" 
                className="text-gray-600 hover:text-gray-900 flex items-center gap-2"
                onClick={handleSignIn}
              >
                Sign In
              </Button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              to="/dashboard"
              className="block text-gray-600 hover:text-gray-900"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-gray-600 hover:text-gray-900 flex items-center gap-2"
              onClick={() => {
                handleSignOut();
                setIsMenuOpen(false);
              }}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
