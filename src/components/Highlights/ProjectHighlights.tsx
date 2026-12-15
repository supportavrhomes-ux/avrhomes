import {
  ArrowUpDown,
  Building2,
  Car,
  CheckCircle2,
  CloudRain,
  Compass,
  Droplets,
  Fingerprint,
  Flame,
  Gem,
  Home,
  LayoutGrid,
  Lightbulb,
  Lock,
  Route,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Video,
  Wind,
  Zap,
} from 'lucide-react';
import type { ProjectData, ProjectHighlight } from '../../types/project';
import { EditorialRule } from '../common/OrnamentalSvg';
import { FadeInSection, RevealText } from '../common/MotionPrimitives';

function HighlightIcon({ icon }: { icon: ProjectHighlight['icon'] }) {
  const cls = 'h-6 w-6 text-[#A65F45] stroke-[1.35]';
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />;
    case 'layout':
      return <LayoutGrid className={cls} />;
    case 'wind':
      return <Wind className={cls} />;
    case 'flame':
      return <Flame className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'elevator':
      return <ArrowUpDown className={cls} />;
    case 'sun':
      return <Sun className={cls} />;
    case 'car':
      return <Car className={cls} />;
    case 'fingerprint':
      return <Fingerprint className={cls} />;
    case 'video':
      return <Video className={cls} />;
    case 'lock':
      return <Lock className={cls} />;
    case 'droplet':
      return <Droplets className={cls} />;
    case 'cloudRain':
      return <CloudRain className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'road':
      return <Route className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'diamond':
      return <Gem className={cls} />;
    case 'compass':
      return <Compass className={cls} />;
    case 'check':
      return <CheckCircle2 className={cls} />;
    default:
      return <Home className={cls} />;
  }
}

export function ProjectHighlights({ project }: { project: ProjectData }) {
  if (!project.highlights.length) return null;

  return (
    <section
      id="highlights"
      className="bg-[#EAE1D3]/45 py-16 md:py-24 border-t border-[#D8C8B3] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto">
          <RevealText>
            <EditorialRule label={project.highlightsKicker} centered />
          </RevealText>
          <RevealText delay={0.08} className="mt-3">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-[#292B27] leading-tight">
              {project.highlightsHeading}
            </h2>
          </RevealText>
        </div>

        {/* Unified Architectural Hairline-Separated Feature Matrix */}
        <FadeInSection delay={0.12}>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-l border-[#D8C8B3] bg-[#F5F1E9]">
            {project.highlights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center px-5 py-8 border-r border-b border-[#D8C8B3] hover:bg-[#FFFFFF] transition-colors duration-300"
              >
                <HighlightIcon icon={item.icon} />
                <h3 className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#292B27] leading-relaxed">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 text-xs font-light text-[#5A5C56] leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
