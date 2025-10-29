import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useToast } from "@/components/ui/use-toast";
import { Appointment } from "@/types/appointment";

const EditAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [condition, setCondition] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [date, setDate] = useState<Date>();
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  useEffect(() => {
    // Load appointment data
    const storedAppointments = JSON.parse(localStorage.getItem("appointments") || "[]");
    const appointmentToEdit = storedAppointments.find((apt: any) => apt.id === id);
    
    if (appointmentToEdit) {
      setAppointment(appointmentToEdit);
      setCondition(appointmentToEdit.condition);
      setSymptoms(appointmentToEdit.symptoms.join(", "));
      setDate(new Date(appointmentToEdit.date));
    } else {
      toast({
        title: "Error",
        description: "Appointment not found",
        variant: "destructive",
      });
      navigate("/appointment-history");
    }
  }, [id, navigate, toast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Get existing appointments
      const storedAppointments = JSON.parse(localStorage.getItem("appointments") || "[]");
      
      // Update the appointment
      const updatedAppointments = storedAppointments.map((apt: any) => {
        if (apt.id === id) {
          return {
            ...apt,
            condition,
            symptoms: symptoms.split(",").map(s => s.trim()),
            date,
            prescriptionFile: file ? file.name : apt.prescriptionFile,
          };
        }
        return apt;
      });

      // Save updated appointments
      localStorage.setItem("appointments", JSON.stringify(updatedAppointments));

      toast({
        title: "Appointment Updated",
        description: "Your appointment has been successfully updated.",
      });

      // Redirect to appointment history
      navigate("/appointment-history");
    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem updating your appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  if (!appointment) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 mt-16">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Edit Appointment</h1>
            <p className="text-gray-600 mt-2">
              Update your appointment details
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="condition">Describe your condition</Label>
              <Textarea
                id="condition"
                placeholder="Please describe your sickness in detail..."
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="min-h-[120px]"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="symptoms">Symptoms (comma separated)</Label>
              <Input
                id="symptoms"
                placeholder="Please describe your symptoms"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-2">
              <Label>Appointment Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                    disabled={isSubmitting}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="prescription">Medical Prescription (optional)</Label>
              <div className="mt-2">
                <Input
                  id="prescription"
                  type="file"
                  onChange={handleFileChange}
                  className="cursor-pointer"
                  accept=".pdf,.jpg,.jpeg,.png"
                  disabled={isSubmitting}
                />
                <p className="text-sm text-muted-foreground mt-1">
                  {appointment.prescriptionFile 
                    ? `Current file: ${appointment.prescriptionFile}`
                    : "Upload a prescription or medical report if you have one"}
                </p>
              </div>
            </div>

            <Button
              type="submit" 
              className="w-full bg-blue-500 hover:bg-blue-600"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update Appointment"}
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EditAppointment; 