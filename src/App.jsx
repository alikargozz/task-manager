import { useEffect, useMemo, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import Dashboard from './pages/Dashboard.jsx'

const STORAGE_KEY = 'task-manager-tasks'
const starterTasks = [
  { id: 'sample-1', title: 'Proje gereksinimlerini belirle', description: 'Uygulamanın temel özelliklerini ve ekranlarını planla.', status: 'completed', createdAt: new Date().toISOString() },
  { id: 'sample-2', title: 'Arayüz tasarımını tamamla', description: 'Görev listesi ve ekleme formunu hazırla.', status: 'inProgress', createdAt: new Date().toISOString() },
  { id: 'sample-3', title: 'Projeyi GitHub’a yükle', description: 'Kodları public bir GitHub deposunda paylaş.', status: 'pending', createdAt: new Date().toISOString() },
]

function readTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === null ? starterTasks : JSON.parse(saved)
  } catch {
    return starterTasks
  }
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks)
  const [editingTask, setEditingTask] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((task) => task.status === 'completed').length,
    inProgress: tasks.filter((task) => task.status === 'inProgress').length,
  }), [tasks])

  function saveTask(formData) {
    if (editingTask) {
      setTasks((current) => current.map((task) => task.id === editingTask.id ? { ...task, ...formData } : task))
      setEditingTask(null)
    } else {
      setTasks((current) => [{ id: crypto.randomUUID(), ...formData, createdAt: new Date().toISOString() }, ...current])
    }
  }

  function deleteTask(id) {
    if (!window.confirm('Bu görevi silmek istediğine emin misin?')) return
    setTasks((current) => current.filter((task) => task.id !== id))
    if (editingTask?.id === id) setEditingTask(null)
  }

  return (
    <div className="app-shell">
      <header className="topbar"><div className="container app-container"><a className="brand" href="#top"><span className="brand-icon"><i className="bi bi-check2-square" /></span>Task<span>Flow</span></a><span className="topbar-note">Görevlerini düzenle, hedeflerine ulaş.</span></div></header>
      <main id="top" className="container app-container main-content">
        <div className="welcome-row"><div><p className="eyebrow">KİŞİSEL ÇALIŞMA ALANIN</p><h1>Görev Yönetim Sistemi</h1><p className="welcome-text">Bugün neler başaracağını planlamaya hazır mısın?</p></div><div className="today-chip"><i className="bi bi-calendar-event me-2" />{new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</div></div>
        <section className="stats-grid" aria-label="Görev istatistikleri">
          <div className="stat-card"><span className="stat-icon icon-total"><i className="bi bi-list-task" /></span><div><p>Toplam Görev</p><strong>{stats.total}</strong></div></div>
          <div className="stat-card"><span className="stat-icon icon-progress"><i className="bi bi-hourglass-split" /></span><div><p>Devam Eden</p><strong>{stats.inProgress}</strong></div></div>
          <div className="stat-card"><span className="stat-icon icon-done"><i className="bi bi-check-circle" /></span><div><p>Tamamlanan</p><strong>{stats.completed}</strong></div></div>
        </section>
        <div className="content-grid">
          <section className="panel form-panel"><div className="panel-heading"><div><h2>{editingTask ? 'Görevi Düzenle' : 'Yeni Görev Oluştur'}</h2><p>{editingTask ? 'Görev bilgilerini güncelle.' : 'Yapılacaklar listene yeni bir görev ekle.'}</p></div><span className="heading-icon"><i className="bi bi-plus-lg" /></span></div><TaskForm onSave={saveTask} editingTask={editingTask} onCancel={() => setEditingTask(null)} /></section>
          <Dashboard tasks={tasks} filter={filter} onFilterChange={setFilter} onEdit={setEditingTask} onDelete={deleteTask} />
        </div>
        <footer className="footer">TaskFlow <span>•</span> React ve LocalStorage ile geliştirilmiştir.</footer>
      </main>
    </div>
  )
}
