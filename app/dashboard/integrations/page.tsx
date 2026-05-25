"use client";

import { Network, PlugZap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/page-header";
import { IntegrationCard } from "@/components/dashboard/integration-card";
import { integrations } from "@/lib/mock-data";
import { showToast } from "@/components/ui/toast-provider";

export default function IntegrationsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Integrations"
        title="A premium connection hub for scheduling, recording, storage, AI, and publishing."
        description="Cal.com, LiveKit, S3/R2, YouTube, LinkedIn, CMS, AI provider, and reminders are represented with clear mock connection states."
        icon={Network}
        actions={
          <Button variant="primary" onClick={() => showToast("Connection flow opened")}>
            <PlugZap className="h-4 w-4" /> Add Integration
          </Button>
        }
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {integrations.map((integration) => (
          <IntegrationCard key={integration.id} integration={integration} />
        ))}
      </div>
    </div>
  );
}
