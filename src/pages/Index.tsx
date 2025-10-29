
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar, FileText, User, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  const handleLogout = () => {
    localStorage.removeItem("id_token");
    localStorage.removeItem("user_id");
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-16 mx-auto">
        {/* Hero Section */}
        <section className="py-0 bg-gradient-to-b from-blue-50 to-white">
  <div
    className="py-10 md:py-20 h-[490px] w-full bg-contain bg-center bg-no-repeat rounded-b-[40px] md:rounded-b-[60px] shadow-sm md:shadow-md "
    style={{ backgroundImage: "url('/picture/zwa.jpg')", backgroundSize: "1400px auto"}}
  >
    <div className="container mx-auto px-4">
      <div className="text-center md:text-left">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-healify-primary mb-4 md:mb-7 leading-tight ml-6">
          Your Health, Our Priority
        </h1>

        <p className="text-lg sm:text-2xl md:text-3xl text-gray-600 mb-6 md:mb-8 max-w-3xl mx-auto md:mx-6">
          Schedule appointments with specialized doctors in minutes.
          Get the care you deserve with Healify.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start mt-10 md:mt-20 ml-12">
          {!isLoggedIn && (
            <>
              <Button
                asChild
                size="lg"
                className="bg-healify-primary hover:bg-healify-primary/90 text-white px-6 py-3 rounded-full flex items-center"
              >
                <Link to="/signup">Sign Up Now</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-3 sm:py-5 text-base sm:text-xl"
              >
                <Link to="/signin">Sign In</Link>
              </Button>
            </>
            

          )}
        </div>
      </div>
    </div>
  </div>
</section>


        {/* How It Works Section */}
        <section className="py-7 mx-auto">
        <div className="container mx-auto py-2">
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="relative flex flex-col items-center text-center shadow-md p-6 rounded overflow-hidden">
            <div className="absolute top-0 left-0 w-20 h-16 bg-green-300 rounded-br-full z-0"></div>
            <div className="bg-healify-secondary/10 p-4 rounded-full mb-6 z-10">
              <User className="h-8 w-8 text-healify-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 z-10">Create Account</h3>
            <p className="text-gray-600 z-10">
              Register as a patient with your personal information to get started.
            </p>
          </div>

          <div className="relative flex flex-col items-center text-center shadow-md p-6 rounded overflow-hidden">
            <div className="absolute top-0 left-0 w-20 h-16 bg-blue-300 rounded-br-full z-0"></div>
            <div className="bg-healify-primary/10 p-4 rounded-full mb-6 z-10">
              <FileText className="h-8 w-8 text-healify-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 z-10">Describe Condition</h3>
            <p className="text-gray-600 z-10">
              Fill in your symptoms and upload any prescriptions for AI analysis.
            </p>
          </div>

          <div className="relative flex flex-col items-center text-center shadow-md p-6 rounded overflow-hidden">
            <div className="absolute top-0 left-0 w-20 h-16  bg-green-300 rounded-br-full z-0"></div>
            <div className="bg-healify-secondary/10 p-4 rounded-full mb-6 z-10">
              <Calendar className="h-8 w-8 text-healify-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 z-10">Get Matched</h3>
            <p className="text-gray-600 z-10">
              Our system matches you with the right specialist based on your condition.
            </p>
          </div>
        </div>
      </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
