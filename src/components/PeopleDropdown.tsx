import React, { useEffect, useState } from 'react';
import type { User } from '../services/UserService';
import { getUsers } from '../services/UserService';

type Props = {
  onSelect?: (user: User | null) => void;
  defaultUserId?: number | null;
  label?: string;
};

const PeopleDropdown: React.FC<Props> = ({
  onSelect,
  defaultUserId = null,
  label = 'Select a person',
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(defaultUserId ?? null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getUsers();
        if (!mounted) return;
        setUsers(res.data.slice(0, 10));
        if (defaultUserId == null && res.data.length) {
          setSelectedId(res.data[0].id);
        }
      } catch (err: any) {
        console.error('Failed to load users', err);
        setError(err?.message ?? 'Failed to load users');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [defaultUserId]);

  useEffect(() => {
    const u = users.find((x) => x.id === selectedId) ?? null;
    onSelect?.(u);
  }, [selectedId, users, onSelect]);

  if (loading) {
    return (
      <div className="small text-muted d-flex align-items-center">
        <div className="spinner-border spinner-border-sm me-2" role="status" />
        Loading people…
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">Error loading people: {error}</div>;
  }

  return (
    <div>
      <label className="form-label">{label}</label>
      <select
        className="form-select"
        value={selectedId ?? ''}
        onChange={(e) => setSelectedId(e.target.value ? Number(e.target.value) : null)}
      >
        <option value="">-- choose a person --</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
            {u.email ? ` (${u.email})` : ''}
          </option>
        ))}
      </select>

      {selectedId && (
        <div className="card mt-3">
          <div className="card-body">
            <h6 className="card-title mb-1">{users.find((x) => x.id === selectedId)?.name}</h6>
            <p className="card-text small mb-1">
              <strong>Email:</strong> {users.find((x) => x.id === selectedId)?.email ?? '-'}
            </p>
            <p className="card-text small mb-0">
              <strong>Phone:</strong> {users.find((x) => x.id === selectedId)?.phone ?? '-'}
            </p>
            <p className="card-text small mb-0">
              <strong>Company:</strong>{' '}
              {users.find((x) => x.id === selectedId)?.company?.name ?? '-'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PeopleDropdown;
