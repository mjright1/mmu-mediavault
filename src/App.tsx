import { useMemo, useState } from 'react'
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

const navItems = [
  { label: 'Overview', icon: Home },
  { label: 'Media Library', icon: FolderOpen },
  { label: 'Collections', icon: Archive },
  { label: 'Uploads', icon: Upload },
  { label: 'Users & Roles', icon: Users },
]

function App() {
  const [active, setActive] = useState('Overview')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [uploadOpen, setUploadOpen] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [selected, setSelected] = useState<MediaItem | null>(null)

  const filtered = useMemo(() => {
    return media.filter((item) =>
      `${item.title} ${item.category}`.toLowerCase().includes(query.toLowerCase())
    )
  }, [query])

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
          <div className="avatar">AK</div>
          <div><strong>Alex Kato</strong><span>PR Administrator</span></div>
          <MoreHorizontal size={18}/>
        </div>
      </aside>

      {mobileNav && <div className="nav-overlay" onClick={() => setMobileNav(false)} />}

      <main>
        <header className="topbar">
          <button className="menu-btn" onClick={() => setMobileNav(true)}><Menu size={22}/></button>
          <div className="global-search"><Search size={18}/><input placeholder="Search media, events, people..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div>
          <div className="top-actions"><button className="icon-btn"><Bell size={19}/><i /></button><button className="help">Help</button></div>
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
          ) : (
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
    </div>
  )
}

export default App
