import { createFileRoute } from "@tanstack/react-router";
import { getService, pageMeta } from "@/lib/content";
import { ServicePage } from "@/components/service-page";
const service = getService("recruitment");
export const Route = createFileRoute("/services/recruitment")({ component: () => <ServicePage service={service} />, head: () => ({ meta: pageMeta("Recruitment", service.summary) }) });
