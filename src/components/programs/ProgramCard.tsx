import type { Program } from '@/data/programs';
import { Baby, BookOpen, Palette, MessageCircle, Globe, Heart } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Baby, BookOpen, Palette, MessageCircle, Globe, Heart,
};

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const Icon = iconMap[program.icon] || BookOpen;

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] flex flex-col">
      <div className="w-14 h-14 rounded-[16px] bg-bg-warm flex items-center justify-center mb-4">
        <Icon size={28} className="text-primary-orange" />
      </div>
      <h3 className="font-heading font-semibold text-xl text-text-dark mb-1">{program.title}</h3>
      <p className="text-primary-orange font-medium text-sm mb-3">{program.ageGroup}</p>
      <p className="text-text-gray text-sm leading-relaxed flex-1 mb-4">{program.description}</p>
      <div className="space-y-1.5 mb-4">
        {program.highlights.map((h) => (
          <div key={h} className="flex items-center gap-2 text-sm text-text-gray">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-teal flex-shrink-0" />
            {h}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-text-dark font-semibold">{program.price}</span>
        <span className="text-text-gray text-sm">{program.schedule}</span>
      </div>
    </div>
  );
}
