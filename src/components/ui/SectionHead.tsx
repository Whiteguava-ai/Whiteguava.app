import SplitText from '@/components/motion/SplitText';
import Reveal from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

export default function SectionHead({ title, accent, lead, id, center, className }: { title: string; accent?: string; lead?: string; id?: string; center?: boolean; className?: string }) {
  return (
    <div className={cn(center ? 'mx-auto max-w-4xl text-center' : 'max-w-3xl', className)}>
      <SplitText id={id} text={title} accent={accent} className="t-h2" />
      {lead && (
        <Reveal delay={0.12}>
          <p className={cn('t-lead mt-6 max-w-2xl', center && 'mx-auto')}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
