export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  client: string;
  date: string;
  description: string;
  detailDescription: string;
  coverImage: string;
  images: string[];
}

export const portfolioData: PortfolioItem[] = [
  {
    id: "rsud-banjar-2023",
    title: "RSUD Banjar - 2023",
    category: "Services",
    client: "RSUD Banjar",
    date: "2023",
    description: "Maintenance and Repair of Baby Inkubator, Infant Warmer, USG, ECG, and Treadmill",
    detailDescription: "This project centers on the efficient maintenance and repair of crucial medical devices, including baby incubators, infant warmers, USG, ECG, and treadmills. Our expert technicians swiftly address issues, ensuring optimal functionality through preventive maintenance. By prioritizing reliability and safety, we contribute to the seamless operation of healthcare facilities, supporting continuous and high-quality medical services.",
    coverImage: "/images/portfolio/services-2.jpg",
    images: [
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-2.jpg",
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-3.jpg",
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-4.jpg",
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-5.jpg",
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-6.jpg",
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-7.jpg",
      "/images/portfolio/2023/rsud-banjar-2023/rsud-banjar-2023-8.jpg"
    ]
  },
  {
    id: "rsud-bogor-2023",
    title: "RSUD Bogor - 2023",
    category: "Services",
    client: "RSUD Bogor",
    date: "2023",
    description: "Maintenance and Repair of Radiology Equipment",
    detailDescription: "Comprehensive maintenance and repair services for radiology equipment at RSUD Bogor. Ensured calibration, radiation safety checks, and optimal imaging quality for diagnostic purposes.",
    coverImage: "/images/portfolio/services-1.jpg",
    images: [
      "/images/portfolio/2023/rsud-bogor-2023/rsud-bogor-2023-1.jpg",
      "/images/portfolio/2023/rsud-bogor-2023/rsud-bogor-2023-2.jpg",
      "/images/portfolio/2023/rsud-bogor-2023/rsud-bogor-2023-3.jpg"
    ]
  },
  {
    id: "rsud-smc-2023",
    title: "RSUD SMC - 2023",
    category: "Services",
    client: "RSUD SMC",
    date: "2023",
    description: "Maintenance and Repair of Ventilator Equipment",
    detailDescription: "Critical maintenance and repair of ventilator equipment at RSUD SMC, ensuring life-saving machinery operates faultlessly with routine safety verifications.",
    coverImage: "/images/portfolio/services-3.jpg",
    images: [
      "/images/portfolio/2023/rsud-smc-2023/rsud-smc-2023-1.jpg",
      "/images/portfolio/2023/rsud-smc-2023/rsud-smc-2023-2.jpg"
    ]
  },
  {
    id: "rsud-cicalengka-2023",
    title: "RSUD Cicalengka - 2023",
    category: "Services",
    client: "RSUD Cicalengka",
    date: "2023",
    description: "Maintenance and Repair of Generator Set (Genset)",
    detailDescription: "Execution of maintenance and emergency repairs on the hospital's main Generator Set, securing uninterrupted power supply for critical hospital wings.",
    coverImage: "/images/portfolio/services-4.jpg",
    images: [
      "/images/portfolio/2023/rsud-cicalengka-2023/rsud-cicalengka-2023-1.jpg",
      "/images/portfolio/2023/rsud-cicalengka-2023/rsud-cicalengka-2023-2.jpg"
    ]
  },
  {
    id: "rsud-drmj-2023",
    title: "RSUD Dr. Marsidi Judono - 2023",
    category: "Services",
    client: "RSUD Dr. Marsidi Judono",
    date: "2023",
    description: "Maintenance and Repair of EMG, EEG, SWD, and Nebulizer",
    detailDescription: "Delivered precise maintenance and technical repair for neurology and respiratory equipment, ensuring accurate readings and patient safety.",
    coverImage: "/images/portfolio/services-5.jpg",
    images: [
      "/images/portfolio/2023/rsud-drmj-2023/rsud-drmj-2023-1.jpg",
      "/images/portfolio/2023/rsud-drmj-2023/rsud-drmj-2023-2.jpg"
    ]
  },
  {
    id: "rsud-majalaya-2022",
    title: "RSUD Majalaya - 2022",
    category: "Services",
    client: "RSUD Majalaya",
    date: "2022",
    description: "Maintenance and Repair of Drying Machine",
    detailDescription: "Serviced industrial-grade drying machines for the hospital laundry division, improving cycle efficiency and minimizing operational downtime.",
    coverImage: "/images/portfolio/services-6.jpg",
    images: [
      "/images/portfolio/2022/rsud-majalaya-2022/rsud-majalaya-2022-1.jpg"
    ]
  },
  {
    id: "rsud-majalengka-2022",
    title: "RSUD Majalengka - 2022",
    category: "Services",
    client: "RSUD Majalengka",
    date: "2022",
    description: "Maintenance and Repair of Uninterruptible Power Supply (UPS)",
    detailDescription: "Battery replacement and system calibration for hospital UPS networks, safeguarding sensitive medical equipment from sudden power losses.",
    coverImage: "/images/portfolio/services-7.jpg",
    images: [
      "/images/portfolio/2022/rsud-majalengka-2022/rsud-majalengka-2022-1.jpg"
    ]
  },
  {
    id: "rsud-sumedang-2022",
    title: "RSUD Sumedang - 2022",
    category: "Services",
    client: "RSUD Sumedang",
    date: "2022",
    description: "Maintenance and Repair of X-Ray Mobile, Ventilator, and Autoclave",
    detailDescription: "Multi-disciplinary maintenance project covering mobile X-Ray units for flexible imaging, life-support ventilators, and sterilization autoclaves.",
    coverImage: "/images/portfolio/services-8.jpg",
    images: [
      "/images/portfolio/2022/rsud-sumedang-2022/rsud-sumedang-2022-1.jpg"
    ]
  },
  {
    id: "rsud-smc-2022",
    title: "RSUD SMC - 2022",
    category: "Services",
    client: "RSUD SMC",
    date: "2022",
    description: "Maintenance and Repair of Low Temp Equipment",
    detailDescription: "Specialized servicing of low-temperature medical storage equipment such as blood bank refrigerators and laboratory freezers.",
    coverImage: "/images/portfolio/services-9.jpg",
    images: [
      "/images/portfolio/2022/rsud-smc-2022/rsud-smc-2022-1.jpg"
    ]
  },
  {
    id: "rsud-cimacan-2022",
    title: "RSUD Cimacan - 2022",
    category: "Products",
    client: "RSUD Cimacan",
    date: "2022",
    description: "Procurement of plastic medical waste bags",
    detailDescription: "Successfully procured and delivered specialized plastic medical waste bags adhering to health and safety standards for infectious waste disposal.",
    coverImage: "/images/portfolio/services-10.jpg",
    images: [
      "/images/portfolio/2022/rsud-cimacan-2022/rsud-cimacan-2022-1.jpg"
    ]
  },
  {
    id: "rsud-cibabat-2022",
    title: "RSUD Cibabat - 2022",
    category: "Services",
    client: "RSUD Cibabat",
    date: "2022",
    description: "Maintenance and Repair of X-Ray C-ARM Equipment",
    detailDescription: "Conducted urgent repairs and routine maintenance for surgical X-Ray C-ARM equipment, ensuring high-resolution real-time imaging during operations.",
    coverImage: "/images/portfolio/services-11.jpg",
    images: [
      "/images/portfolio/2022/rsud-cibabat-2022/rsud-cibabat-2022-1.jpg"
    ]
  }
];
