import { PILLARS } from '@/data/company';
import Button from '@/components/ui/Button';
import ThreadList from '@/components/thread/ThreadList';

export default function WhyUs({ link = true }: { link?: boolean }) {
  return (
    <ThreadList id="why" title="Enterprise-grade work, without the runaround." accent="without the runaround." items={PILLARS} shape={link ? 'infinity' : 'knot'} flip={link}>
      {link && <Button href="/about" variant="ghost">About WhiteGuava</Button>}
    </ThreadList>
  );
}
