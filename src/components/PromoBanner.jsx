import { useState } from "react";

const CODE = "SKILLME10";

function PromoBanner() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="promo" aria-label="Offer">
      <div>
        <p className="promo-tag">Limited time offer</p>
        <h3>Flat 10% off your order</h3>
        <p>Use code <strong className="promo-code">{CODE}</strong> in your cart</p>
      </div>
      <button className="promo-btn" onClick={copy}>{copied ? "Copied ✓" : "Copy code"}</button>
    </section>
  );
}

export default PromoBanner;
