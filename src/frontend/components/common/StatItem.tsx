import Icon from './Icon';

export default function StatsCarousel() {
  return <div className="grid grid-cols-2 gap-4">
    {[{ value: '4', label: 'Especialidades', icon: 'code' }, { value: 'BO', label: 'Desde Bolivia', icon: 'globe' }].map(item => <div key={item.label} className="rounded-xl border border-line bg-panel p-5"><Icon name={item.icon as 'code' | 'globe'} className="mb-3 h-5 w-5 text-accent" /><p className="text-2xl font-semibold">{item.value}</p><p className="mt-1 text-xs text-muted">{item.label}</p></div>)}
  </div>;
}
