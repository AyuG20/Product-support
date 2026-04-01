import Link from 'next/link';

interface NavCardProps {
  title: string;
  href: string;
  icon: string; 
  color: string;
}

export default function NavCard({ title, href, icon, color }: NavCardProps) {
  return (
    <Link href={href} className="group">
      <div className="h-full border border-slate-200 bg-white p-6 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:border-blue-400 flex flex-col items-center text-center">
        <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <h2 className="text-xl font-bold text-[#212121] mb-2">{title}</h2>
      </div>
    </Link>
  );
}