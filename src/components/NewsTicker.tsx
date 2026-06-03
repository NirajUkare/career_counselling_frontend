import { newsItems } from '../data/content';

export default function NewsTicker() {
  const doubled = [...newsItems, ...newsItems];
  return (
    <div className="bg-gradient-to-r from-navy-800 via-navy-900 to-navy-800 text-white overflow-hidden">
      <div className="flex animate-ticker whitespace-nowrap py-2">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center mx-8 text-sm font-medium">
            <span className="mr-2">{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400 opacity-60" />
          </span>
        ))}
      </div>
    </div>
  );
}
