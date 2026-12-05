interface QuickLinksProps {
  links: readonly { name: string; href: string }[];
}

export default function QuickLinks({ links }: QuickLinksProps) {
  return (
    <ul className="space-y-2 text-center text-slate-700 dark:text-slate-300">
      {links.map(link => (
        <li key={link.name}>
          <a className="inline-block py-1 hover:underline" href={link.href}>{link.name}</a>
        </li>
      ))}
    </ul>
  );
}
