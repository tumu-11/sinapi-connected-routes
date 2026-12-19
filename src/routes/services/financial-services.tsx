import { createFileRoute } from "@tanstack/react-router";
import { getService, pageMeta } from "@/lib/content";
import { ServicePage } from "@/components/service-page";
const service = getService("financial");
export const Route = createFileRoute("/services/financial-services")({ component: () => <ServicePage service={service} />, head: () => ({ meta: pageMeta("Financial Services", service.summary) }) });
