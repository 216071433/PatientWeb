import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { User } from "lucide-react";

const Team = () => {
  const specialists = [
    {
      specialty: "Cardiology",
      services: "Heart Disease, Cardiac Surgery, Cardiovascular Care"
    },
    {
      specialty: "Pediatrics",
      services: "Child Healthcare, Vaccinations, Development Monitoring"
    },
    {
      specialty: "Neurology",
      services: "Brain Disorders, Spine Treatment, Nervous System Care"
    },
    {
      specialty: "Surgery",
      services: "General Surgery, Minimally Invasive Procedures, Emergency Surgery"
    },
    {
      specialty: "Dermatology",
      services: "Skin Care, Acne Treatment, Skin Cancer Screening"
    },
    {
      specialty: "Orthopedics",
      services: "Joint Replacement, Sports Medicine, Fracture Care"
    },
    {
      specialty: "Ophthalmology",
      services: "Eye Care, Cataract Surgery, Vision Correction"
    },
    {
      specialty: "Gynecology",
      services: "Women's Health, Reproductive Care, Prenatal Services"
    },
    {
      specialty: "Psychiatry",
      services: "Mental Health, Anxiety Treatment, Depression Care"
    },
    {
      specialty: "Endocrinology",
      services: "Diabetes Care, Hormone Therapy, Thyroid Treatment"
    },
    {
      specialty: "Gastroenterology",
      services: "Digestive Health, Endoscopy, Liver Care"
    },
    {
      specialty: "Pulmonology",
      services: "Lung Health, Asthma Treatment, Respiratory Care"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-16">
        <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Our Medical Specialists
            </h1>
            <p className="text-xl text-gray-600 text-center mb-12">
              Expert healthcare professionals at your service
            </p>
            
            <div className="rounded-lg border bg-white shadow">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]"></TableHead>
                    <TableHead>Specialty</TableHead>
                    <TableHead className="hidden md:table-cell">Services Provided</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {specialists.map((specialist) => (
                    <TableRow key={specialist.specialty}>
                      <TableCell>
                        <User className="h-8 w-8 text-blue-600" />
                      </TableCell>
                      <TableCell>{specialist.specialty}</TableCell>
                      <TableCell className="hidden md:table-cell">{specialist.services}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Team;
