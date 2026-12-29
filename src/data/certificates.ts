export type CertificateCategory = "culinary" | "patisserie";

export interface CertificateItem {
  id: string;
  src: string;
  studentName: string;
  qualification: string;
  category: CertificateCategory;
  categoryLabel: string;
  awardedDate: string;
  studentNumber: string;
  certificateNumber: string;
  ofqualNumber: string;
  courseSlug: string;
  alt: string;
}

export interface CertificateSpread {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
}

export const CERTIFICATE_SPREAD: CertificateSpread = {
  id: "cth-diploma-spread",
  src: "/certificates/certificate.png",
  title: "Official CTH (UK) Level 2 Diplomas",
  subtitle:
    "Issued directly by the Confederation of Tourism & Hospitality (UK), regulated by Ofqual (Recognition No. 5131), and individually verifiable via AuthentiQual QR codes.",
  alt: "Four official CTH Level 2 Diplomas in Culinary Skills and Patisserie and Confectionery Skills awarded to Excellence Education Academy graduates",
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-brendon-monteiro",
    src: "/certificates/brendon_francis_monteiro_framed_certificate.jpeg",
    studentName: "Brendon Francis Monteiro",
    qualification: "CTH Level 2 Diploma in Culinary Skills",
    category: "culinary",
    categoryLabel: "Culinary Skills",
    awardedDate: "23 October 2026",
    studentNumber: "118560",
    certificateNumber: "74933-1",
    ofqualNumber: "603/2753/4",
    courseSlug: "diploma-in-culinary-skills",
    alt: "Official CTH Level 2 Diploma in Culinary Skills awarded to Brendon Francis Monteiro on 23 October 2026",
  },
  {
    id: "cert-ruchira-parab",
    src: "/certificates/ruchira_vijay_parab_framed_certificate.jpeg",
    studentName: "Ruchira Vijay Parab",
    qualification: "CTH Level 2 Diploma in Culinary Skills",
    category: "culinary",
    categoryLabel: "Culinary Skills",
    awardedDate: "23 October 2026",
    studentNumber: "118843",
    certificateNumber: "74934-1",
    ofqualNumber: "603/2753/4",
    courseSlug: "diploma-in-culinary-skills",
    alt: "Official CTH Level 2 Diploma in Culinary Skills awarded to Ruchira Vijay Parab on 23 October 2026",
  },
  {
    id: "cert-suzana-john",
    src: "/certificates/suzana_john_framed_certificate.jpeg",
    studentName: "Suzana John",
    qualification: "CTH Level 2 Diploma in Patisserie and Confectionery Skills",
    category: "patisserie",
    categoryLabel: "Patisserie & Confectionery",
    awardedDate: "28 October 2026",
    studentNumber: "117290",
    certificateNumber: "74931-1",
    ofqualNumber: "603/6108/6",
    courseSlug: "diploma-in-patisserie-and-confectionery-skills",
    alt: "Official CTH Level 2 Diploma in Patisserie and Confectionery Skills awarded to Suzana John on 28 October 2026",
  },
  {
    id: "cert-deepkumari-kusari",
    src: "/certificates/deepkumari_kusari_framed_certificate.jpeg",
    studentName: "Deepkumari Kusari",
    qualification: "CTH Level 2 Diploma in Patisserie and Confectionery Skills",
    category: "patisserie",
    categoryLabel: "Patisserie & Confectionery",
    awardedDate: "28 October 2026",
    studentNumber: "117964",
    certificateNumber: "74932-1",
    ofqualNumber: "603/6108/6",
    courseSlug: "diploma-in-patisserie-and-confectionery-skills",
    alt: "Official CTH Level 2 Diploma in Patisserie and Confectionery Skills awarded to Deepkumari Kusari on 28 October 2026",
  },
];
