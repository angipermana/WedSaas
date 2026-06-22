import { createClient } from "@/utils/supabase/server";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  PlusCircle, Edit2, ExternalLink, Eye,
  Mail, Clock, CheckCircle2, AlertCircle, Search, Filter
} from "lucide-react";

// ── Status Badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; class: string; icon: React.ElementType }> = {
    PUBLISHED: {
      label: "Published",
      class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
      icon: CheckCircle2,
    },
    DRAFT: {
      label: "Draft",
      class: "text-amber-400 bg-amber-400/10 border-amber-400/20",
      icon: Clock,
    },
    ARCHIVED: {
      label: "Archived",
      class: "text-white/30 bg-white/5 border-white/10",
      icon: AlertCircle,
    },
  };

  const c = config[status] ?? config["DRAFT"];
  const Icon = c.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.class}`}>
      <Icon className="w-3 h-3" />
      {c.label}
    </span>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mb-5">
        <Mail className="w-7 h-7 text-indigo-400" />
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">No invitations yet</h3>
      <p className="text-white/40 text-sm mb-6 max-w-xs">
        Create your first digital wedding invitation and share it with your guests.
      </p>
      <Link href="/builder">
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 transition-all duration-300">
          <PlusCircle className="w-4 h-4" />
          Create Your First Invitation
        </button>
      </Link>
    </div>
  );
}

// ── Mock Data (fallback when Supabase has no records) ─────────────────────────
const mockInvitations = [
  {
    id: "1",
    title: "Pernikahan Angi & Putri",
    slug: "angi-putri",
    status: "PUBLISHED",
    views: 1204,
    rsvp_count: 145,
    created_at: "2024-12-01T08:00:00Z",
  },
  {
    id: "2",
    title: "Pernikahan Budi & Sari",
    slug: "budi-sari",
    status: "DRAFT",
    views: 0,
    rsvp_count: 0,
    created_at: "2024-12-15T10:30:00Z",
  },
];

// ── Main Page ─────────────────────────────────────────────────────────────────
export default async function InvitationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: supabaseInvitations } = await supabase
    .from("invitations")
    .select("*")
    .eq("user_id", user?.id ?? "")
    .order("created_at", { ascending: false });

  // Use real data if available, fall back to mock
  const invitations = (supabaseInvitations && supabaseInvitations.length > 0)
    ? supabaseInvitations
    : mockInvitations;

  return (
    <div className="space-y-6 max-w-7xl">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">My Invitations</h1>
          <p className="text-white/40 mt-1 text-sm">Manage and track all your digital wedding invitations.</p>
        </div>
        <Link href="/builder">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5">
            <PlusCircle className="w-4 h-4" />
            Create Invitation
          </button>
        </Link>
      </div>

      {/* ── Search & Filter Bar ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Search invitations..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/30 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white/50 hover:text-white text-sm border border-white/[0.08] hover:bg-white/[0.04] transition-all">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      {/* ── Table ──────────────────────────────────────────────────────────── */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {invitations.length === 0 ? (
          <EmptyState />
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]" style={{ background: "rgba(255,255,255,0.02)" }}>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Invitation</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">URL Slug</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Views</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">RSVP</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider">Created</th>
                <th className="px-6 py-4 text-white/40 font-medium text-xs uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {invitations.map((inv: any) => (
                <tr key={inv.id} className="hover:bg-white/[0.02] transition-colors group">

                  {/* Title */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-indigo-400" />
                      </div>
                      <span className="text-white font-medium">{inv.title}</span>
                    </div>
                  </td>

                  {/* Slug */}
                  <td className="px-6 py-4">
                    <code className="text-indigo-300 text-xs bg-indigo-500/10 border border-indigo-500/20 px-2 py-1 rounded-md">
                      /{inv.slug}
                    </code>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <StatusBadge status={inv.status} />
                  </td>

                  {/* Views */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-white/60">
                      <Eye className="w-3.5 h-3.5" />
                      <span className="text-sm">{(inv.views ?? 0).toLocaleString()}</span>
                    </div>
                  </td>

                  {/* RSVP */}
                  <td className="px-6 py-4 text-white/60 text-sm">
                    {(inv.rsvp_count ?? 0).toLocaleString()}
                  </td>

                  {/* Created At */}
                  <td className="px-6 py-4 text-white/40 text-sm">
                    {new Date(inv.created_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link href={`/builder/${inv.id}`}>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white/60 hover:text-white text-xs border border-white/10 hover:bg-white/[0.06] transition-all">
                          <Edit2 className="w-3 h-3" />
                          Edit
                        </button>
                      </Link>
                      <Link href={`/invite/${inv.slug}`} target="_blank">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-indigo-300 hover:text-indigo-200 text-xs border border-indigo-500/30 hover:bg-indigo-500/10 transition-all">
                          <ExternalLink className="w-3 h-3" />
                          Preview
                        </button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Table Footer */}
        {invitations.length > 0 && (
          <div className="px-6 py-4 border-t border-white/[0.06] flex items-center justify-between"
               style={{ background: "rgba(255,255,255,0.01)" }}>
            <p className="text-white/30 text-xs">{invitations.length} invitation{invitations.length > 1 ? "s" : ""} total</p>
            <p className="text-white/30 text-xs">Showing all</p>
          </div>
        )}
      </div>

    </div>
  );
}
