import {
  Activity,
  Award,
  Box,
  Building2,
  ClipboardCheck,
  Cpu,
  DraftingCompass,
  Droplets,
  Factory,
  FileText,
  Gauge,
  Hammer,
  Hexagon,
  Lightbulb,
  Package,
  Power,
  RefreshCw,
  Repeat,
  Ruler,
  ShieldCheck,
  Sun,
  Truck,
  UtilityPole,
  Wrench,
  Zap,
} from 'lucide-react';

const icons = {
  activity: Activity,
  award: Award,
  box: Box,
  building: Building2,
  clipboard: ClipboardCheck,
  compass: DraftingCompass,
  cpu: Cpu,
  droplets: Droplets,
  factory: Factory,
  file: FileText,
  gauge: Gauge,
  hammer: Hammer,
  hexagon: Hexagon,
  lightbulb: Lightbulb,
  package: Package,
  power: Power,
  refresh: RefreshCw,
  repeat: Repeat,
  ruler: Ruler,
  shield: ShieldCheck,
  sun: Sun,
  truck: Truck,
  utilityPole: UtilityPole,
  wrench: Wrench,
  zap: Zap,
};

export default function Icon({ name, size = 22, ...props }) {
  const Component = icons[name] || Zap;
  return <Component size={size} strokeWidth={1.75} aria-hidden="true" {...props} />;
}

export function WhatsAppIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.66-1.6-.91-2.19-.24-.58-.48-.5-.66-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.56-.35M12.05 21.5h-.01a9.46 9.46 0 0 1-4.82-1.32l-.35-.2-3.58.93.96-3.49-.23-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46m8.06-17.53A11.32 11.32 0 0 0 12.05.63C5.77.63.66 5.73.66 12.01c0 2 .52 3.96 1.52 5.69L.57 23.6l6.04-1.58a11.4 11.4 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.19-5.9-3.34-8.05" />
    </svg>
  );
}
