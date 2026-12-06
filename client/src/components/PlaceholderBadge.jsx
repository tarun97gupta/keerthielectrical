export default function PlaceholderBadge({ show }) {
  if (!show) return null;
  return (
    <span className="placeholder-badge" title="Visible on the development server only. Replace with real content.">
      Placeholder
    </span>
  );
}
