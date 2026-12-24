import axios from "axios";
import { useEffect, useState } from "react";
import InfoCard from "../Components/InfoCard";

function Contact() {
  const [hospital_name, setHospitalName] = useState("");
  const [address, setAddress] = useState("");
  const [phone_number, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [working_hours, setWorkingHours] = useState("");

  const [loading, setLoading] = useState(false);

  const infos = [
    { title: "VISIT US", desc: `${hospital_name}, ${address}` },
    { title: "CALL US", desc: phone_number },
    { title: "EMAIL US", desc: email },
    { title: "WORKING HOURS", desc: working_hours },
  ];

  useEffect(() => {
    async function getInfo() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/hospital_information", {
          withCredentials: true,
        });

        const info = response.data.hospital_information;

        setHospitalName(info.hospital_name);
        setAddress(info.address);
        setPhoneNumber(info.phone_number);
        setEmail(info.email);
        setWorkingHours(info.working_hours);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getInfo();
  }, []);

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-20 py-8 sm:py-12">
      <div className="flex w-full flex-col gap-4 sm:gap-6">
        <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
          WE'RE HERE TO HELP
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-tight font-manrope font-extrabold">
          Let's
          <span className="font-normal font-playfair text-[#126B82] ml-2">
            talk.
          </span>
        </h1>
        <p className="mt-2 text-gray-500">
          Reach out to our team for general enquiries and appointment support.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {loading ? (
            <p className="text-gray-500 sm:col-span-2">
              Loading hospital information...
            </p>
          ) : (
            <>
              {infos.map((info, index) => (
                <InfoCard key={index} title={info.title} desc={info.desc} />
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;
