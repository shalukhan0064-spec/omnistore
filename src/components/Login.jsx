import { useEffect, useRef, useState } from "react";

function Illustration() {
  return (
    <svg className="auth-art" viewBox="0 0 260 150" aria-hidden="true">
      <ellipse cx="130" cy="140" rx="110" ry="5" fill="var(--line)" />
      <path d="M62 132c-6-22 0-40 14-48 6 18 4 34-2 48z" fill="var(--line)" />
      <path d="M76 132c2-18 12-32 26-38 2 16-6 30-20 38z" fill="var(--line)" />
      <circle cx="82" cy="58" r="42" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
      <path d="M82 36l20 8v14c0 14-9 25-20 30-11-5-20-16-20-30V44z" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M72 62l8 8 14-16" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="30" r="9" fill="#3a2a22" />
      <rect x="150" y="40" width="22" height="34" rx="6" fill="#fff" stroke="var(--line)" />
      <path d="M152 74h18l4 56h-9l-4-34-4 34h-9z" fill="#3a2a22" />
      <path d="M150 48l-14 10" stroke="#d99a74" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Demo login in two steps. The code is shown on screen, no email or SMS is sent.
function Login({ onLogin }) {
  const [step, setStep] = useState("details");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const emailRef = useRef(null);
  const boxes = useRef([]);

  useEffect(() => {
    if (step === "otp") boxes.current[0]?.focus();
  }, [step]);

  const sendCode = (e) => {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) return setError("Enter a valid email address.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setError("Enter a valid 10-digit phone number.");
    setCode(String(Math.floor(1000 + Math.random() * 9000)));
    setDigits(["", "", "", ""]);
    setError("");
    setStep("otp");
  };

  const setDigit = (i, value) => {
    const d = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => prev.map((x, k) => (k === i ? d : x)));
    if (d && i < 3) boxes.current[i + 1]?.focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) boxes.current[i - 1]?.focus();
  };

  const onPaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;
    e.preventDefault();
    setDigits(["", "", "", ""].map((_, k) => pasted[k] || ""));
    boxes.current[Math.min(pasted.length, 3)]?.focus();
  };

  const confirm = (e) => {
    e.preventDefault();
    if (digits.join("") !== code) return setError("Wrong code. Check the code and try again.");
    onLogin(email.trim());
  };

  if (step === "otp") {
    return (
      <form className="auth-card" onSubmit={confirm}>
        <button type="button" className="auth-back" aria-label="Back"
          onClick={() => { setStep("details"); setError(""); }}>←</button>
        <h2 className="auth-title">Verification Code</h2>
        <p className="auth-sub">We have sent the verification code to your email address</p>
        <div className="otp-row" onPaste={onPaste}>
          {digits.map((d, i) => (
            <input key={i} ref={(el) => (boxes.current[i] = el)} className="otp-box"
              inputMode="numeric" maxLength={1} aria-label={`Digit ${i + 1}`}
              value={d} onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => onKeyDown(i, e)} />
          ))}
        </div>
        <p className="demo-note">Demo only, no email is sent. Your code is <strong>{code}</strong></p>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="auth-btn">Confirm</button>
      </form>
    );
  }

  return (
    <form className="auth-card" onSubmit={sendCode}>
      <Illustration />
      <h2 className="auth-title left">OTP Verification</h2>
      <p className="auth-sub left">Enter email and phone number to send one time Password</p>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" ref={emailRef} type="email" value={email} placeholder="you@example.com"
          onChange={(e) => setEmail(e.target.value)} />
        <button type="button" className="edit-btn" aria-label="Edit email" onClick={() => emailRef.current?.focus()}>✎</button>
      </div>

      <div className="field">
        <label htmlFor="phone">Phone Number</label>
        <span className="prefix">+91</span>
        <input id="phone" type="tel" inputMode="numeric" maxLength={10} value={phone} placeholder="9999999999"
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} />
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      <button className="auth-btn">Continue</button>
    </form>
  );
}

export default Login;
