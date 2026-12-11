import {
  BarChart3,
  FileText,
  Layers,
  Megaphone,
  Rocket,
  Sparkles,
  Target,
  TrendingUp,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  FileText,
  Video,
  Sparkles,
  TrendingUp,
  Layers,
  Zap,
  Target,
  BarChart3,
  Megaphone,
  Rocket,
};

export const AVAILABLE_ICONS = Object.keys(ICON_MAP);

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Sparkles;
  return <Icon className={className} />;
}
