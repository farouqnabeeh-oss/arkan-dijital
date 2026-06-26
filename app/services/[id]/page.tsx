import React from "react";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/data";
import ServiceDetailClient from "@/components/ServiceDetailClient";

interface ServicePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((srv) => ({ id: srv.id }));
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = SERVICES.find((s) => s.id === resolvedParams.id);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} services={SERVICES} />;
}
