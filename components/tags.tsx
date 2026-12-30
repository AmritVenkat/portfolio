export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-line bg-raised px-2.5 py-1 font-mono text-[13px] text-soft"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
