import { createContext, useContext, useState } from "react";

export const AiAnalysisContext = createContext<{
    analysis: string;
    condition: string;
    symptoms: string;
    diagnosis_id: string;
    suggestedDoctor: {
        id: string;
        name: string;
        specialization: string;
    };
    imageUrl: string;
    setAnalysis: React.Dispatch<React.SetStateAction<string>>;
    set_Condition: React.Dispatch<React.SetStateAction<string>>;
    set_Symptoms: React.Dispatch<React.SetStateAction<string>>;
    setDiagnosisId: React.Dispatch<React.SetStateAction<string>>;
    setSuggestedDoctor: React.Dispatch<
        React.SetStateAction<{
            id: string;
            name: string;
            specialization: string;
        }>
    >;
    setImageUrl: React.Dispatch<React.SetStateAction<string>>;
}>({
    analysis: "",
    condition: "",
    symptoms: "",
    diagnosis_id: "",
    suggestedDoctor: {
        id: "",
        name: "",
        specialization: "",
    },
    imageUrl: "",
    setAnalysis: () => null,
    set_Condition: () => null,
    set_Symptoms: () => null,
    setDiagnosisId: () => null,
    setSuggestedDoctor: () => null,
    setImageUrl: () => null,
});

export const AiAnalysisProvider = ({ children }: { children: React.ReactNode }) => {
    const [analysis, setAnalysis] = useState<string>("");
    const [condition, set_Condition] = useState<string>("");
    const [symptoms, set_Symptoms] = useState<string>("");
    const [diagnosis_id, setDiagnosisId] = useState<string>("");
    const [suggestedDoctor, setSuggestedDoctor] = useState<{
        id: string;
        name: string;
        specialization: string;
    }>({
        id: "",
        name: "",
        specialization: "",
    });
    const [imageUrl, setImageUrl] = useState<string>("");

    return (
        <AiAnalysisContext.Provider
            value={{
                analysis,
                condition,
                symptoms,
                diagnosis_id,
                suggestedDoctor,
                imageUrl,
                setAnalysis,
                set_Condition,
                set_Symptoms,
                setDiagnosisId,
                setSuggestedDoctor,
                setImageUrl,
            }}
        >
            {children}
        </AiAnalysisContext.Provider>
    );
};

export const useAiAnalysis = () => {
    const context = useContext(AiAnalysisContext);
    if (process.env.NODE_ENV !== "production") {
        if (!context) {
            throw new Error("useAiAnalysis must be used within an AiAnalysisProvider");
        }
    }
    return context;
};
