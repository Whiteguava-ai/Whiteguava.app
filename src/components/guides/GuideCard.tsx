import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { readingMinutes, type Guide } from '@/data/guides';

export default function GuideCard({ g }: { g: Guide }) {
  return (
    <Link href={`/blog/${g.slug}`} className="group flex h-full min-h-60 flex-col rounded-[2rem] bg-bg-2 p-7 transition-colors duration-300 hover:bg-red hover:text-white md:p-8">
      <h3 className="text-[1.35rem] font-bold leading-[1.2] tracking-[-0.025em]">{g.title}</h3>
      <p className="mt-auto flex items-center justify-between gap-4 pt-8 text-[0.95rem] text-fg-2 transition-colors group-hover:text-white">
        {g.topic}, {readingMinutes(g)} min read
        <ArrowRight className="size-5 text-red transition-all duration-500 group-hover:translate-x-1 group-hover:text-white" strokeWidth={2.4} />
      </p>
    </Link>
  );
}
