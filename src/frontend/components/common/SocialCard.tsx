import { socialLinks } from '../../../data/site';
import Icon from './Icon';

export default function SocialCard() {
  return <div className="mt-8"><p className="mb-3 text-xs text-muted">Encuéntranos también en</p><ul className="flex flex-wrap gap-x-5 gap-y-3">{socialLinks.map(social => <li key={social.name}><a href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded text-xs font-medium text-muted hover:text-accent">{social.name}<Icon name="external" className="h-3 w-3" /><span className="sr-only"> (abre en una nueva pestaña)</span></a></li>)}</ul></div>;
}
