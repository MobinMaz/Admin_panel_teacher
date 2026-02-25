import StatCard from './StatCard';

function StatGrid({ items }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
      {items.map((item) => (
        <StatCard key={item.id} {...item} />
      ))}
    </section>
  );
}

export default StatGrid;
