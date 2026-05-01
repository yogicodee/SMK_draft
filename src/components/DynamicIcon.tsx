import { 
  Code, Cpu, Settings, Monitor, 
  Map, ShieldCheck, Dribbble, Trophy, Music, Microscope, Heart,
  Users, Building2, Award, TrendingUp,
  LucideIcon
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Code, Cpu, Settings, Monitor,
  Map, ShieldCheck, Dribbble, Trophy, Music, Microscope, Heart,
  Users, Building2, Award, TrendingUp
};

interface IconProps {
  name: string;
  className?: string;
}

export const DynamicIcon = ({ name, className }: IconProps) => {
  const IconComponent = ICON_MAP[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
};
