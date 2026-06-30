import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiGet, apiDelete } from '../../utils/api';
import Table from '../../components/Table';
import Input from '../../components/Input';
import Dropdown from '../../components/Dropdown';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import { Users, Eye, Edit2, Trash2, ShieldAlert } from 'lucide-react';
import { toast } from 'react-toastify';

export const UserManagement = () => {
  const { updateUserStatus } = useAuth();
  const [usersList, setUsersList] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [viewingUser, setViewingUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);

  // Load users from backend API
  const loadUsers = async () => {
    try {
      const data = await apiGet('/users');
      setUsersList(data);
    } catch (err) {
      toast.error(err.message || 'Failed to load users.');
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSuspendToggle = async (user) => {
    try {
      const isSuspended = !user.suspended;
      await updateUserStatus(user.id, { suspended: isSuspended });
      toast.success(`User ${user.name} has been ${isSuspended ? 'Suspended 🚫' : 'Restored ✅'}`);
      loadUsers();
    } catch (err) {
      toast.error(err.message || 'Failed to update user.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user profile? This action is permanent.')) {
      try {
        await apiDelete(`/users/${userId}`);
        toast.success('User deleted successfully.');
        loadUsers();
      } catch (err) {
        toast.error(err.message || 'Failed to delete user.');
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;

    try {
      await updateUserStatus(editingUser.id, {
        name: editingUser.name,
        uid: editingUser.uid,
        role: editingUser.role,
      });
      toast.success('Player profile updated.');
      setEditingUser(null);
      loadUsers();
    } catch (err) {
      toast.error(err.message || 'Failed to update profile.');
    }
  };

  // Filtering
  const filteredUsers = usersList.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.mobile.includes(search) ||
    u.uid.includes(search)
  );

  // Pagination
  const totalItems = filteredUsers.length;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            User Profile Database
          </h2>
          <p className="text-xs text-gaming-gray uppercase tracking-wider">
            Review registered players, roles, active match bans, and dashboard credentials
          </p>
        </div>

        <SearchBar
          value={search}
          onChange={(val) => { setSearch(val); setCurrentPage(1); }}
          placeholder="Search users..."
        />
      </div>

      {/* Users table */}
      {filteredUsers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No Users Registered"
          description="There are no users found matching your credentials search parameters."
        />
      ) : (
        <div className="space-y-4">
          <Table headers={['Avatar', 'Name', 'Mobile', 'UID', 'Role', 'Status', 'Actions']}>
            {currentUsers.map((u) => (
              <tr key={u.id} className="hover:bg-white/5 transition-colors duration-150">
                <td className="px-6 py-4">
                  <img
                    src={u.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${u.name}`}
                    alt={u.name}
                    className="h-8 w-8 rounded-full border border-white/5 bg-gaming-black p-0.5"
                  />
                </td>
                <td className="px-6 py-4 font-bold text-white uppercase truncate max-w-[120px]">{u.name}</td>
                <td className="px-6 py-4 font-mono text-xs">{u.mobile}</td>
                <td className="px-6 py-4 font-mono text-xs text-gaming-neonCyan font-bold">{u.uid}</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                    u.role === 'admin' 
                      ? 'bg-gaming-gold/10 border-gaming-gold/30 text-gaming-gold' 
                      : 'bg-white/5 border-white/10 text-gaming-gray'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                    u.suspended 
                      ? 'bg-red-500/10 border border-red-500/20 text-red-400' 
                      : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                  }`}>
                    {u.suspended ? 'Suspended' : 'Active'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => setViewingUser(u)}
                      className="text-gaming-gray hover:text-white transition-colors"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => setEditingUser({ ...u })}
                      className="text-gaming-gray hover:text-gaming-neonPurple transition-colors"
                      title="Edit Profile"
                    >
                      <Edit2 size={15} />
                    </button>
                    <button
                      onClick={() => handleSuspendToggle(u)}
                      className={`${u.suspended ? 'text-emerald-400 hover:text-emerald-500' : 'text-amber-500 hover:text-amber-600'} transition-colors`}
                      title={u.suspended ? 'Unsuspend' : 'Suspend'}
                    >
                      <ShieldAlert size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteUser(u.id)}
                      className="text-gaming-gray hover:text-red-500 transition-colors"
                      title="Delete User"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>

          <Pagination
            currentPage={currentPage}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* View User details Modal */}
      <Modal
        isOpen={!!viewingUser}
        onClose={() => setViewingUser(null)}
        title="Player Credentials Summary"
      >
        {viewingUser && (
          <div className="space-y-4 text-xs text-gaming-lightGray">
            <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-2">
              <img
                src={viewingUser.avatar}
                alt={viewingUser.name}
                className="h-16 w-16 rounded-full border border-white/10 p-0.5 bg-gaming-black"
              />
              <div>
                <h4 className="text-base font-bold text-white uppercase">{viewingUser.name}</h4>
                <span className="text-[10px] bg-white/5 border border-white/10 px-2.5 py-0.5 rounded text-gaming-gray font-mono mt-1 inline-block">
                  UID: {viewingUser.uid}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gaming-gray uppercase font-semibold">Mobile:</span>
                <span className="text-white font-mono">{viewingUser.mobile}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gaming-gray uppercase font-semibold">Gender:</span>
                <span className="text-white">{viewingUser.gender || 'N/A'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gaming-gray uppercase font-semibold">User Role:</span>
                <span className="text-white uppercase font-bold">{viewingUser.role}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gaming-gray uppercase font-semibold">Match Status:</span>
                <span className="text-white font-bold">{viewingUser.suspended ? '❌ Banned' : '✅ Active'}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit User details Modal */}
      <Modal
        isOpen={!!editingUser}
        onClose={() => setEditingUser(null)}
        title={`Edit ${editingUser?.name}`}
      >
        {editingUser && (
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <Input
              label="Full Name"
              value={editingUser.name}
              onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
              required
            />

            <Input
              label="Free Fire UID"
              value={editingUser.uid}
              onChange={(e) => setEditingUser({ ...editingUser, uid: e.target.value })}
              required
            />

            <Dropdown
              label="Account Role"
              options={['user', 'admin']}
              value={editingUser.role}
              onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
            />

            <div className="flex justify-end gap-2 pt-2 border-t border-white/5">
              <Button type="button" variant="secondary" onClick={() => setEditingUser(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Profile
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default UserManagement;
