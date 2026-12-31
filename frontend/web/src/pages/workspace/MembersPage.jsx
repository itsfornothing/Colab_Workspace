import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, UserPlus, MoreHorizontal, Shield, UserX } from 'lucide-react';
import api from '@/lib/axiosClient';
import { getApiErrorMessage } from '@/lib/apiError';
import { useAuth } from '@/hooks/useAuth';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Dropdown from '@/components/ui/Dropdown';
import Skeleton from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

const ROLE_BADGE = {
  owner: 'warning',
  admin: 'primary',
  member: 'default',
  guest: 'default',
};

function getMemberUserId(member) {
  return member?.user_id ?? member?.user?.id ?? null;
}

function getMemberName(member) {
  return (
    member?.full_name ||
    member?.user?.full_name ||
    member?.email ||
    member?.user?.email ||
    member?.username ||
    member?.user?.username ||
    'Unknown member'
  );
}

export default function MembersPage() {
  const { workspaceId } = useParams();
  const { user: currentUser } = useAuth();
  const qc = useQueryClient();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const {
    data: members = [],
    isLoading,
    isError: membersError,
    error: membersQueryError,
    refetch: refetchMembers,
  } = useQuery({
    queryKey: ['members', workspaceId],
    queryFn: async () => {
      const { data } = await api.get(`/api/workspaces/${workspaceId}/members/`);
      return Array.isArray(data) ? data : data?.results || [];
    },
  });

  const inviteMutation = useMutation({
    mutationFn: (email) =>
      api.post('/api/invitations/', {
        email: email.trim(),
        role: 'member',
        workspace_id: workspaceId,
      }),
    onSuccess: () => {
      toast.success('Invitation sent');
      setInviteOpen(false);
      setInviteEmail('');
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to send invitation')),
  });

  const removeMutation = useMutation({
    mutationFn: (membershipId) => api.delete(`/api/memberships/${membershipId}/`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['members', workspaceId] });
      toast.success('Member removed');
    },
    onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to remove member')),
  });

  const roleChangeMutation = useMutation({
    mutationFn: ({ membershipId, role }) =>
      api.patch(`/api/memberships/${membershipId}/`, { role }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['members', workspaceId] }),
    onError: (err) => toast.error(getApiErrorMessage(err, 'Failed to update role')),
  });

  const currentMembership = members.find(
    (member) => String(getMemberUserId(member)) === String(currentUser?.id),
  );
  const isAdmin = currentMembership?.role === 'admin' || currentMembership?.role === 'owner';

  return (
    <div className="max-w-3xl mx-auto p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-h1">Members</h1>
          <p className="text-sm text-[var(--color-text-hint)] mt-0.5">
            {membersError
              ? 'Unable to load members'
              : `${members.length} member${members.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        {isAdmin && (
          <Button onClick={() => setInviteOpen(true)} size="sm">
            <UserPlus size={16} className="mr-1.5" /> Invite
          </Button>
        )}
      </div>

      <div className="bg-bg-elevated rounded-xl border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
        {isLoading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 p-4">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-40" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          ))
        ) : membersError ? (
          <div className="py-16 px-6 text-center text-[var(--color-text-hint)]" role="alert">
            <AlertCircle size={36} className="mx-auto mb-3 text-danger opacity-70" />
            <p className="font-medium text-[var(--color-text-heading)]">Failed to load members</p>
            <p className="text-sm mt-1">
              {getApiErrorMessage(membersQueryError, 'Please try again.')}
            </p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => refetchMembers()}>
              Retry
            </Button>
          </div>
        ) : (
          members.map((member) => {
            const memberUserId = getMemberUserId(member);
            const isCurrentUser = String(memberUserId) === String(currentUser?.id);
            const memberName = isCurrentUser
              ? currentUser?.full_name || currentUser?.email || currentUser?.username || getMemberName(member)
              : getMemberName(member);
            const memberEmail = isCurrentUser
              ? currentUser?.email || ''
              : member.email || member.user?.email || '';
            const showMemberEmail = memberEmail && memberEmail !== memberName;
            const avatarUrl = isCurrentUser
              ? currentUser?.avatar_url || member.avatar_url || member.user?.avatar_url || null
              : member.avatar_url || member.user?.avatar_url || null;

            return (
              <div key={member.id ?? memberUserId} className="flex items-center gap-3 p-4">
                <Avatar src={avatarUrl} name={memberName} size="md" status="online" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-[var(--color-text-heading)] truncate">{memberName}</p>
                    <Badge variant={ROLE_BADGE[member.role] || 'default'}>{member.role}</Badge>
                  </div>
                  {showMemberEmail && (
                    <p className="text-xs text-[var(--color-text-hint)] truncate">{memberEmail}</p>
                  )}
                </div>
                {isAdmin && !isCurrentUser && member.role !== 'owner' && (
                  <Dropdown
                    align="right"
                    trigger={
                      <button
                        aria-label={`Actions for ${memberName}`}
                        className="p-1.5 rounded-lg hover:bg-bg-panel text-[var(--color-text-hint)]"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                    }
                    items={[
                      {
                        icon: Shield,
                        label: member.role === 'admin' ? 'Remove admin' : 'Make admin',
                        onClick: () => roleChangeMutation.mutate({
                          membershipId: member.id,
                          role: member.role === 'admin' ? 'member' : 'admin',
                        }),
                      },
                      { divider: true },
                      {
                        icon: UserX,
                        label: 'Remove from workspace',
                        danger: true,
                        onClick: () => removeMutation.mutate(member.id),
                      },
                    ]}
                  />
                )}
              </div>
            );
          })
        )}
      </div>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Member">
        <div className="space-y-4">
          <Input
            label="Email address"
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="colleague@example.com"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && inviteEmail && inviteMutation.mutate(inviteEmail)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button
              onClick={() => inviteMutation.mutate(inviteEmail)}
              disabled={!inviteEmail || inviteMutation.isPending}
              loading={inviteMutation.isPending}
            >
              Send Invite
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
