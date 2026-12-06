import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaBell, FaBook, FaBullhorn, FaCalendarAlt, FaChevronRight, FaCloudUploadAlt,
  FaGraduationCap, FaMapMarkerAlt, FaNewspaper, FaSignOutAlt, FaUserCircle,
  FaBars, FaTimes, FaDownload, FaSearch, FaCog, FaEye, FaWhatsapp,
} from 'react-icons/fa';
import api, { getAnnouncements, getNews, getLectureNotes, getPastQuestions, getProfile, uploadProfileImage, updateProfile, uploadDocument } from '../api';
import { useToast } from '../components/ToastContext';
import './Dashboard.css';

const navItems = [
  { id: 'overview', label: 'Overview', icon: FaGraduationCap },
  { id: 'news', label: 'News', icon: FaNewspaper },
  { id: 'announcements', label: 'Announcements', icon: FaBullhorn },
  { id: 'notes', label: 'Lecture Notes', icon: FaBook },
  { id: 'questions', label: 'Past Questions', icon: FaCalendarAlt },
  { id: 'map', label: 'Campus Map', icon: FaMapMarkerAlt },
  { id: 'profile', label: 'Profile', icon: FaUserCircle },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { showSuccess, showError, showInfo } = useToast();
  const [active, setActive] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [profileForm, setProfileForm] = useState({ name: '', department: '', year: '' });
  const [news, setNews] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [notes, setNotes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [search, setSearch] = useState('');
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);
  const documentRef = useRef(null);

  useEffect(() => {
    if (!localStorage.getItem('jwt')) {
      navigate('/login', { replace: true });
      return;
    }
    const load = async () => {
      setLoading(true);
      const [profileResult, newsResult, announcementResult, notesResult, questionsResult] = await Promise.allSettled([
        getProfile(), getNews(), getAnnouncements(), getLectureNotes(), getPastQuestions(),
      ]);

      if (profileResult.status === 'fulfilled') {
        const user = profileResult.value.user;
        setProfile(user);
        setProfileForm({ name: user.name || '', department: user.department || '', year: user.year || '' });
      }
      if (newsResult.status === 'fulfilled') setNews(newsResult.value.news || newsResult.value || []);
      if (announcementResult.status === 'fulfilled') setAnnouncements(Array.isArray(announcementResult.value) ? announcementResult.value : []);
      if (notesResult.status === 'fulfilled') setNotes(notesResult.value.pdfs || notesResult.value || []);
      if (questionsResult.status === 'fulfilled') setQuestions(questionsResult.value.questions || questionsResult.value || []);
      setLoading(false);
    };
    load();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('jwt');
    showInfo('You have been signed out');
    navigate('/', { replace: true });
  };

  const selectSection = (id) => {
    setActive(id);
    setMobileMenu(false);
  };

  const handleImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append('profile_image', file);
      const data = await uploadProfileImage(formData);
      setProfile((current) => ({ ...current, profile_image: data.imageUrl }));
      showSuccess(data.message || 'Profile image uploaded successfully');
    } catch (error) {
      showError(error.response?.data?.error || 'Could not upload profile image');
    } finally {
      event.target.value = '';
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    try {
      const data = await updateProfile(profileForm);
      setProfile((current) => ({ ...current, ...profileForm }));
      showSuccess(data.message || 'Profile updated successfully');
    } catch (error) {
      showError(error.response?.data?.error || 'Could not update profile');
    }
  };

  const visibleNews = news.filter((item) => `${item.title} ${item.category} ${item.content}`.toLowerCase().includes(search.toLowerCase()));

  const handleDocumentUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
    formData.append('department', profile?.department || 'General');
    formData.append('level', profile?.year ? `${profile.year}00` : 'All levels');
    formData.append('uploadedBy', profile?.name || 'Student');

    setUploading(true);
    try {
      const data = await uploadDocument(formData);
      setNotes((current) => [data.document, ...current]);
      showSuccess(data.message || 'Document uploaded successfully');
    } catch (error) {
      showError(error.response?.data?.error || 'Could not upload document');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const getFileUrl = (fileName) => fileName
    ? `${api.defaults.baseURL.replace('/api', '')}/uploads/${fileName}`
    : '';

  const downloadFile = (fileName) => {
    const url = getFileUrl(fileName);
    if (!url) return showError('This file is not available yet');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderOverview = () => (
    <>
      <div className="dash-welcome">
        <div>
          <span>STUDENT DASHBOARD</span>
          <h1>Welcome back, {profile?.name?.split(' ')[0] || 'Student'}.</h1>
          <p>Here is what is happening across your academic community today.</p>
        </div>
        <div className="welcome-date"><FaCalendarAlt /><span>{new Date().toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' })}</span></div>
      </div>

      <div className="stats-grid">
        <button className="stat-card" onClick={() => selectSection('news')}><span className="stat-icon mint"><FaNewspaper /></span><div><strong>{news.length}</strong><small>Latest news</small></div><FaChevronRight /></button>
        <button className="stat-card" onClick={() => selectSection('announcements')}><span className="stat-icon amber"><FaBullhorn /></span><div><strong>{announcements.length}</strong><small>Announcements</small></div><FaChevronRight /></button>
        <button className="stat-card" onClick={() => selectSection('notes')}><span className="stat-icon blue"><FaBook /></span><div><strong>{notes.length}</strong><small>Lecture notes</small></div><FaChevronRight /></button>
        <button className="stat-card" onClick={() => selectSection('questions')}><span className="stat-icon purple"><FaCalendarAlt /></span><div><strong>{questions.length}</strong><small>Past questions</small></div><FaChevronRight /></button>
      </div>

      <div className="dashboard-grid">
        <section className="content-panel wide">
          <div className="panel-heading"><div><span>LATEST UPDATES</span><h2>Campus News</h2></div><button onClick={() => selectSection('news')}>View all</button></div>
          {loading ? <div className="skeleton-list" /> : visibleNews.slice(0, 3).map((item) => (
            <article className="news-row" key={item.id || item.title}>
              <div className="news-date"><strong>{item.created_at ? new Date(item.created_at).getDate() : '—'}</strong><small>{item.created_at ? new Date(item.created_at).toLocaleString('en-NG', { month: 'short' }) : 'NEW'}</small></div>
              <div><span className="content-tag">{item.category || 'University'}</span><h3>{item.title}</h3><p>{item.content}</p></div>
            </article>
          ))}
          {!loading && visibleNews.length === 0 && <div className="empty-state">No campus news is available yet.</div>}
        </section>

        <section className="content-panel">
          <div className="panel-heading"><div><span>NOTICE BOARD</span><h2>Announcements</h2></div></div>
          {loading ? <div className="skeleton-list" /> : announcements.slice(0, 5).map((item) => (
            <article className="announcement-row" key={item.id || item.content}><span /><div><h3>{item.title || 'Campus update'}</h3><p>{item.content}</p></div></article>
          ))}
          {!loading && announcements.length === 0 && <div className="empty-state">No announcements right now.</div>}
        </section>
      </div>
    </>
  );

  const renderResourceList = (type) => {
    const isNotes = type === 'notes';
    const items = isNotes ? notes : questions;
    const title = isNotes ? 'Lecture Notes' : 'Past Questions';
    const subtitle = isNotes ? 'Download course materials shared with your department.' : 'Browse and download previous examination materials.';
    return (
      <section className="resource-page">
        <div className="page-heading">
          <div><span>ACADEMIC RESOURCES</span><h1>{title}</h1><p>{subtitle}</p></div>
          <div className="resource-actions">
            <div className="resource-search"><FaSearch /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search resources" /></div>
            {isNotes && (
              <>
                <button className="upload-document-button" type="button" onClick={() => documentRef.current?.click()} disabled={uploading}>
                  <FaCloudUploadAlt /> {uploading ? 'Uploading...' : 'Upload document'}
                </button>
                <input ref={documentRef} type="file" accept=".pdf,.doc,.docx,.txt,.ppt,.pptx,.zip" onChange={handleDocumentUpload} hidden />
              </>
            )}
          </div>
        </div>
        <div className="resource-table">
          <div className="resource-table-head"><span>Title</span><span>Department</span><span>Level</span><span>Action</span></div>
          {items.filter((item) => `${item.title} ${item.department} ${item.level} ${item.semester}`.toLowerCase().includes(search.toLowerCase())).map((item) => (
            <article className="resource-row" key={item.id || item.title}>
              <div className="resource-title"><span><FaBook /></span><div><strong>{item.title}</strong><small>{item.semester || 'General'}</small></div></div>
              <span>{item.department || 'All departments'}</span><span>{item.level || '—'}</span>
              <div className="resource-actions-inline">
                <button type="button" onClick={() => item.file_path ? setPreview({ title: item.title, url: getFileUrl(item.file_path), name: item.original_name || item.title }) : showError('This file is not available yet')}><FaEye /> Preview</button>
                <button type="button" onClick={() => downloadFile(item.file_path)}><FaDownload /> Download</button>
              </div>
            </article>
          ))}
          {items.length === 0 && <div className="empty-state">No resources have been published yet.</div>}
        </div>
      </section>
    );
  };

  const renderMap = () => (
    <section className="map-page">
      <div className="page-heading"><div><span>CAMPUS GUIDE</span><h1>Explore Northwest University</h1><p>Locate offices, faculties and important campus destinations.</p></div></div>
      <div className="campus-layout">
        <aside className="campus-list"><h2>Popular locations</h2>
          {['Main Administrative Block', 'Senate Building', 'Central Library', 'Computer Science Department', 'Student Affairs Office'].map((place, index) => (
            <button key={place} onClick={() => showInfo(`Opening ${place} in Google Maps`)}><span>{index + 1}</span><div><strong>{place}</strong><small>Northwest University Kano</small></div><FaChevronRight /></button>
          ))}
        </aside>
        <div className="campus-map"><iframe title="Northwest University Kano campus map" src="https://www.google.com/maps?q=Northwest+University+Kano+Nigeria&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </div>
    </section>
  );

  const renderProfile = () => (
    <section className="profile-page">
      <div className="page-heading"><div><span>ACCOUNT</span><h1>My Profile</h1><p>Manage your personal details and profile image.</p></div></div>
      <div className="profile-layout">
        <aside className="profile-card">
          <div className="profile-avatar">{profile?.profile_image ? <img src={profile.profile_image} alt={profile.name || 'Student'} /> : <span>{profile?.name?.charAt(0)?.toUpperCase() || 'S'}</span>}</div>
          <h2>{profile?.name || 'Student'}</h2><p>{profile?.email}</p>
          <button className="upload-button" onClick={() => fileRef.current?.click()}><FaCloudUploadAlt /> Upload image</button>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/gif,image/webp" onChange={handleImage} hidden />
          <small>PNG, JPG or WebP up to 5 MB</small>
        </aside>
        <form className="profile-form" onSubmit={saveProfile}><h2>Personal information</h2>
          <div className="profile-fields"><label>Full name<input value={profileForm.name} onChange={(e) => setProfileForm((c) => ({ ...c, name: e.target.value }))} required /></label>
          <label>Email address<input value={profile?.email || ''} disabled /></label>
          <label>Department<input value={profileForm.department} onChange={(e) => setProfileForm((c) => ({ ...c, department: e.target.value }))} /></label>
          <label>Year of study<select value={profileForm.year} onChange={(e) => setProfileForm((c) => ({ ...c, year: e.target.value }))}><option value="">Select year</option><option value="1">Year 1</option><option value="2">Year 2</option><option value="3">Year 3</option><option value="4">Year 4</option><option value="5">Year 5</option></select></label></div>
          <button type="submit" className="save-profile">Save changes</button>
        </form>
      </div>
    </section>
  );

  const activeContent = active === 'overview' ? renderOverview() : active === 'news' ? (
    <section className="resource-page"><div className="page-heading"><div><span>CAMPUS UPDATES</span><h1>Latest News</h1><p>Read the latest stories and announcements from the university.</p></div></div><div className="news-page-grid">{visibleNews.map((item) => <article className="news-card" key={item.id || item.title}><span className="content-tag">{item.category || 'University'}</span><h2>{item.title}</h2><p>{item.content}</p><small>{item.created_at ? new Date(item.created_at).toLocaleDateString() : ''}</small></article>)}</div></section>
  ) : active === 'announcements' ? (
    <section className="resource-page"><div className="page-heading"><div><span>NOTICE BOARD</span><h1>Announcements</h1><p>Important notices and academic updates.</p></div></div><div className="announcement-list">{announcements.map((item) => <article key={item.id || item.content}><span className="announcement-bell"><FaBell /></span><div><h2>{item.title || 'Campus update'}</h2><p>{item.content}</p></div></article>)}</div></section>
  ) : active === 'notes' ? renderResourceList('notes') : active === 'questions' ? renderResourceList('questions') : active === 'map' ? renderMap() : renderProfile();

  return (
    <div className="dashboard-shell">
      <aside className={`dashboard-sidebar ${mobileMenu ? 'is-open' : ''}`}>
        <div className="dashboard-brand"><span><FaGraduationCap /></span><strong>EduGuide</strong><button onClick={() => setMobileMenu(false)}><FaTimes /></button></div>
        <nav>{navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => selectSection(item.id)}><Icon /><span>{item.label}</span></button>; })}</nav>
        <div className="sidebar-bottom"><button onClick={() => selectSection('profile')}><FaCog /><span>Settings</span></button><button className="logout-button" onClick={logout}><FaSignOutAlt /><span>Log out</span></button></div>
      </aside>
      {mobileMenu && <button className="sidebar-overlay" aria-label="Close menu" onClick={() => setMobileMenu(false)} />}
      <main className="dashboard-main">
        <header className="dashboard-topbar"><button className="mobile-menu" onClick={() => setMobileMenu(true)}><FaBars /></button><div className="topbar-search"><FaSearch /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search anything" /></div><div className="topbar-actions"><button aria-label="Notifications"><FaBell /><span /></button><button className="topbar-profile" onClick={() => selectSection('profile')}><span>{profile?.profile_image ? <img src={profile.profile_image} alt="" /> : profile?.name?.charAt(0)?.toUpperCase() || 'S'}</span><div><strong>{profile?.name || 'Student'}</strong><small>Student</small></div></button></div></header>
        <div className="dashboard-content">{activeContent}</div>
      </main>

      {preview && (
        <div className="file-preview-overlay" role="dialog" aria-modal="true" aria-label={`Preview ${preview.title}`} onMouseDown={(event) => event.target === event.currentTarget && setPreview(null)}>
          <div className="file-preview-modal">
            <header><div><span>DOCUMENT PREVIEW</span><h2>{preview.title}</h2></div><button type="button" onClick={() => setPreview(null)} aria-label="Close preview"><FaTimes /></button></header>
            <div className="file-preview-body">
              {preview.url.toLowerCase().endsWith('.pdf')
                ? <iframe src={`${preview.url}#toolbar=1&navpanes=0`} title={preview.title} />
                : <div className="preview-fallback"><FaBook /><h3>{preview.name}</h3><p>This document type can be downloaded and opened in your preferred app.</p><button type="button" onClick={() => window.open(preview.url, '_blank', 'noopener,noreferrer')}><FaDownload /> Open document</button></div>}
            </div>
          </div>
        </div>
      )}

      <a className="whatsapp-float" href="https://wa.me/2347060913899?text=Hello%20UniGuide%20Admin%2C%20I%20would%20like%20to%20ask%20about%20UniGuide." target="_blank" rel="noopener noreferrer" aria-label="Contact UniGuide admin on WhatsApp"><FaWhatsapp /><span>Chat with admin</span></a>
    </div>
  );
};

export default Dashboard;
