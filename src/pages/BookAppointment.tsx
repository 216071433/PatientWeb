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
import { useAiAnalysis } from "@/context/AIAnalysisProvider";

interface AIAnalysis {
  analysis: string;
  diagnosis_id: string;
  suggested_doctor: {
    name: string;
    specialization: string;
  };
}

const BookAppointment = () => {
  const {suggestedDoctor, analysis, diagnosis_id} = useAiAnalysis();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [analysisData, setAnalysis] = useState<AIAnalysis | null>(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const token = localStorage.getItem("id_token");

  if (!token) {
    navigate("/signin");
    return;
  }


  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (analysis) {
      setAnalysis({
        analysis: analysis || "No analysis available",
        diagnosis_id: diagnosis_id,
        suggested_doctor: {
          name: suggestedDoctor['name'] || "No doctor suggested",
          specialization: suggestedDoctor['specialization'] || "No specialization specified"
        }
      });
    }
  }, [analysis, diagnosis_id, suggestedDoctor]);

  const handleScheduleAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {

      const user_id = localStorage.getItem("user_id");

      const formData = new FormData();
      formData.append("diagnosis_id", diagnosis_id);
      formData.append("appointment_date", date);
      formData.append("appointment_time", time);

      console.log("Formdata: ", diagnosis_id)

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

      // Reset form
      setDate("");
      setTime("");

      navigate("/dashboard");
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

          {analysisData && (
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
                    {analysis}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Suggested Doctor</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="h-5 w-5 text-blue-600" />
                      <span className="font-medium text-gray-900">{suggestedDoctor['name']}</span>
                    </div>
                    <p className="text-gray-600 ml-7">
                      {suggestedDoctor['specialization']}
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

export default BookAppointment; 