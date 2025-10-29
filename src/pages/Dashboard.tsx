import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, ClockIcon } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import AppointmentView from "@/components/AppointmentView";

interface UserData {
  email: string;
  first_name: string;
  last_name: string;
}

interface Appointment {
  id: string;
  date: string;
  time: string;
  analysis: string;
  doctor: {
    name: string;
    specialization: string;
    doctor_id: string;
  };
  status: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isActiveAppointment, setIsActiveAppointment] = useState(false);
  const [activeAppointmentIndex, setActiveAppointmentIndex] = useState<number | null>(null);
  const idToken = localStorage.getItem("id_token");
  const userId = localStorage.getItem('user_id')


  

  useEffect(() => {
    if (!idToken) {
      navigate("/signin");
      return;
    }
    

    fetchUserData();
    fetchUserAppointments();
  }, [navigate, idToken]);

  const fetchUserData = async () => {
      const id_token = localStorage.getItem("id_token");
      
      if (!id_token) {
        navigate("/signin");
        return;
      }

      const userId = localStorage.getItem('user_id')

      console.log({userId}, {id_token})

      try {
        const response = await axios.get(
          `https://careapi-fgix.onrender.com/api/v1/auth/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${id_token}`,
            },
          }
        );
       
        setUserData(response.data);
      } catch (err) {
        console.error("Error fetching user data:", err);
        if (axios.isAxiosError(err) && err.response?.status === 401) {
          localStorage.removeItem("id_token");
          navigate("/signin");
        }
      } finally {
        setIsLoading(false);
      }
    };

  const fetchUserAppointments = async () => {
    try {
      if (!idToken) {
        navigate("/signin");
        return;
      }

      const response = await axios.get(
        `https://careapi-fgix.onrender.com/api/v1/appointment/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        }
      );

      if (response.status !== 200) {
        setAppointments([]);
        return;
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const formattedAppointments: Appointment[] = response.data.appointments.map((appointment: any) => ({
        id: String(appointment.id),
        date: appointment.appointment_date || appointment.date || "",
        time: appointment.appointment_time || appointment.time || "",
        analysis: appointment.analysis || "",
        doctor: {
          name: appointment.doctor_name || "",
          specialization: appointment.doctor_specialization || "",
          doctor_id: appointment.doctor_id || "",
        },
        status: appointment.status || "",
      }));

      setAppointments(formattedAppointments);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        localStorage.removeItem("id_token");
        localStorage.removeItem("user_id");
        navigate("/signin");
      }
      console.error("Error fetching user appointments:", error);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 mt-16">
        <div className="mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome  {userData ? userData.first_name : ""}</h1>
            <p className="text-gray-600 mt-2">Manage your healthcare appointments with ease</p>
            <div className="flex mt-4 bg-white rounded-xl shadow-md p-6">
                <div className="flex flex-col md:flex-row items-center justify-between w-full">
                  <div className="flex flex-col gap-0">
                    <h2 className="text-xl font-semibold mb-2">Book Appointments</h2>
                    <h2 className="text-gray-600 mb-6 text-sm font-light">
                      Book an appointment with a doctor automatically selected based on your needs.
                    </h2>
                  </div>
                  <div className="flex items-center">
                    <Button asChild size="lg" className="w-fit md:w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                      <Link to="/ai-diagnosis">
                        AI Diagnosis
                      </Link>
                    </Button>
                  </div>
                </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:max-h-[800px]">
          <div className="bg-white rounded-xl shadow-md p-1 hover:shadow-lg transition-shadow md:max-h-[700px] overflow-y-auto">
            <div className="flex flex-col items-center text-center">
              {appointments.length > 0 ? (
          <>
            {appointments.map((appointment, index) => (
              <div className="w-full mb-2 border-[1px] border-gray-300 p-1 rounded-md scroll-auto" key={index}>
                <div className="flex flex-row w-full items-start justify-between gap-y-1 bg-blue-200/20 p-4 rounded-md">
            <div className="flex mb-2 flex-col w-full items-start justify-between">
                <h1 className="font-extralight text-2xl md:text-3xl">{appointment.doctor.name}</h1>
                <p className="text-gray-500 text-sm">{appointment.doctor.specialization}</p>
            </div>
            <div className={`flex px-3 py-1 items-center justify-center rounded-full ${appointment.status === "completed" ? "bg-green-600" : appointment.status === "cancelled" ? "bg-red-600" : "bg-yellow-600"}`}>
              <p className={`text-sm font-thin text-white`}>
                {appointment.status}
              </p>
            </div>
                </div>

                <div className="flex flex-row w-full items-start justify-between gap-y-1 bg-white p-4 rounded-md">
            <p className="text-gray-500 text-sm">
              <span className="font-semibold">Date:</span> {appointment.date}
            </p>
            <p className="text-gray-500 text-sm">
              <span className="font-semibold">Time:</span> {appointment.time}
            </p>
                </div>

                <div className="flex flex-col md:flex-row gap-x-2 w-full items-start justify-between gap-y-1 bg-white p-4 rounded-md">
            <Button 
              size="lg" 
              className="w-full md:w-full"
              onClick={() => {
                setIsActiveAppointment(true);
                setActiveAppointmentIndex(index);
                console.log({index})
              }}
            >
                View Appointment
            </Button>
                </div>
                
              </div>
            ))}
          </>
              ): (
          <div className="w-full flex flex-col items-center justify-center">
            <h2 className="text-xl font-semibold mb-2">No Appointments</h2>
            <p className="text-gray-600 mb-6">
              You have no upcoming appointments. Book one now!
            </p>
          </div>
              )}
            </div>
          </div>

          <div className="flex flex-col items-start justify-center bg-white rounded-xl shadow-md p-[0px] hover:shadow-lg transition-shadow">
            <div className="flex flex-col w-full p-0">
              {isActiveAppointment && activeAppointmentIndex !== null && appointments[activeAppointmentIndex] ? (
          <>
            <AppointmentView
              date={appointments[activeAppointmentIndex].date}
              time={appointments[activeAppointmentIndex].time}
              doctorName={appointments[activeAppointmentIndex].doctor.name}
              doctorSpecialization={appointments[activeAppointmentIndex].doctor.specialization}
              analysis={appointments[activeAppointmentIndex].analysis}
              appointmentStatus={appointments[activeAppointmentIndex].status}
              onClose={() => {
                setIsActiveAppointment(false);
                setActiveAppointmentIndex(null);
              }}
            />
          </>
              ) : (
          <>
            <div className="flex flex-col items-center justify-center w-full">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold mb-2">View Appointment Here</h2>
              <p className="text-gray-600 mb-6 font-light">
                Click View Appointment to see your full appointment details.
              </p>
            </div>
          </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;