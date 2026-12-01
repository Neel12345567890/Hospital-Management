const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Service = require("./model/service");

dotenv.config();

const DEFAULT_SERVICES = [
  {
    title: "24/7 Emergency & Trauma Care",
    description:
      "Round-the-clock rapid triage, stabilization, and life-saving trauma response backed by dedicated ICU beds and ambulance dispatch.",
    features: [
      "Immediate emergency triage under 5 minutes",
      "24/7 cardiac & trauma resuscitation bays",
      "Direct ambulance coordination",
      "On-call surgical & critical care specialists",
    ],
    image:
      "https://cdn.pixabay.com/photo/2016/11/08/05/29/operation-1807543_640.jpg",
    price: 1500,
  },
  {
    title: "Cardiology & Heart Care",
    description:
      "Comprehensive cardiovascular diagnostics, ECG/echocardiography, hypertension management, and preventive cardiac consultations.",
    features: [
      "Digital ECG & 2D Echocardiography",
      "Treadmill Stress Testing (TMT)",
      "Hypertension & lipid management",
      "24/7 cardiac critical monitoring",
    ],
    image:
      "https://cdn.pixabay.com/photo/2018/08/02/07/50/medical-procedures-3579029_640.jpg",
    price: 1200,
  },
  {
    title: "Pathology & Diagnostic Lab",
    description:
      "Automated clinical biochemistry, hematology, microbiology, and rapid same-day digital lab reporting.",
    features: [
      "Complete blood count & metabolic panels",
      "Microbiology cultures & infection screening",
      "Hormone, thyroid & diabetes profiles",
      "Online downloadable diagnostic reports",
    ],
    image:
      "https://cdn.pixabay.com/photo/2017/10/04/09/56/laboratory-2815641_640.jpg",
    price: 800,
  },
  {
    title: "Surgical Suites & Anesthesiology",
    description:
      "Modern modular operation theaters equipped for minimally invasive procedures with continuous perioperative monitoring.",
    features: [
      "HEPA-filtered modular operation theaters",
      "Laparoscopic & minimally invasive surgery",
      "Pre-anesthetic evaluation & pain clinic",
      "Post-operative recovery ICU care",
    ],
    image:
      "https://cdn.pixabay.com/photo/2013/02/09/04/19/surgery-79584_640.jpg",
    price: 3500,
  },
  {
    title: "Dental & Maxillofacial Care",
    description:
      "Preventive oral hygiene, restorative dentistry, endodontics, and oral surgery in a sterile clinical suite.",
    features: [
      "Digital dental imaging & checkups",
      "Root canal & restorative care",
      "Preventive scaling & oral hygiene",
      "Minor oral & periodontal procedures",
    ],
    image:
      "https://cdn.pixabay.com/photo/2017/07/23/10/44/dentist-2530990_640.jpg",
    price: 700,
  },
  {
    title: "Telemedicine & Video Consults",
    description:
      "Secure one-on-one online video consultations with hospital specialists, complete with digital prescriptions.",
    features: [
      "HD encrypted video consultation rooms",
      "Follow-up care from home",
      "Digital medicine & prescription updates",
      "Seamless Khalti online invoice payment",
    ],
    image:
      "https://cdn.pixabay.com/photo/2020/04/19/20/10/test-tube-5065426_640.jpg",
    price: 500,
  },
  {
    title: "Diabetes & Preventive Health",
    description:
      "Structured annual wellness screenings, glycemic monitoring, and personalized lifestyle and nutrition guidance.",
    features: [
      "HbA1c & fasting glucose screening",
      "Full-body preventive health packages",
      "Endocrinology & nutrition counseling",
      "Long-term chronic care tracking",
    ],
    image:
      "https://cdn.pixabay.com/photo/2014/11/12/19/25/diabetes-528678_640.jpg",
    price: 950,
  },
  {
    title: "Ophthalmology & Eye Care",
    description:
      "Comprehensive vision diagnostics, retinal screening, glaucoma evaluation, and specialist eye consultations.",
    features: [
      "Computerized vision & refraction testing",
      "Retinal & diabetic eye screening",
      "Glaucoma & cataract evaluation",
      "Outpatient microsurgical eye care",
    ],
    image:
      "https://cdn.pixabay.com/photo/2013/02/24/01/17/surgery-85574_640.jpg",
    price: 850,
  },
];

const seedServices = async () => {
  try {
    await mongoose.connect(process.env.DB_URL || "mongodb://127.0.0.1:27017/hms");
    const existingCount = await Service.countDocuments();
    if (existingCount === 0) {
      await Service.insertMany(DEFAULT_SERVICES);
      console.log(`Seeded ${DEFAULT_SERVICES.length} hospital services.`);
    } else {
      console.log(`Services collection already has ${existingCount} entries.`);
    }
  } catch (err) {
    console.error("Failed to seed services:", err);
  } finally {
    await mongoose.disconnect();
  }
};

seedServices();
