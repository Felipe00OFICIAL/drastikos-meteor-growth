export type Logo = { name: string; domain: string };

export const LOGOS: Logo[] = [
  { name: "Clicksign", domain: "clicksign.com" },
  { name: "Exact Sales", domain: "exactsales.com" },
  { name: "Apollo", domain: "apollo.io" },
  { name: "Anthropic", domain: "anthropic.com" },
  { name: "OpenAI", domain: "openai.com" },
  { name: "Adobe", domain: "adobe.com" },
  { name: "Google", domain: "google.com" },
  { name: "Meta", domain: "meta.com" },
  { name: "HostGator", domain: "hostgator.com.br" },
  { name: "Make", domain: "make.com" },
  { name: "Vercel", domain: "vercel.com" },
  { name: "Salesforce", domain: "salesforce.com" },
  { name: "Trello", domain: "trello.com" },
  { name: "Bling", domain: "bling.com.br" },
  { name: "n8n", domain: "n8n.io" },
  { name: "Slack", domain: "slack.com" },
  { name: "ClickSing", domain: "clicksing.com" },
  { name: "Exact Sales", domain: "exactsales.com.br" },
  { name: "RD Station", domain: "rdstation.com" },
];

export const LOGO_DEV_KEY = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY;

export const logoDevUrl = (domain: string, lightOnDark: boolean) =>
  `https://img.logo.dev/${domain}?token=${encodeURIComponent(LOGO_DEV_KEY)}&size=256&format=png${
    lightOnDark ? "&theme=dark" : ""
  }`;
