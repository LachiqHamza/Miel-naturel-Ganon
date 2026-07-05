const items = [
  "عسل السدر",
  "عسل أعشاب الجبل",
  "عسل الليمون",
  "عسل الدغموس",
  "عسل الأوكالبتوس",
  "عسل حر طبيعي",
  "100% طبيعي",
  "مباشرة من المنحل",
];

export default function Marquee() {
  return (
    <div className="marquee-band" dir="ltr" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {items.map((item) => (
              <span key={`${group}-${item}`} className="marquee-item">
                <span>{item}</span>
                <span className="marquee-star">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
