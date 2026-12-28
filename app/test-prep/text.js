// A line in English or Urdu, set in the right direction and font.
const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };
const isUrdu = (s) => /[\u0600-\u06ff]/.test(s);

export function Text({ children, className = "", as: Tag = "span" }) {
  return isUrdu(children)
    ? <Tag lang="ur" dir="rtl" className={`block text-right leading-[2.3] ${className}`} style={ur}>{children}</Tag>
    : <Tag className={className}>{children}</Tag>;
}
