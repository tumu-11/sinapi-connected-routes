import { createFileRoute } from "@tanstack/react-router";
import { getService, pageMeta } from "@/lib/content";
import { ServicePage } from "@/components/service-page";
const service = getService("logistics");
export const Route = createFileRoute("/services/logistics")({ component: () => <ServicePage service={service} />, head: () => ({ meta: pageMeta("Logistics", service.summary) }) });
