import { Link } from "react-router-dom";
import { Ambulance, Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  const operatingHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 5:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 3:00 PM" }
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Our Specialist", path: "/team" },
    { name: "Book Appointment", path: "/signin" },
    { name: "Appointment History", path: "/signin" }
  ];

  const services = [
    "General Consultation",
    "Surgery",
    "Cardiology",
    "Psychiatry",
    "Neurology"
  ];

  

  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Healify</h3>
            <p className="text-gray-600 mb-4">
              Your trusted healthcare partner. Schedule appointments with specialized 
              doctors and get the care you deserve.
            </p>
            <div className="space-y-2">
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-gray-600">
                  {service}
                </li>
              ))}
              <li className="flex items-center space-x-2 text-red-600 font-semibold mt-4">
                <Ambulance className="h-4 w-4" />
                <span>Emergency: 112</span>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Operating Hours</h3>
            <ul className="space-y-2">
              {operatingHours.map(({ day, hours }) => (
                <li key={day} className="text-gray-600">
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 mt-1" />
                    <div>
                      <div className="font-medium">{day}</div>
                      <div>{hours}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-600">
            © {new Date().getFullYear()} Healify. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
