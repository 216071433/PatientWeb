import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useToast } from "@/components/ui/use-toast";
import { useAiAnalysis } from "@/context/AIAnalysisProvider";

const AiDiagnosis = () => {
  const navigate = useNavigate();
  const {
    setAnalysis, 
    setSuggestedDoctor, 
    setDiagnosisId, 
    set_Condition, 
    set_Symptoms
  } = useAiAnalysis();
  const { toast } = useToast();
  const [condition, setCondition] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const id_token = localStorage.getItem("id_token");

  if (!id_token) {
    navigate("/signin");
    return;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {

      const user_id = localStorage.getItem("user_id");

      // Create FormData object for multipart/form-data
      const formData = new FormData();
      formData.append("condition", condition);
      formData.append("symptoms", JSON.stringify(symptoms.split(",").map(s => s.trim()).filter(Boolean)));
      formData.append("user_id", user_id || "");
      
      if (file) {
        formData.append("file", file);
      }

      console.log("Sending data:", {
        condition,
        symptoms: symptoms.split(",").map(s => s.trim()).filter(Boolean),
        user_id
      });

      // First, get AI analysis
      const analysisResponse = await axios.post(
        "https://careapi-fgix.onrender.com/api/v1/aianalysis/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${id_token}`,
          },
        }
      );

      console.log("Analysis response:", analysisResponse.data);

      // Save the analysis response to localStorage
      const analysisData = {
        analysis: analysisResponse.data.analysis || "No analysis available",
        diagnosis_id: analysisResponse.data.diagnosis_id,
        message: analysisResponse.data.message || "No message available",
        symptoms: analysisResponse.data.symptoms || [],
        condition: analysisResponse.data.condition || "",
        suggested_doctor: {
          name: analysisResponse.data.suggested_doctor?.name || "No doctor suggested",
          specialization: analysisResponse.data.suggested_doctor?.specialization || "No specialization specified"
        }
      };

      console.log({analysisData})

      if(analysisData) {
        setAnalysis(analysisData.analysis);
        setSuggestedDoctor({id:'', name: analysisData.suggested_doctor.name, specialization: analysisData.suggested_doctor.specialization});
        setDiagnosisId(analysisData.diagnosis_id);
        set_Condition(analysisData.condition);
        set_Symptoms(analysisData.symptoms.join(", "));
      }

      toast({
        title: "Ai Analysis Complete",
        description: "Your condition has been analyzed. Please proceed to schedule an appointment.",
      });

      navigate("/book-appointment");
    } catch (error) {
      console.error("Error booking appointment:", error);
      
      let errorMessage = "There was a problem booking your appointment. Please try again.";
      
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data?.message || error.message;
        console.error("API Error Details:", error.response?.data);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 mt-16">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Ai Diagnosis</h1>
            <p className="text-gray-600 mt-2">
              Tell us about your condition and we'll match you with the right doctor using AI.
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
                placeholder="e.g. fever, headache, cough"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                required
                disabled={isSubmitting}
              />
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
                  Upload a prescription or medical report if you have one
                </p>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-blue-500 hover:bg-blue-600"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Analyzing..." : "Analyze Condition"}
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AiDiagnosis;