'use client';
interface FooterProps {
  links?: { label: string; url: string }[];
  copyright?: string;
}
export default function Footer({ links, copyright }: FooterProps) {
  return (
    <footer className="bg-stone-100 border-t border-stone-200 py-6 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {links && links.length > 0 && (
          <div className="flex justify-center gap-6 mb-4">
            {links.map((link, i) => (
              <a key={i} href={link.url} className="text-sm text-stone-500 hover:text-amber-600">{link.label}</a>
            ))}
          </div>
        )}
        {copyright && <p className="text-xs text-stone-400">{copyright}</p>}
      </div>
    </footer>
  );
}
