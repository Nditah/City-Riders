import { useNavigate } from 'react-router-dom'
import { IconBack, IconUser } from './Icons'

type Props = {
  title?: string
  subtitle?: string
  back?: boolean
}

export function Header({ title, subtitle, back }: Props) {
  const navigate = useNavigate()
  return (
    <div className="topbar">
      {back ? (
        <button className="icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
          <IconBack />
        </button>
      ) : (
        <div className="brand-lockup">
          <div className="brand-mark">CITY RIDERS</div>
          <div className="brand-sub">{subtitle ?? 'Birmingham'}</div>
        </div>
      )}
      {title && back ? <strong>{title}</strong> : <span />}
      <button className="icon-btn" aria-label="Profile" onClick={() => navigate('/profile')}>
        <IconUser />
      </button>
    </div>
  )
}
