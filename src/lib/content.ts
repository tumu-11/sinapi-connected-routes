import travelImage from "@/assets/tours-travel-team.webp";
import logisticsImage from "@/assets/logistics-assistance.webp";
import financialImage from "@/assets/financial-services-desk.webp";
import telecomImage from "@/assets/recharge-card-service.webp";
import recruitmentImage from "@/assets/recruitment-consultation.webp";
import rwandAir from "@/assets/rwandair.png";
import brusselsAirlines from "@/assets/brussels-airlines.png";
import kenyaAirways from "@/assets/kenya-airways.png";
import ethiopianAirlines from "@/assets/ethiopian-airlines.png";
import airTanzania from "@/assets/air-tanzania.png";
import crdb from "@/assets/crdb-bank.png";
import bancobu from "@/assets/bancobu-enoti.png";
import kcb from "@/assets/kcb-iwacu.png";
import ibbm from "@/assets/ibbm.png";
import pesaflash from "@/assets/pesaflash.png";
import xpress from "@/assets/xpress-point.png";
import lumicash from "@/assets/lumicash.png";
import ecocash from "@/assets/ecocash.png";
import ihela from "@/assets/ihela.png";
import cecm from "@/assets/cecm-akaravyo.png";
import sama from "@/assets/sama-money.png";

const asset = (url: string) => ({ url });

export type ServiceId = "travel" | "logistics" | "financial" | "telecom" | "recruitment";
export type AppPath = "/" | "/about" | "/services" | "/services/tours-travel" | "/services/logistics" | "/services/financial-services" | "/services/telecommunications" | "/services/recruitment" | "/network" | "/partners" | "/contact";

export interface Service {
  id: ServiceId;
  number: string;
  name: string;
  navName: string;
  route: AppPath;
  tagline: string;
  summary: string;
  introduction: string;
  mission?: string;
  audience: string;
  offerings: string[];
  process: { title: string; text: string }[];
  confirm: string[];
  image: { url: string };
  imageAlt: string;
  object: string;
}

export const services: Service[] = [
  {
    id: "travel",
    number: "01",
    name: "Tours & Travel",
    navName: "Travel",
    route: "/services/tours-travel",
    tagline: "Your journey, thoughtfully assisted.",
    summary: "Ticket reservations and purchases, airport transport and visa assistance, with travel support published as available 24 hours a day.",
    introduction: "SINAPI Travel presents a personalised travel-assistance service for reservations, ticket purchases, airport transport and visa support. The existing website also introduces notable destinations across Burundi.",
    mission: "Our mission for Tours & Travel is to offer accessible, reliable and high-quality travel services to all our clients.",
    audience: "Travellers who want direct assistance with tickets, airport transport, visa formalities or discovering destinations in Burundi.",
    offerings: ["Ticket reservations", "Ticket purchases with personalised guidance", "Transport to the airport", "Visa assistance", "Travel assistance published as available 24/24"],
    process: [
      { title: "Tell us your journey", text: "Share your intended destination and the assistance you need through the enquiry form or by telephone." },
      { title: "Confirm the details", text: "The available ticket, transfer or visa-assistance options are confirmed with you before you proceed." },
      { title: "Complete your booking", text: "The existing website directs travellers to contact SINAPI or visit its published branches for reservations." },
    ],
    confirm: ["Airline fares and availability", "Visa eligibility and documentation requirements", "Airport-transfer coverage and prices", "The status of IATA accreditation shown by a logo on the current website"],
    image: asset(travelImage),
    imageAlt: "A SINAPI travel team member at the ticket assistance desk",
    object: "Travel document",
  },
  {
    id: "logistics",
    number: "02",
    name: "Logistics",
    navName: "Logistics",
    route: "/services/logistics",
    tagline: "A local point for sending and receiving.",
    summary: "DHL parcel and mail drop-off, collection, secure holding and availability notifications through SINAPI’s published service point.",
    introduction: "SINAPI’s existing website describes a local DHL service point for individuals and organisations. It lists mail and parcel reception, drop-off, secure storage and collection notifications.",
    audience: "Individuals, businesses, NGOs, institutions, retailers and independent workers, as identified on the existing DHL service page.",
    offerings: ["Receipt of DHL mail and parcels", "Drop-off of DHL mail and parcels", "Secure holding of shipments", "Notification when a parcel is available"],
    process: [
      { title: "DHL delivers or receives", text: "DHL delivers your shipment to, or receives your shipment from, the SINAPI service point." },
      { title: "SINAPI records and secures it", text: "The existing service page states that the parcel is registered and kept securely." },
      { title: "Collect or deposit", text: "You visit the service point to collect an available parcel or deposit your shipment." },
    ],
    confirm: ["Current DHL authorisation status and permission to use third-party marks", "Shipment sizes, destinations, prices and delivery times", "The branches offering this service"],
    image: asset(logisticsImage),
    imageAlt: "A SINAPI team member assisting a customer at a service desk",
    object: "Shipment tag",
  },
  {
    id: "financial",
    number: "03",
    name: "Financial Services",
    navName: "Financial",
    route: "/services/financial-services",
    tagline: "Everyday transactions, brought closer.",
    summary: "Deposits, withdrawals, local transfers and water or electricity bill payments through published banking and mobile-money services.",
    introduction: "SINAPI’s financial services page brings mobile banking and money transfer together in one clear category. It describes deposits, withdrawals, local transfers and utility-bill payments at its service points.",
    audience: "Customers seeking in-person access to participating banking, mobile-money, transfer and utility-payment services.",
    offerings: ["Deposits to participating bank or mobile-money accounts", "Withdrawals from participating accounts", "Local money transfers", "Deposits across participating banks", "Water and electricity bill payments"],
    process: [
      { title: "Choose the transaction", text: "Identify the published banking, transfer or bill-payment service you need." },
      { title: "Confirm provider availability", text: "Contact SINAPI or visit a service point to confirm the relevant provider and requirements." },
      { title: "Attend the service point", text: "Provider-specific transaction steps, identification and limits are confirmed at the point of service." },
    ],
    confirm: ["Transaction limits, fees and identification requirements", "The providers available at each branch", "Whether every published service is available at both listed branches"],
    image: asset(financialImage),
    imageAlt: "A customer using SINAPI financial services with a team member",
    object: "Ledger card",
  },
  {
    id: "telecom",
    number: "04",
    name: "Telecommunications",
    navName: "Telecom",
    route: "/services/telecommunications",
    tagline: "Keep every conversation connected.",
    summary: "Wholesale recharge cards are part of SINAPI’s published multiservice offer. Operators, denominations and ordering details await confirmation.",
    introduction: "The current SINAPI homepage lists wholesale recharge cards among its services. This page keeps that offer distinct from financial services while the operating details are confirmed.",
    audience: "Wholesale recharge-card buyers. Customer types, geographic coverage and participating operators are [TO CONFIRM].",
    offerings: ["Wholesale recharge cards", "Participating mobile operators: [TO CONFIRM]", "Denominations and minimum quantities: [TO CONFIRM]"],
    process: [
      { title: "Send an enquiry", text: "Tell SINAPI the quantities and operators you are interested in." },
      { title: "Availability check", text: "Stock, pricing, ordering and collection or delivery steps are [TO CONFIRM]." },
      { title: "Confirmed next steps", text: "A genuine order pathway will be added when SINAPI supplies the operating details." },
    ],
    confirm: ["Participating operators and denominations", "Wholesale prices and minimum order quantities", "Ordering, payment and fulfilment process", "Service locations and coverage"],
    image: asset(telecomImage),
    imageAlt: "A SINAPI team member presenting recharge cards to a customer",
    object: "Recharge card",
  },
  {
    id: "recruitment",
    number: "05",
    name: "Recruitment",
    navName: "Recruitment",
    route: "/services/recruitment",
    tagline: "People and opportunity, connected.",
    summary: "SINAPI lists recruitment within its multiservice portfolio. Employer services, candidate services and the recruitment process await confirmation.",
    introduction: "Recruitment appears as a named service on the existing SINAPI homepage. No detailed recruitment process or application service is currently published, so this website does not simulate one.",
    audience: "Employers and job seekers may direct enquiries to SINAPI; eligible customer groups and sectors are [TO CONFIRM].",
    offerings: ["Recruitment services", "Employer sourcing and screening options: [TO CONFIRM]", "Candidate placement or application support: [TO CONFIRM]"],
    process: [
      { title: "Start a conversation", text: "Use the enquiry form to identify whether your question is from an employer or a candidate." },
      { title: "Scope the requirement", text: "Available recruitment services, sectors, fees and responsibilities are [TO CONFIRM]." },
      { title: "No simulated applications", text: "A candidate database or application system will only be added when a genuine process and destination exist." },
    ],
    confirm: ["Employer and candidate service lists", "Recruitment sectors and geographic coverage", "Screening, placement and application steps", "Fees, required documents and enquiry owner"],
    image: asset(recruitmentImage),
    imageAlt: "A SINAPI recruitment team member working at a laptop",
    object: "Candidate file",
  },
];

export const airlines = [
  { name: "RwandAir", image: asset(rwandAir) },
  { name: "Brussels Airlines", image: asset(brusselsAirlines) },
  { name: "Kenya Airways", image: asset(kenyaAirways) },
  { name: "Ethiopian Airlines", image: asset(ethiopianAirlines) },
  { name: "Air Tanzania", image: asset(airTanzania) },
];

export const financialPartners = [
  { name: "CRDB Bank", image: asset(crdb) },
  { name: "Bancobu eNoti", image: asset(bancobu) },
  { name: "KCB Iwacu", image: asset(kcb) },
  { name: "IBB Mobile+", image: asset(ibbm) },
  { name: "PesaFlash", image: asset(pesaflash) },
  { name: "Xpress Point", image: asset(xpress) },
  { name: "Lumicash", image: asset(lumicash) },
  { name: "EcoCash", image: asset(ecocash) },
  { name: "iHela", image: asset(ihela) },
  { name: "CECM Akaravyo", image: asset(cecm) },
  { name: "Sama Money", image: asset(sama) },
];

export const contactDetails = {
  phone: "+257 62 010 000",
  phoneHref: "tel:+25762010000",
  whatsapp: "https://wa.me/25762010000",
  email: "info@sinapi.global",
  address: "38 Chaussée du P.L. Rwagasore, Bujumbura, Burundi",
  map: "https://maps.app.goo.gl/MwpmmkPJB3cphrD68",
  instagram: "https://www.instagram.com/sinapicompany/",
  facebook: "https://www.facebook.com/sinapicompany/",
};

export function getService(id: ServiceId) {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

export const pageMeta = (title: string, description: string) => [
  { title: `${title} | SINAPI Company` },
  { name: "description", content: description },
  { property: "og:title", content: `${title} | SINAPI Company` },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];
