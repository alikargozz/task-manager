import { useEffect, useState } from 'react'

const emptyForm = { title: '', description: '', status: 'pending' }

export default function TaskForm({ onSave, editingTask, onCancel }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    setForm(editingTask ? {
      title: editingTask.title,
      description: editingTask.description,
      status: editingTask.status,
    } : emptyForm)
  }, [editingTask])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.title.trim()) return
    onSave({ ...form, title: form.title.trim(), description: form.description.trim() })
    setForm(emptyForm)
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="mb-3">
        <label className="form-label" htmlFor="task-title">Görev başlığı</label>
        <input id="task-title" className="form-control" name="title" value={form.title} onChange={handleChange} placeholder="Örn. Proje sunumunu hazırla" required maxLength={70} />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="task-description">Açıklama</label>
        <textarea id="task-description" className="form-control" name="description" value={form.description} onChange={handleChange} rows="3" placeholder="Görev hakkında kısa bir açıklama..." maxLength={240} />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="task-status">Durum</label>
        <select id="task-status" className="form-select" name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Bekliyor</option>
          <option value="inProgress">Devam Ediyor</option>
          <option value="completed">Tamamlandı</option>
        </select>
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary flex-grow-1" type="submit"><i className="bi bi-check2 me-2" />{editingTask ? 'Değişiklikleri Kaydet' : 'Görev Ekle'}</button>
        {editingTask && <button className="btn btn-light" type="button" onClick={onCancel}>İptal</button>}
      </div>
    </form>
  )
}
