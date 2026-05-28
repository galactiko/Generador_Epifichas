"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({ username: "", email: "", password: "", is_staff: false, is_active: true });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    const token = localStorage.getItem("access_token");
    try {
      const res = await fetch("/backend-api/users/", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (!res.ok) {
        if (res.status === 403) throw new Error("Acceso denegado. No eres administrador.");
        throw new Error("Error obteniendo usuarios");
      }
      const data = await res.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const token = localStorage.getItem("access_token");

    const payload = { ...form };
    // If not creating and password is empty, don't send it to backend to avoid override
    if (editingId && !payload.password) {
      delete (payload as any).password;
    }

    try {
      const res = await fetch(`/backend-api/users/${editingId ? `${editingId}/` : ""}`, {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error(editingId ? "Error al actualizar usuario." : "Error al crear usuario.");
      
      setSuccess(editingId ? "Usuario actualizado correctamente" : "Usuario creado correctamente");
      handleCancelEdit();
      fetchUsers();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleEditClick = (user: any) => {
    setEditingId(user.id);
    setForm({
      username: user.username,
      email: user.email || "",
      password: "", // Always start with empty password on edit
      is_staff: user.is_staff,
      is_active: user.is_active
    });
    setSuccess("");
    setError("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ username: "", email: "", password: "", is_staff: false, is_active: true });
    setError("");
  };

  useEffect(() => {
    if (error && error.includes("denegado")) {
      router.push("/dashboard");
    }
  }, [error, router]);

  if (error && error.includes("denegado")) {
    return null;
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-4 border-b border-gray-100 dark:border-gray-700 pb-2">
          {editingId ? "Editar Usuario" : "Crear Nuevo Usuario"}
        </h3>
        {success && <div className="mb-4 text-green-700 dark:text-green-300 bg-green-50 dark:bg-green-900/30 p-3 rounded-lg text-sm">{success}</div>}
        {error && <div className="mb-4 text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/30 p-3 rounded-lg text-sm">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Usuario</label>
              <input required type="text" value={form.username} onChange={e => setForm({...form, username: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Correo Electrónico</label>
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Contraseña {editingId && <span className="text-xs text-gray-500 dark:text-gray-400 font-normal">(Opcional, dejar vacío para no cambiar)</span>}</label>
              <input required={!editingId} type="password" placeholder={editingId ? "********" : ""} value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            </div>
          </div>
          <div className="flex items-center space-x-6 mt-4">
            <div className="flex items-center">
              <input type="checkbox" id="is_staff" checked={form.is_staff} onChange={e => setForm({...form, is_staff: e.target.checked})} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700" />
              <label htmlFor="is_staff" className="ml-2 block text-sm text-gray-900 dark:text-gray-200">
                Rol Administrador
              </label>
            </div>
            {editingId && (
              <div className="flex items-center">
                <input type="checkbox" id="is_active" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700" />
                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900 dark:text-gray-200">
                  Usuario Activo
                </label>
              </div>
            )}
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            {editingId && (
              <button type="button" onClick={handleCancelEdit} className="px-5 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 font-medium transition-colors">
                Cancelar
              </button>
            )}
            <button type="submit" className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-sm transition-colors">
              {editingId ? "Guardar Cambios" : "Crear Usuario"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">Usuarios Registrados</h3>
        </div>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Usuario</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Rol</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Activo</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              <tr><td colSpan={5} className="px-6 py-4 text-center">Cargando...</td></tr>
            ) : users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{user.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">{user.username}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.is_staff 
                    ? <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 text-xs rounded-full">Admin</span>
                    : <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 text-xs rounded-full">Regular</span>}
                </td>
                <td className="px-6 py-4 text-sm">
                  {user.is_active ? <span className="text-green-600 dark:text-green-400 font-medium">Sí</span> : <span className="text-red-500 dark:text-red-400 font-medium">No</span>}
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button 
                    onClick={() => handleEditClick(user)}
                    className="text-indigo-600 hover:text-indigo-900 mx-2"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
