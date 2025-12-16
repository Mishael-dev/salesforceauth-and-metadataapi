"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

type SidebarUser = {
  name: string;
  email: string;
  avatar: string;
};

// This is sample data.
const data = {
  user: {
    name: "Metadata Admin",
    email: "admin@your-org.com",
    avatar: "/avatars/salesforce-admin.png",
  },

  // Salesforce orgs / environments
  teams: [
    {
      name: "Production Org",
      logo: Command, // represents authoritative / primary org
      plan: "Production",
    },
    {
      name: "UAT Sandbox",
      logo: AudioWaveform,
      plan: "Sandbox",
    },
    {
      name: "Dev Sandbox",
      logo: GalleryVerticalEnd,
      plan: "Development",
    },
  ],

  navMain: [
    {
      title: "LLM Workspace",
      url: "/workspace",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "Prompt Builder",
          url: "/workspace/prompts",
        },
        {
          title: "Schema Drafts",
          url: "/workspace/schemas",
        },
        {
          title: "Generation History",
          url: "/workspace/history",
        },
      ],
    },
    {
      title: "Metadata Designer",
      url: "/metadata",
      icon: Bot,
      items: [
        {
          title: "Custom Objects",
          url: "/metadata/objects",
        },
        {
          title: "Fields & Relationships",
          url: "/metadata/fields",
        },
        {
          title: "Validation Rules",
          url: "/metadata/validation",
        },
        {
          title: "Flows & Automations",
          url: "/metadata/flows",
        },
      ],
    },
    {
      title: "Deployments",
      url: "/deployments",
      icon: Frame,
      items: [
        {
          title: "Deploy Metadata",
          url: "/deployments/new",
        },
        {
          title: "Deployment History",
          url: "/deployments/history",
        },
        {
          title: "Test Level & Coverage",
          url: "/deployments/tests",
        },
      ],
    },
    {
      title: "Observability",
      url: "/observability",
      icon: PieChart,
      items: [
        {
          title: "Metadata API Logs",
          url: "/observability/logs",
        },
        {
          title: "LLM Requests",
          url: "/observability/llm",
        },
        {
          title: "Rate Limits",
          url: "/observability/limits",
        },
      ],
    },
    {
      title: "Documentation",
      url: "/docs",
      icon: BookOpen,
      items: [
        {
          title: "Salesforce Metadata API",
          url: "/docs/metadata-api",
        },
        {
          title: "MCP Architecture",
          url: "/docs/architecture",
        },
        {
          title: "LLM Prompting Guide",
          url: "/docs/llm",
        },
        {
          title: "Security & Permissions",
          url: "/docs/security",
        },
      ],
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings2,
      items: [
        {
          title: "Connected Orgs",
          url: "/settings/orgs",
        },
        {
          title: "OAuth & Tokens",
          url: "/settings/auth",
        },
        {
          title: "Model Configuration",
          url: "/settings/models",
        },
        {
          title: "Feature Flags",
          url: "/settings/features",
        },
      ],
    },
  ],

  // Logical groupings of metadata or projects
  projects: [
    {
      name: "CRM Extensions",
      url: "/projects/crm",
      icon: Frame,
    },
    {
      name: "Revenue Cloud Objects",
      url: "/projects/revenue",
      icon: PieChart,
    },
    {
      name: "Industry-Specific Models",
      url: "/projects/industry",
      icon: Map,
    },
  ],
}


export function AppSidebar({user,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  user: SidebarUser;
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
