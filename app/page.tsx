'use client'
import { useState, useEffect } from 'react'

type Cliente = {
  id: number
  nombre: string
  empresa: string
  telefono: string
  email: string
}

export default function Clientes() {
useEffect(() => {
  const data = localStorage.getItem('clientes')
  if (data) {
    setClientes(JSON.parse(data))
  }
}, [])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [busqueda, setBusqueda] = useState('')
  const [mostrarModal, setMostrarModal] = useState(false)
  const [editandoId, setEditandoId] = useState<number | null>(null)

  const [form, setForm] = useState<Omit<Cliente, 'id'>>({
    nombre: '',
    empresa: '',
    telefono: '',
    email: '',
  })

  const abrirNuevo = () => {
    setForm({ nombre: '', empresa: '', telefono: '', email: '' })
    setEditandoId(null)
    setMostrarModal(true)
  }

  const editarCliente = (c: Cliente) => {
    setForm({
      nombre: c.nombre,
      empresa: c.empresa,
      telefono: c.telefono,
      email: c.email,
    })
    setEditandoId(c.id)
    setMostrarModal(true)
  }

  const guardarCliente = () => {
    if (!form.nombre) return

    if (editandoId) {
      setClientes(clientes.map(c =>
        c.id === editandoId ? { id: editandoId, ...form } : c
      ))
    } else {
      setClientes([...clientes, { id: Date.now(), ...form }])
    }

    setMostrarModal(false)
  }

  const eliminarCliente = (id: number) => {
    if (confirm('¿Eliminar este cliente?')) {
      setClientes(clientes.filter(c => c.id !== id))
    }
  }

  const filtrados = clientes.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.empresa.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <>
      {/* HEADER */}
      <div className="page-header">
        <h2>Clientes</h2>
        <button className="primary" onClick={abrirNuevo}>Nuevo cliente</button>
      </div>

      {/* BUSCADOR */}
      <input
        className="search"
        placeholder="Buscar cliente..."
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
      />

      {/* TABLA */}
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Empresa</th>
              <th>Teléfono</th>
              <th>Email</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map(c => (
              <tr key={c.id}>
                <td>{c.nombre}</td>
                <td>{c.empresa}</td>
                <td>{c.telefono}</td>
                <td>{c.email}</td>
                <td className="actions">
                  <button className="edit" onClick={() => editarCliente(c)}>✏️</button>
                  <button className="delete" onClick={() => eliminarCliente(c.id)}>🗑️</button>
                </td>
              </tr>
            ))}
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: 20 }}>
                  Sin clientes
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {mostrarModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>{editandoId ? 'Editar cliente' : 'Nuevo cliente'}</h3>

            <input
              placeholder="Nombre"
              value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })}
            />
            <input
              placeholder="Empresa"
              value={form.empresa}
              onChange={e => setForm({ ...form, empresa: e.target.value })}
            />
            <input
              placeholder="Teléfono"
              value={form.telefono}
              onChange={e => setForm({ ...form, telefono: e.target.value })}
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />

            <div className="modal-actions">
              <button onClick={() => setMostrarModal(false)}>Cancelar</button>
              <button className="primary" onClick={guardarCliente}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
