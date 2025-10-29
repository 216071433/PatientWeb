import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Appointment } from "@/types/appointment";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Calendar, Clock, Pencil, User, Stethoscope } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface AIAnalysis {
  analysis: string;
  message: string;
  diagnosis_id: string;
  suggested_doctor: {
    name: string;
    specialization: string;
  };
}

const History = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [diagnosis_id, setDiagnosisId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Load appointments from localStorage
    const storedAppointments = localStorage.getItem("appointments");
    if (storedAppointments) {
      const parsedAppointments = JSON.parse(storedAppointments).map((apt: Appointment) => ({
        ...apt,
        date: new Date(apt.date),
        createdAt: new Date(apt.createdAt),
      }));
      setAppointments(parsedAppointments);
    }

    // Load AI analysis from localStorage
    const storedAnalysis = localStorage.getItem("ai_analysis");
    if (storedAnalysis) {
      const parsedAnalysis = JSON.parse(storedAnalysis);
      setAnalysis({
        analysis: parsedAnalysis.analysis || "No analysis available",
        diagnosis_id: parsedAnalysis.diagnosis_id,
        message: parsedAnalysis.message || "No message available",
        suggested_doctor: {
          name: parsedAnalysis.suggested_doctor?.name || "No doctor suggested",
          specialization: parsedAnalysis.suggested_doctor?.specialization || "No specialization specified"
        }
      });
    }
  }, []);

  const handleScheduleAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("id_token");
      if (!token) {
        navigate("/signin");
        return;
      }

      const user_id = localStorage.getItem("user_id");
      const analysisData = localStorage.getItem("ai_analysis");
      
      if (!analysisData) {
        toast({
          title: "Error",
          description: "No analysis data found. Please complete the analysis first.",
          variant: "destructive",
        });
        return;
      }

      const parsedAnalysis = JSON.parse(analysisData);

      const formData = new FormData();
      formData.append("diagnosis_id", diagnosis_id);
      formData.append("appointment_date", date);
      formData.append("appointment_time", time);

      const response = await axios.post(
        "https://careapi-fgix.onrender.com/api/v1/appointment/schedule",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast({
        title: "Success",
        description: "Appointment scheduled successfully!",
      });

      // Update appointments in localStorage and state
      const newAppointment = response.data;
      const updatedAppointments = [...appointments, newAppointment];
      localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
      setAppointments(updatedAppointments);

      // Reset form
      setDate("");
      setTime("");
    } catch (error) {
      console.error("Error scheduling appointment:", error);
      let errorMessage = "Failed to schedule appointment. Please try again.";
      
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || error.message;
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: Appointment["status"]) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 mt-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Response from AI</h1>
            <p className="text-gray-600 mt-2">
              View and manage your appointments
            </p>
          </div>

          {analysis && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-blue-600" />
                  AI Analysis Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Analysis</h3>
                  <p className="text-gray-900 bg-gray-50 p-4 rounded-lg">
                    {analysis.analysis}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Message</h3>
                  <p className="text-gray-900 bg-gray-50 p-4 rounded-lg">
                    {analysis.message}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Suggested Doctor</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-gray-900">{analysis.suggested_doctor.name}</span>
                    </div>
                    <p className="text-gray-600 ml-7">
                      {analysis.suggested_doctor.specialization}
                    </p>
                  </div>
                </div>

                {/* Schedule Appointment Form */}
                <form onSubmit={handleScheduleAppointment} className="mt-6 space-y-4">
                  <div>
                    <Label htmlFor="date">Appointment Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="time">Appointment Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Scheduling..." : "Schedule Appointment"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default History; 