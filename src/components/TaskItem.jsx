const statusInfo = {
  pending: { label: 'Bekliyor', className: 'status-pending' },
  inProgress: { label: 'Devam Ediyor', className: 'status-progress' },
  completed: { label: 'Tamamlandı', className: 'status-completed' },
}

export default function TaskItem({ task, onEdit, onDelete }) {
  const status = statusInfo[task.status] || statusInfo.pending
  return (
    <article className="task-item">
      <div className="task-main">
        <div className="d-flex align-items-start justify-content-between gap-3">
          <div className="min-w-0">
            <h3 className={`task-title ${task.status === 'completed' ? 'is-completed' : ''}`}>{task.title}</h3>
            <p className="task-description">{task.description || 'Açıklama eklenmemiş.'}</p>
          </div>
          <span className={`status-badge ${status.className}`}>{status.label}</span>
        </div>
        <div className="task-footer">
          <span><i className="bi bi-calendar3 me-2" />{new Date(task.createdAt).toLocaleDateString('tr-TR')}</span>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-secondary" onClick={() => onEdit(task)} aria-label="Görevi düzenle"><i className="bi bi-pencil me-1" />Düzenle</button>
            <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task.id)} aria-label="Görevi sil"><i className="bi bi-trash me-1" />Sil</button>
          </div>
        </div>
      </div>
    </article>
  )
}
