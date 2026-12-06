import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  Archive, BarChart3, Bell, ChevronDown, ChevronRight, Cloud, Download,
  FileText, FolderOpen, Grid2X2, HardDrive, Home, Image, LayoutGrid,
  Menu, MoreHorizontal, Play, Plus, Search, Settings, ShieldCheck,
  SlidersHorizontal, Upload, UserRound, Users, Video, X
} from './icons'

type MediaItem = {
  id: number
  title: string
  category: string
  date: string
  type: 'image' | 'video' | 'document'
  size: string
  tone: string
}

const media: MediaItem[] = [
  { id: 1, title: 'Graduation Ceremony 2026', category: 'Graduation', date: '28 Nov 2026', type: 'image', size: '248 MB', tone: 'gold' },
  { id: 2, title: 'Vice Chancellor Address', category: 'Leadership', date: '24 Nov 2026', type: 'video', size: '1.8 GB', tone: 'blue' },
  { id: 3, title: 'Research Symposium', category: 'Academic', date: '18 Nov 2026', type: 'image', size: '186 MB', tone: 'green' },
  { id: 4, title: 'Community Outreach', category: 'Community', date: '12 Nov 2026', type: 'image', size: '322 MB', tone: 'orange' },
  { id: 5, title: 'Student Innovation Expo', category: 'Student Affairs', date: '08 Nov 2026', type: 'video', size: '2.1 GB', tone: 'purple' },
]

const collections = [
  { name: 'Graduation Ceremony 2026', count: 1842, type: 'Academic', date: '28 Nov 2026', tone: 'gold' },
  { name: 'University Leadership', count: 964, type: 'Leadership', date: '24 Nov 2026', tone: 'blue' },
  { name: 'Research & Innovation', count: 1286, type: 'Research', date: '18 Nov 2026', tone: 'green' },
  { name: 'Community Engagement', count: 738, type: 'Community', date: '12 Nov 2026', tone: 'orange' },
  { name: 'Student Activities', count: 2194, type: 'Student Affairs', date: '08 Nov 2026', tone: 'purple' },
  { name: 'Conferences & Workshops', count: 1105, type: 'Academic', date: '02 Nov 2026', tone: 'blue' },
]

const navItems = [
  { label: 'Overview', icon: Home },
  { label: 'Media Library', icon: FolderOpen },
  { label: 'Collections', icon: Archive },
  { label: 'Uploads', icon: Upload },
  { label: 'Users & Roles', icon: Users },
  { label: 'AI Studio', icon: Image },
]

const uploadJobs = [
  { name: 'Graduation Ceremony', detail: '246 of 246 files', progress: 100, status: 'Completed', date: 'Today, 09:42' },
  { name: 'Vice Chancellor Address', detail: '1.8 GB uploaded', progress: 100, status: 'Completed', date: 'Yesterday, 16:18' },
  { name: 'Community Outreach 2026', detail: '38 of 52 files', progress: 73, status: 'Uploading', date: 'Today, 10:05' },
  { name: 'Research Symposium', detail: 'Retry required', progress: 42, status: 'Interrupted', date: '02 Dec 2026' },
]

const initialUsers = [
  { id: 1, name: 'Alex Kato', initials: 'AK', role: 'PR Administrator', email: 'alex.kato@mmu.ac.ug', status: 'Active', photo: '' },
  { id: 2, name: 'Sarah Nalubega', initials: 'SN', role: 'Media Contributor', email: 'sarah.n@mmu.ac.ug', status: 'Active', photo: '' },
  { id: 3, name: 'David Tumusiime', initials: 'DT', role: 'Department User', email: 'david.t@mmu.ac.ug', status: 'Active', photo: '' },
  { id: 4, name: 'Grace Amanya', initials: 'GA', role: 'Viewer', email: 'grace.a@mmu.ac.ug', status: 'Inactive', photo: '' },
]

function App() {
  const [active, setActive] = useState('Overview')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [uploadOpen, setUploadOpen] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [selected, setSelected] = useState<MediaItem | null>(null)
  const [users, setUsers] = useState(initialUsers)
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem('mmu_session') === 'active')
  const [loginUser, setLoginUser] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [passwordMessage, setPasswordMessage] = useState('')
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [loginOpen, setLoginOpen] = useState(false)
  const [addUserOpen, setAddUserOpen] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Media Contributor', photo: '' })
  const [installPrompt, setInstallPrompt] = useState<any>(null)
  const [installBanner, setInstallBanner] = useState(() => localStorage.getItem('mmu_install_dismissed') !== 'true' && localStorage.getItem('mmu_app_installed') !== 'true')

  const filtered = useMemo(() => {
    return media.filter((item) =>
      `${item.title} ${item.category}`.toLowerCase().includes(query.toLowerCase())
    )
  }, [query])

  const handleLogin = (event: FormEvent) => {
    event.preventDefault()
    const savedPassword = localStorage.getItem('mmu_admin_password') || '1234'
    if (loginUser.trim() === 'john256' && loginPassword === savedPassword) {
      localStorage.setItem('mmu_session', 'active')
      setAuthenticated(true)
      setLoginOpen(false)
      setLoginUser('')
      setLoginPassword('')
    } else {
      setLoginError('Invalid username or password.')
    }
  }

  const handlePasswordChange = () => {
    const savedPassword = localStorage.getItem('mmu_admin_password') || '1234'
    if (passwords.current !== savedPassword) {
      setPasswordMessage('The current password is incorrect.')
      return
    }
    if (passwords.next.length < 4) {
      setPasswordMessage('Use a password with at least 4 characters.')
      return
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordMessage('The new passwords do not match.')
      return
    }
    localStorage.setItem('mmu_admin_password', passwords.next)
    setPasswords({ current: '', next: '', confirm: '' })
    setPasswordMessage('Password changed successfully.')
  }

  const toggleUser = (id: number) => {
    setUsers((current) => current.map((user) => user.id === id ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' } : user))
  }

  const deleteUser = (id: number) => {
    setUsers((current) => current.filter((user) => user.id !== id))
  }

  const createUser = () => {
    if (!newUser.name.trim()) return
    const initials = newUser.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    setUsers((current) => [...current, { id: Date.now(), name: newUser.name.trim(), initials, role: newUser.role, email: newUser.email || `${newUser.name.toLowerCase().replace(/[^a-z]/g, '.')}@mmu.ac.ug`, status: 'Active', photo: newUser.photo }])
    setNewUser({ name: '', email: '', role: 'Media Contributor', photo: '' })
    setAddUserOpen(false)
  }

  const handlePhotoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setNewUser((current) => ({ ...current, photo: String(reader.result) }))
    reader.readAsDataURL(file)
  }

  const downloadReport = (format: 'csv' | 'print') => {
    if (format === 'csv') {
      const rows = [['MMU MediaVault Audit Report'], ['Generated', new Date().toLocaleString()], [], ['User', 'Role', 'Email', 'Status'], ...users.map((user) => [user.name, user.role, user.email, user.status]), [], ['Metric', 'Value'], ['Stored media', '12,849'], ['Collections', '48'], ['Active users', String(users.filter((user) => user.status === 'Active').length)], ['Storage used', '2.72 TB']]
      const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n')
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
      const link = document.createElement('a')
      link.href = url
      link.download = 'MMU-MediaVault-Audit-Report.csv'
      link.click()
      URL.revokeObjectURL(url)
      return
    }

    const printWindow = window.open('', '_blank', 'width=900,height=700')
    if (!printWindow) return
    printWindow.document.write(`<html><head><title>MMU MediaVault Management Report</title><style>body{font-family:Arial;padding:40px;color:#1b2a40}h1{color:#163b73}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{border:1px solid #d9e0e8;padding:10px;text-align:left;font-size:12px}th{background:#edf3fa}.meta{color:#777;font-size:12px}</style></head><body><h1>MMU MediaVault</h1><p class="meta">Management and Audit Report · ${new Date().toLocaleString()}</p><h3>Institutional Summary</h3><table><tr><th>Metric</th><th>Value</th></tr><tr><td>Stored media</td><td>12,849</td></tr><tr><td>Collections</td><td>48</td></tr><tr><td>Active users</td><td>${users.filter((user) => user.status === 'Active').length}</td></tr><tr><td>Storage used</td><td>2.72 TB</td></tr></table><h3>User Access Register</h3><table><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th></tr>${users.map((user) => `<tr><td>${user.name}</td><td>${user.role}</td><td>${user.email}</td><td>${user.status}</td></tr>`).join('')}</table></body></html>`)
    printWindow.document.close()
    printWindow.focus()
    printWindow.print()
  }

  useEffect(() => {
    const handleBeforeInstall = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const handleInstalled = () => {
      setInstallPrompt(null)
      setInstallBanner(false)
      localStorage.setItem('mmu_app_installed', 'true')
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const installApp = async () => {
    if (!installPrompt) {
      setInstallBanner(true)
      alert('Open this site in Chrome or Edge, then choose “Install app” from the browser menu.')
      return
    }
    await installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  const dismissInstall = () => {
    localStorage.setItem('mmu_install_dismissed', 'true')
    setInstallBanner(false)
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">MMU</div>
          <div><strong>MediaVault</strong><span>Mountains of the Moon University</span></div>
        </div>
        <button className="close-nav" onClick={() => setMobileNav(false)}><X size={20}/></button>

        <nav>
          <p className="nav-label">WORKSPACE</p>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={active === label ? 'active' : ''} onClick={() => { setActive(label); setMobileNav(false) }}>
              <Icon size={19} /><span>{label}</span>{label === 'Uploads' && <b>3</b>}
            </button>
          ))}
          <p className="nav-label second">MANAGEMENT</p>
          <button onClick={() => setActive('Analytics')} className={active === 'Analytics' ? 'active' : ''}><BarChart3 size={19}/><span>Analytics</span></button>
          <button onClick={() => setActive('Backup')} className={active === 'Backup' ? 'active' : ''}><HardDrive size={19}/><span>Backup & Recovery</span></button>
          <button onClick={() => setActive('Settings')} className={active === 'Settings' ? 'active' : ''}><Settings size={19}/><span>Settings</span></button>
        </nav>

        <div className="storage-card">
          <div className="storage-head"><span><Cloud size={16}/> Storage</span><strong>68%</strong></div>
          <div className="progress"><i /></div>
          <p>2.72 TB of 4 TB used</p>
        </div>

        <div className="profile">
          <div className="avatar">{authenticated ? 'JS' : 'GV'}</div>
          <div><strong>{authenticated ? 'John256' : 'Guest User'}</strong><span>{authenticated ? 'System Administrator' : 'Public access'}</span></div>
          {authenticated ? <button className="profile-logout" onClick={() => { localStorage.removeItem('mmu_session'); setAuthenticated(false) }} title="Sign out"><X size={16}/></button> : <button className="profile-logout" onClick={() => setLoginOpen(true)} title="Sign in"><UserRound size={16}/></button>}
        </div>
      </aside>

      {mobileNav && <div className="nav-overlay" onClick={() => setMobileNav(false)} />}

      <main>
        <header className="topbar">
          <button className="menu-btn" onClick={() => setMobileNav(true)}><Menu size={22}/></button>
          <div className="global-search"><Search size={18}/><input placeholder="Search media, events, people..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div>
          <div className="top-actions"><button className="icon-btn"><Bell size={19}/><i /></button><button className="help">Help</button>{authenticated ? <button className="top-account" onClick={() => { localStorage.removeItem('mmu_session'); setAuthenticated(false) }} title="Sign out"><span className="top-avatar">JS</span><span><strong>John256</strong><small>System Administrator</small></span></button> : <button className="signin-btn" onClick={() => setLoginOpen(true)}>Sign in</button>}</div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div><p className="eyebrow">INSTITUTIONAL ARCHIVE</p><h1>{active === 'Overview' ? 'Good morning, Alex' : active}</h1></div>
            <button className="primary-btn" onClick={() => setUploadOpen(true)}><Upload size={18}/> Upload media</button>
          </div>

          {active === 'Overview' ? (
            <>
              <div className="metrics">
                <article><div className="metric-icon blue"><Image size={21}/></div><div><span>Total media</span><strong>12,849</strong><small><b>+8.2%</b> this month</small></div></article>
                <article><div className="metric-icon gold"><FolderOpen size={21}/></div><div><span>Collections</span><strong>48</strong><small><b>+3</b> this month</small></div></article>
                <article><div className="metric-icon green"><ShieldCheck size={21}/></div><div><span>Backup health</span><strong>Healthy</strong><small><b>Last sync</b> 12 min ago</small></div></article>
                <article><div className="metric-icon purple"><Users size={21}/></div><div><span>Active users</span><strong>28</strong><small><b>6</b> online now</small></div></article>
              </div>

              <div className="section-heading">
                <div><h2>Recent media</h2><p>Latest additions to the institutional archive</p></div>
                <button className="text-btn" onClick={() => setActive('Media Library')}>View all <ChevronRight size={17}/></button>
              </div>

              <div className="media-grid">
                {filtered.slice(0, 5).map((item, index) => (
                  <article className="media-card" key={item.id} onClick={() => setSelected(item)}>
                    <div className={`thumbnail ${item.tone}`}>
                      {item.type === 'video' ? <button className="play"><Play size={18} fill="currentColor"/></button> : <div className="thumbnail-mark">MMU</div>}
                      <span className="type"><>{item.type === 'video' ? <Video size={12}/> : <Image size={12}/>} {item.type}</></span>
                      {index === 0 && <span className="featured">Featured</span>}
                    </div>
                    <div className="card-body"><h3>{item.title}</h3><p>{item.category} · {item.date}</p><div><span>{item.size}</span><button><MoreHorizontal size={17}/></button></div></div>
                  </article>
                ))}
              </div>

              <div className="bottom-grid">
                <section className="panel activity-panel">
                  <div className="panel-head"><div><h2>Storage overview</h2><p>Usage across media types</p></div><button>Last 30 days <ChevronDown size={15}/></button></div>
                  <div className="chart">
                    {[54,68,48,72,58,84,66,76,62,88,70,92].map((height, i) => <div key={i}><i style={{height: `${height}%`}} /><span /></div>)}
                  </div>
                  <div className="chart-labels"><span>Dec 01</span><span>Dec 08</span><span>Dec 15</span><span>Dec 22</span><span>Dec 29</span></div>
                </section>

                <section className="panel activity-panel">
                  <div className="panel-head"><div><h2>Recent activity</h2><p>Latest system actions</p></div><button className="text-btn">View all</button></div>
                  <div className="activity-list">
                    <div><span className="activity-icon upload"><Upload size={16}/></span><p><strong>Sarah uploaded</strong> 24 files to <b>Graduation 2026</b><small>12 minutes ago</small></p></div>
                    <div><span className="activity-icon download"><Download size={16}/></span><p><strong>David downloaded</strong> Community Outreach.mp4<small>38 minutes ago</small></p></div>
                    <div><span className="activity-icon security"><ShieldCheck size={16}/></span><p><strong>Backup completed</strong> successfully<small>1 hour ago</small></p></div>
                  </div>
                </section>
              </div>
            </>
          ) : active === 'Media Library' ? (
            <section className="library-section">
              <div className="library-toolbar">
                <div className="library-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search in library" /></div>
                <button className="filter-btn"><SlidersHorizontal size={16}/> Filters</button>
                <div className="view-toggle"><button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}><Grid2X2 size={16}/></button><button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}><LayoutGrid size={16}/></button></div>
              </div>
              {view === 'grid' ? (
                <div className="media-grid library-grid">{filtered.map((item) => <article className="media-card" key={item.id} onClick={() => setSelected(item)}><div className={`thumbnail ${item.tone}`}><div className="thumbnail-mark">MMU</div><span className="type">{item.type}</span></div><div className="card-body"><h3>{item.title}</h3><p>{item.category} · {item.date}</p></div></article>)}</div>
              ) : (
                <div className="table"><div className="table-head"><span>Name</span><span>Category</span><span>Date</span><span>Size</span><span /></div>{filtered.map((item) => <div className="table-row" key={item.id}><span><i className={item.tone}/>{item.title}</span><span>{item.category}</span><span>{item.date}</span><span>{item.size}</span><button><MoreHorizontal size={16}/></button></div>)}</div>
              )}
            </section>
          ) : active === 'Collections' ? (
            <section className="prototype-page">
              <div className="collection-tools"><div className="library-search"><Search size={17}/><input placeholder="Search collections" /></div><button className="secondary-btn"><Plus size={16}/> New collection</button></div>
              <div className="collection-grid">
                {collections.map((collection) => <article className="collection-card" key={collection.name}><div className={`collection-cover ${collection.tone}`}><div className="collection-stack"><i/><i/><i/></div><span>{collection.type}</span></div><div className="collection-info"><h3>{collection.name}</h3><p>{collection.count.toLocaleString()} media items</p><div><span>Updated {collection.date}</span><button><MoreHorizontal size={16}/></button></div></div></article>)}
              </div>
            </section>
          ) : active === 'Uploads' ? (
            <section className="prototype-page">
              <div className="upload-summary"><article><span>Uploading now</span><strong>1</strong><small>38 files remaining</small></article><article><span>Completed today</span><strong>246</strong><small>Across 3 collections</small></article><article><span>Storage received</span><strong>4.8 GB</strong><small>+12% from yesterday</small></article></div>
              <div className="panel job-panel"><div className="panel-head"><div><h2>Upload activity</h2><p>Recent transfer queue</p></div><button className="secondary-btn" onClick={() => setUploadOpen(true)}><Upload size={15}/> Add files</button></div>
                <div className="job-list">{uploadJobs.map((job) => <div className="job-row" key={job.name}><div className="job-icon"><FileText size={17}/></div><div className="job-main"><div><strong>{job.name}</strong><span className={`status ${job.status.toLowerCase()}`}>{job.status}</span></div><p>{job.detail} · {job.date}</p><div className="job-progress"><i style={{width: `${job.progress}%`}} /></div></div><button><MoreHorizontal size={16}/></button></div>)}</div>
              </div>
            </section>
          ) : active === 'Users & Roles' ? (
            <section className="prototype-page">
              <div className="page-tools"><div className="library-search"><Search size={17}/><input placeholder="Search users" /></div><button className="primary-btn" onClick={() => setAddUserOpen(true)}><Plus size={16}/> Add user</button></div>
              <div className="panel users-panel"><div className="user-table-head"><span>User</span><span>Email</span><span>Role</span><span>Status</span><span>Administration</span></div>{users.map((user) => <div className="user-row user-row-actions" key={user.email}><span>{user.photo ? <img className="avatar-photo" src={user.photo} alt={user.name}/> : <i className="avatar-small">{user.initials}</i>}<b>{user.name}</b></span><span>{user.email}</span><span><button className="role-btn">{user.role}<ChevronDown size={13}/></button></span><span><i className={`status-dot ${user.status.toLowerCase()}`} />{user.status}</span><span className="account-actions"><button className={`account-toggle ${user.status === 'Active' ? 'suspend' : 'activate'}`} onClick={() => toggleUser(user.id)}>{user.status === 'Active' ? 'Deactivate' : 'Activate'}</button>{user.role !== 'System Administrator' && <button className="account-delete" onClick={() => deleteUser(user.id)}>Delete</button>}</span></div>)}</div>
              <div className="role-cards"><article><strong>System Administrator</strong><p>Full system configuration, users, permissions and technical operations.</p><span>3 users</span></article><article><strong>PR Administrator</strong><p>Manage PR media, collections, metadata and approved access.</p><span>5 users</span></article><article><strong>Media Contributor</strong><p>Upload and describe media for assigned university collections.</p><span>12 users</span></article></div>
            </section>
          ) : active === 'AI Studio' ? (
            <section className="prototype-page">
              <div className="ai-layout"><aside className="ai-tools panel"><h2>AI editing tools</h2><button className="ai-tool active"><Image size={17}/><span><strong>Photo enhancement</strong><small>Correct light, colour and clarity</small></span></button><button className="ai-tool"><Video size={17}/><span><strong>Video highlights</strong><small>Detect moments and create clips</small></span></button><button className="ai-tool"><FileText size={17}/><span><strong>Auto captions</strong><small>Generate subtitles and metadata</small></span></button><button className="ai-tool"><Search size={17}/><span><strong>Content check</strong><small>Review policy-sensitive content</small></span></button></aside>
              <div className="ai-editor panel"><div className="ai-editor-head"><div><p>SELECTED MEDIA</p><h2>Graduation Ceremony 2026</h2></div><div><button className="secondary-btn">Reset</button><button className="primary-btn">Export edit</button></div></div><div className="ai-canvas"><div className="canvas-mark">MMU</div><div className="ai-highlight">AI subject detected</div></div><div className="ai-timeline"><div className="timeline-controls"><button>−</button><strong>00:18 / 02:44</strong><button>+</button></div><div className="timeline-track"><i/><b/><b/><b/><b/></div></div></div>
              <aside className="ai-settings panel"><h2>Adjustments</h2><label>Enhancement<select><option>Balanced</option><option>Natural</option><option>High impact</option></select></label><label>Brightness <input type="range" defaultValue="58" /></label><label>Colour <input type="range" defaultValue="66" /></label><label>Sharpness <input type="range" defaultValue="72" /></label><div className="ai-toggle"><span><strong>Remove background noise</strong><small>For audio and video</small></span><button className="switch on"><i/></button></div><div className="ai-toggle"><span><strong>Generate captions</strong><small>English with institutional terms</small></span><button className="switch on"><i/></button></div><button className="secondary-btn full ai-process">Apply AI edits</button></aside></div>
            </section>
          ) : active === 'Analytics' ? (
            <section className="prototype-page">
              <div className="analytics-grid"><div className="panel analytics-chart"><div className="panel-head"><div><h2>Media uploads</h2><p>Files added by month</p></div><button>2026 <ChevronDown size={14}/></button></div><div className="bar-chart"><div><i style={{height:'42%'}}/><span>Jan</span></div><div><i style={{height:'55%'}}/><span>Feb</span></div><div><i style={{height:'48%'}}/><span>Mar</span></div><div><i style={{height:'68%'}}/><span>Apr</span></div><div><i style={{height:'62%'}}/><span>May</span></div><div><i style={{height:'78%'}}/><span>Jun</span></div><div><i style={{height:'72%'}}/><span>Jul</span></div><div><i style={{height:'86%'}}/><span>Aug</span></div><div><i style={{height:'76%'}}/><span>Sep</span></div><div><i style={{height:'91%'}}/><span>Oct</span></div><div><i style={{height:'84%'}}/><span>Nov</span></div><div><i style={{height:'95%'}}/><span>Dec</span></div></div></div><div className="panel type-breakdown"><h2>Media type distribution</h2><div className="donut"><span><strong>12.8k</strong><small>Total files</small></span></div><div className="legend"><p><i className="blue-dot"/>Photos <strong>68%</strong></p><p><i className="gold-dot"/>Videos <strong>19%</strong></p><p><i className="green-dot"/>Documents <strong>13%</strong></p></div></div></div>
              <div className="bottom-grid"><section className="panel"><div className="panel-head"><div><h2>Top collections</h2><p>By media items</p></div></div>{collections.slice(0,4).map((c,i)=><div className="rank-row" key={c.name}><span>{i+1}</span><b>{c.name}</b><strong>{c.count.toLocaleString()}</strong></div>)}</section><section className="panel"><div className="panel-head"><div><h2>System adoption</h2><p>User activity this month</p></div></div><div className="adoption"><div><strong>28</strong><span>Active users</span></div><div><strong>146</strong><span>Uploads</span></div><div><strong>1,284</strong><span>Downloads</span></div></div></section></div>

              <div className="report-toolbar"><div><p>AUDIT & MANAGEMENT REPORTS</p><h2>Prepare university reports</h2></div><div><button className="secondary-btn" onClick={() => downloadReport('print')}><Download size={15}/> PDF / Print</button><button className="primary-btn" onClick={() => downloadReport('csv')}><Download size={15}/> Download CSV</button></div></div>
            </section>
          ) : active === 'Backup' ? (
            <section className="prototype-page">
              <div className="backup-banner"><div className="backup-status"><ShieldCheck size={28}/></div><div><p>BACKUP STATUS</p><h2>All systems protected</h2><span>Last successful backup completed 12 minutes ago</span></div><button className="primary-btn"><HardDrive size={16}/> Run backup now</button></div>
              <div className="backup-grid"><section className="panel"><h2>Storage destinations</h2><div className="destination"><div className="dest-icon"><HardDrive size={19}/></div><div><strong>MMU Primary Storage</strong><p>University data centre · 2.72 TB used</p></div><span className="healthy">Healthy</span></div><div className="destination"><div className="dest-icon gold-bg"><Archive size={19}/></div><div><strong>Independent Local Backup</strong><p>Separate backup unit · 2.68 TB synchronized</p></div><span className="healthy">Healthy</span></div><div className="destination"><div className="dest-icon blue-bg"><Cloud size={19}/></div><div><strong>Off-site Cloud Archive</strong><p>Encrypted replica · 2.71 TB synchronized</p></div><span className="healthy">Healthy</span></div></section><section className="panel"><h2>Recovery readiness</h2><div className="readiness"><span><b>Last restoration test</b>28 Nov 2026</span><strong>Passed</strong></div><div className="readiness"><span><b>Integrity verification</b>All files verified</span><strong>100%</strong></div><div className="readiness"><span><b>Recovery point objective</b>Daily backup</span><strong>24 hrs</strong></div><button className="secondary-btn full">Schedule restoration test</button></section></div>
            </section>
          ) : (
            <section className="prototype-page">
              <div className="settings-layout">
                <nav className="settings-nav"><button className="active">General</button><button>Security</button><button>Notifications</button><button>Metadata</button><button>Retention policy</button></nav>
                <div className="panel settings-panel">
                  <div className="panel-head"><div><h2>General settings</h2><p>Institutional archive configuration</p></div></div>
                  <label className="settings-field"><span>Institution name</span><input defaultValue="Mountains of the Moon University" /></label>
                  <label className="settings-field"><span>System name</span><input defaultValue="MMU MediaVault" /></label>
                  <label className="settings-field"><span>Default media category</span><select defaultValue="Public relations"><option>Public relations</option><option>Academic events</option><option>Administration</option></select></label>
                  <div className="password-panel">
                    <h3>Administrator password</h3>
                    <div className="password-grid">
                      <label>Current password<input type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} /></label>
                      <label>New password<input type="password" value={passwords.next} onChange={(e) => setPasswords({ ...passwords, next: e.target.value })} /></label>
                      <label>Confirm password<input type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} /></label>
                    </div>
                    {passwordMessage && <p className="password-message">{passwordMessage}</p>}
                    <button className="secondary-btn" onClick={handlePasswordChange}>Change password</button>
                  </div>
                </div>
              </div>
            </section>
          )}
        </section>
      </main>

      {uploadOpen && (
        <div className="modal-backdrop" onMouseDown={() => setUploadOpen(false)}>
          <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal-head"><div><p>NEW MEDIA</p><h2>Upload files</h2></div><button onClick={() => setUploadOpen(false)}><X size={20}/></button></div>
            <label className="dropzone"><Upload size={28}/><strong>Drop files here or <span>browse</span></strong><small>Images, videos, PDFs and documents · up to 10 GB</small><input type="file" multiple /></label>
            <div className="form-row"><label>Collection<select><option>Graduation Ceremony 2026</option><option>Public Relations</option><option>Community Engagement</option></select></label><label>Category<select><option>Graduation ceremonies</option><option>Academic events</option><option>Leadership</option></select></label></div>
            <label className="full-label">Title<input placeholder="Enter a descriptive title" /></label>
            <div className="modal-actions"><button className="cancel" onClick={() => setUploadOpen(false)}>Cancel</button><button className="primary-btn" onClick={() => setUploadOpen(false)}><Upload size={17}/> Start upload</button></div>
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop" onMouseDown={() => setSelected(null)}>
          <div className="preview-modal" onMouseDown={(e) => e.stopPropagation()}><button className="preview-close" onClick={() => setSelected(null)}><X size={20}/></button><div className={`preview-art ${selected.tone}`}><div className="preview-mark">MMU</div></div><div className="preview-info"><p>{selected.category}</p><h2>{selected.title}</h2><div className="metadata"><span><b>Date</b>{selected.date}</span><span><b>Size</b>{selected.size}</span><span><b>Uploaded by</b>Alex Kato</span></div><button className="primary-btn"><Download size={17}/> Download</button></div></div>
        </div>
      )}

      {loginOpen && (
        <div className="modal-backdrop" onMouseDown={() => setLoginOpen(false)}>
          <form className="modal login-modal" onSubmit={handleLogin} onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal-head"><div><p>SYSTEM ADMINISTRATION</p><h2>Sign in to MMU MediaVault</h2></div><button type="button" onClick={() => setLoginOpen(false)}><X size={20}/></button></div>
            <label className="full-label">Username<input value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder="Enter username" autoComplete="username" /></label>
            <label className="full-label">Password<input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Enter password" autoComplete="current-password" /></label>
            {loginError && <p className="login-error">{loginError}</p>}
            <div className="modal-actions"><button type="button" className="cancel" onClick={() => setLoginOpen(false)}>Cancel</button><button type="submit" className="primary-btn">Sign in</button></div>
          </form>
        </div>
      )}

      {addUserOpen && (
        <div className="modal-backdrop" onMouseDown={() => setAddUserOpen(false)}>
          <div className="modal account-modal" onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal-head"><div><p>NEW ACCOUNT</p><h2>Create authorised user</h2></div><button onClick={() => setAddUserOpen(false)}><X size={20}/></button></div>
            <label className="photo-upload"><input type="file" accept="image/*" onChange={handlePhotoUpload}/>{newUser.photo ? <img src={newUser.photo} alt="Profile preview"/> : <span><UserRound size={24}/><strong>Upload photo</strong></span>}</label>
            <div className="form-row"><label>Full name<input value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} placeholder="e.g. Jane Ainomugisha" /></label><label>Email address<input type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} placeholder="name@mmu.ac.ug" /></label></div>
            <label className="full-label">Account role<select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}><option>Media Contributor</option><option>Department User</option><option>PR Administrator</option><option>Viewer</option></select></label>
            <div className="modal-actions"><button className="cancel" onClick={() => setAddUserOpen(false)}>Cancel</button><button className="primary-btn" onClick={createUser}>Create account</button></div>
          </div>
        </div>
      )}

      {installBanner && (
        <div className="install-banner"><div className="install-icon"><Download size={21}/></div><div className="install-content"><strong>Download MMU MediaVault</strong><p>Install the app for faster access and an app-like experience.</p></div><button className="primary-btn" onClick={installApp}>Install app</button><button className="install-close" onClick={dismissInstall} aria-label="Dismiss"><X size={17}/></button></div>
      )}
    </div>
  )
}

export default App
