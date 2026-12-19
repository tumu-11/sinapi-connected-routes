import { createFileRoute } from "@tanstack/react-router";
import { getService, pageMeta } from "@/lib/content";
import { ServicePage } from "@/components/service-page";
const service = getService("telecom");
export const Route = createFileRoute("/services/telecommunications")({ component: () => <ServicePage service={service} />, head: () => ({ meta: pageMeta("Telecommunications", service.summary) }) });
