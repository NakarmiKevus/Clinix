import axios from "axios";
import { useEffect, useState } from "react";
import {
  HeartPulse,
  Droplets,
  Baby,
  Bone,
  Brain,
  Eye,
  Stethoscope,
  Ear,
  Activity,
  Smile,
} from "lucide-react";

type Specialization = {
  id: number;
  name: string;
};

function DepartmentCard() {
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getSpecialization() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/specializations", {
          withCredentials: true,
        });
        console.log(response.data);
        setSpecializations(response.data.specializations);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    getSpecialization();
  }, []);

  const specializationIcons: Record<string, React.ElementType> = {
    cardiology: HeartPulse,
    dermatology: Droplets,
    pediatrics: Baby,
    orthopedics: Bone,
    neurology: Brain,
    ophthalmology: Eye,
    dentistry: Smile,
    ent: Ear,
    "general medicine": Stethoscope,
    psychiatry: Activity,
  };

  return (
    <div>
      {loading ? (
        "loading..."
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {specializations.map((specialization) => {
            const Icon =
              specializationIcons[specialization.name.toLowerCase()] ||
              Stethoscope;

            return (
              <div
                key={specialization.id}
                className="bg-white rounded-xl p-5 cursor-pointer transition-all duration-300 hover:scale-[1.05]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F3F2] ">
                  <Icon className="h-6 w-6 text-[#126B82]" />
                </div>

                <p className="mt-1 font-manrope text-base font-semibold text-gray-900">
                  {specialization.name}
                </p>

                <p className="text-sm font-semibold text-teal-700 transition-colors hover:text-[#126B82]">
                  Explore specialists
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
export default DepartmentCard;
