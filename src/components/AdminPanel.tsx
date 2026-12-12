import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Crown,
  Loader2,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { ManagedUserRecord, SubscriptionTier } from '../utils/accessControl';

interface AdminPanelProps {
  authToken: string;
  adminEmail: string;
}

export function AdminPanel({ authToken, adminEmail }: AdminPanelProps) {
  const [users, setUsers] = useState<ManagedUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [clientEmail, setClientEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = (await res.json()) as { users?: ManagedUserRecord[]; error?: string };
      if (!res.ok || !data.users) {
        throw new Error(data.error || 'Impossible de charger les comptes utilisateurs.');
      }
      setUsers(data.users);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau inattendue.');
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSetUserTier = async (targetEmail: string, tier: SubscriptionTier) => {
    const cleanEmail = targetEmail.trim();
    if (!cleanEmail) {
      setError("Veuillez saisir l'email d'un client.");
      return;
    }

    setSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch('/api/admin/set-user-tier', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ email: cleanEmail, tier }),
      });
      const data = (await res.json()) as { users?: ManagedUserRecord[]; error?: string };
      if (!res.ok || !data.users) {
        throw new Error(data.error || "Impossible de modifier l'abonnement.");
      }
      setUsers(data.users);
      setClientEmail('');
      const label = tier === 'vip' ? 'VIP Doctorat' : tier === 'premium' ? 'Premium' : 'Gratuit';
      setNotice(`Le compte ${cleanEmail.toLowerCase()} est maintenant en offre ${label}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau inattendue.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="admin-heading" className="space-y-6">
      <div className="border-b border-slate-200 pb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-800 flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Compte Admin Propriétaire · {adminEmail}</span>
          </p>
          <h1 id="admin-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Panneau Admin — Validation des comptes clients
          </h1>
        </div>

        <button
          type="button"
          onClick={loadUsers}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Actualiser</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
        >
          <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-950"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{notice}</p>
        </div>
      )}

      {/* Formulaire de déblocage manuel par email */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900">
            Valider ou débloquer un utilisateur par Email
          </h2>
          <p className="text-sm text-slate-600">
            Tapez l&apos;email d&apos;un client ayant demandé la validation ou payé sur WhatsApp puis cliquez sur <strong>Passer Premium</strong> ou <strong>Passer VIP</strong>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            placeholder="email.client@gmail.com"
            aria-label="Email du client à valider"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />
          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSetUserTier(clientEmail, 'premium')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <UserCheck className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Passer Premium</span>
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSetUserTier(clientEmail, 'vip')}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <Crown className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>Passer VIP</span>
          </button>
        </div>
      </div>

      {/* Liste des utilisateurs & demandes de validation */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Demandes de validation &amp; clients ({users.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-8 text-sm text-slate-600">Chargement des comptes...</div>
        ) : users.length === 0 ? (
          <div className="p-8 text-sm text-slate-600">
            Aucune demande enregistrée pour le moment. Utilisez le champ ci-dessus pour activer un email client.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {users.map((record) => (
              <div
                key={record.email}
                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {record.email}
                  </p>
                  <p className="text-xs text-slate-500">
                    Offre actuelle :{' '}
                    <span className="font-semibold text-slate-800 uppercase">
                      {record.tier === 'gratuit' ? 'En attente / Gratuit' : record.tier}
                    </span>
                    {record.requestedAt ? ' · Demande reçue' : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={submitting || record.tier === 'premium'}
                    onClick={() => handleSetUserTier(record.email, 'premium')}
                    className="rounded-md bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-40 cursor-pointer"
                  >
                    Passer Premium
                  </button>
                  <button
                    type="button"
                    disabled={submitting || record.tier === 'vip'}
                    onClick={() => handleSetUserTier(record.email, 'vip')}
                    className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                  >
                    Passer VIP
                  </button>
                  <button
                    type="button"
                    disabled={submitting || record.tier === 'gratuit'}
                    onClick={() => handleSetUserTier(record.email, 'gratuit')}
                    className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    Gratuit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
