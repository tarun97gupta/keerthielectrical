import { Plus } from 'lucide-react';

export default function Faq({ items }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="faq">
      {items.map((item, i) => (
        <details key={item.q} className="faq__item" name="faq" open={i === 0}>
          <summary>
            {item.q}
            <span className="faq__icon" aria-hidden="true">
              <Plus size={18} />
            </span>
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </div>
  );
}
