import { createFileRoute } from "@tanstack/react-router";
import { getService, pageMeta } from "@/lib/content";
import { ServicePage } from "@/components/service-page";
const service = getService("travel");
export const Route = createFileRoute("/services/tours-travel")({ component: () => <ServicePage service={service} />, head: () => ({ meta: pageMeta("Tours & Travel", service.summary) }) });
