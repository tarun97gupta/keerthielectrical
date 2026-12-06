export default function SectionHeading({ eyebrow, title, text, light = false, children }) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {(text || children) && (
        <div className="section-heading__aside">
          {text && <p>{text}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
