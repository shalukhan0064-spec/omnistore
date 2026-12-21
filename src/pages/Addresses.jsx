import { useState } from 'react'
import Field from '../components/Field.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { digitsOnly, isPhone, isPincode } from '../utils.js'

export default function Addresses() {
  const { user, updateProfile, addresses, addAddress, removeAddress } = useAuth()

  const [profile, setProfile] = useState({ name: user.name, altMobile: user.altMobile || '' })
  const [profileErr, setProfileErr] = useState({})
  const [saved, setSaved] = useState(false)

  const saveProfile = (e) => {
    e.preventDefault()
    const err = {}
    if (!profile.name.trim()) err.name = 'Enter your name.'
    if (profile.altMobile && !isPhone(profile.altMobile)) err.altMobile = 'Must be exactly 10 digits.'
    if (profile.altMobile && profile.altMobile === user.mobile) err.altMobile = 'Use a different number from your main one.'
    setProfileErr(err)
    if (Object.keys(err).length) return
    updateProfile({ name: profile.name.trim(), altMobile: profile.altMobile })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const [addr, setAddr] = useState({ label: 'Home', address: '', pincode: '' })
  const [addrErr, setAddrErr] = useState({})
  const submitAddr = (e) => {
    e.preventDefault()
    const err = {}
    if (!addr.address.trim()) err.address = 'Enter the address.'
    if (!isPincode(addr.pincode)) err.pincode = 'Pincode must be exactly 6 digits.'
    setAddrErr(err)
    if (Object.keys(err).length) return
    addAddress({ ...addr, address: addr.address.trim() })
    setAddr({ label: 'Home', address: '', pincode: '' })
  }

  return (
    <div className="narrow">
      <h1>Address and details</h1>

      <form className="form" onSubmit={saveProfile} noValidate>
        <h2>Your details</h2>
        <Field id="p-name" label="Name" error={profileErr.name}>
          <input id="p-name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
        </Field>
        <Field id="p-mobile" label="Mobile number" hint="This is your login number.">
          <input id="p-mobile" value={user.mobile} disabled />
        </Field>
        <Field id="p-alt" label="Alternative number" error={profileErr.altMobile} hint="We use this if we cannot reach your main number.">
          <input id="p-alt" inputMode="numeric" placeholder="10 digits" value={profile.altMobile}
            onChange={(e) => setProfile({ ...profile, altMobile: digitsOnly(e.target.value, 10) })} />
        </Field>
        <button className="btn">Save details</button>
        {saved && <small className="ok" role="status">Saved</small>}
      </form>

      <section>
        <h2>Saved addresses</h2>
        {addresses.length === 0 && <p className="muted">No saved addresses yet.</p>}
        <ul className="addr-list">
          {addresses.map((a) => (
            <li key={a.id}>
              <div><strong>{a.label}</strong><p>{a.address}, {a.pincode}</p></div>
              <button className="link-btn" onClick={() => removeAddress(a.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>

      <form className="form" onSubmit={submitAddr} noValidate>
        <h2>Add an address</h2>
        <Field id="a-label" label="Label">
          <select id="a-label" value={addr.label} onChange={(e) => setAddr({ ...addr, label: e.target.value })}>
            <option>Home</option><option>Work</option><option>Other</option>
          </select>
        </Field>
        <Field id="a-address" label="Address" error={addrErr.address}>
          <textarea id="a-address" rows="3" value={addr.address} onChange={(e) => setAddr({ ...addr, address: e.target.value })} />
        </Field>
        <Field id="a-pin" label="Pincode" error={addrErr.pincode}>
          <input id="a-pin" inputMode="numeric" placeholder="6 digits" value={addr.pincode}
            onChange={(e) => setAddr({ ...addr, pincode: digitsOnly(e.target.value, 6) })} />
        </Field>
        <button className="btn btn-ghost">Save address</button>
      </form>
    </div>
  )
}
