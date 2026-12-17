import { useAuth } from './AuthContext.jsx'

export default function SettingsPage() {
  const { user } = useAuth()
  return (
    <div>
      <h1>Settings & Profile</h1>
      <div className="whiteBox">
        <p><b>Email:</b> {user?.email}</p>
        <p><b>Name:</b> Student - Bano Qabil</p>
        <p><b>Role:</b> Admin</p>
      </div>
      <div className="whiteBox">
        <h3>Profile Update</h3>
        <p>Ye demo profile hai, Supabase se email aa raha hai.</p>
      </div>
    </div>
  )
}
