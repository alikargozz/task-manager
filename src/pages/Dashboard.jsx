import TaskItem from '../components/TaskItem.jsx'

export default function Dashboard({ tasks, filter, onFilterChange, onEdit, onDelete }) {
  const filteredTasks = filter === 'all' ? tasks : tasks.filter((task) => task.status === filter)
  const filters = [
    { value: 'all', label: 'Tümü' },
    { value: 'pending', label: 'Bekliyor' },
    { value: 'inProgress', label: 'Devam Ediyor' },
    { value: 'completed', label: 'Tamamlandı' },
  ]

  return (
    <section className="panel tasks-panel">
      <div className="panel-heading">
        <div><h2>Görevlerim</h2><p>Görevlerini takip et ve ilerlemeni gör.</p></div>
        <span className="task-count">{filteredTasks.length} görev</span>
      </div>
      <div className="filter-list" role="group" aria-label="Görevleri filtrele">
        {filters.map((item) => <button key={item.value} className={`filter-btn ${filter === item.value ? 'active' : ''}`} onClick={() => onFilterChange(item.value)}>{item.label}</button>)}
      </div>
      <div className="task-list">
        {filteredTasks.length ? filteredTasks.map((task) => <TaskItem key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />) : (
          <div className="empty-state"><i className="bi bi-clipboard-check" /><h3>Burada henüz görev yok</h3><p>Yeni bir görev ekleyerek başlayabilirsin.</p></div>
        )}
      </div>
    </section>
  )
}
