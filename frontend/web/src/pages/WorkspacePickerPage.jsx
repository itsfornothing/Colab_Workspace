import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Users, AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import toast from 'react-hot-toast';
import api from '@/lib/axiosClient';
import { getApiErrorMessage } from '@/lib/apiError';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';

const EMPTY_WORKSPACES = [];

export default function WorkspacePickerPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setWorkspaces, setCurrentWorkspace } = useWorkspaceStore();
  
  // Modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [workspaceName, setWorkspaceName] = useState('');
  const [workspaceDescription, setWorkspaceDescription] = useState('');
  const [validationError, setValidationError] = useState('');

  // Fetch workspaces
  const {
    data: workspaces = EMPTY_WORKSPACES,
    isLoading,
    isError: workspacesError,
    error: workspacesQueryError,
    refetch: refetchWorkspaces,
    isFetching: isRefetchingWorkspaces,
  } = useQuery({
    queryKey: ['workspaces'],
    queryFn: async () => {
      const { data } = await api.get('/api/workspaces/list/');
      return data;
    },
    retry: 2,
  });

  useEffect(() => {
    if (workspaces !== EMPTY_WORKSPACES) {
      setWorkspaces(workspaces);
    }
  }, [workspaces, setWorkspaces]);

  // Switch workspace mutation
  const switchWorkspaceMutation = useMutation({
    mutationFn: async (workspaceId) => {
      const { data } = await api.post('/api/workspaces/switch/', {
        workspace_id: workspaceId,
      });
      return data;
    },
  });

  const switchInFlightRef = useRef(false);

  const handleSelect = async (ws, { showToast = true } = {}) => {
    if (!ws?.id || switchInFlightRef.current) return false;

    switchInFlightRef.current = true;

    try {
      const data = await switchWorkspaceMutation.mutateAsync(ws.id);
      const confirmedWorkspaceId = data?.workspace_id || ws.id;

      setCurrentWorkspace(confirmedWorkspaceId);
      if (showToast) {
        toast.success('Switched workspace successfully!');
      }
      navigate(`/w/${confirmedWorkspaceId}/home`);
      return true;
    } catch (err) {
      const errorMsg = getApiErrorMessage(err, 'Failed to switch workspace');
      toast.error(errorMsg);
      return false;
    } finally {
      switchInFlightRef.current = false;
    }
  };

  // Create workspace mutation
  const createWorkspaceMutation = useMutation({
    mutationFn: async (workspaceData) => {
      const { data } = await api.post('/api/workspaces/', workspaceData);
      return data;
    },
    onSuccess: async (data) => {
      toast.success('Workspace created successfully!');
      queryClient.invalidateQueries({ queryKey: ['workspaces'] });
      setIsCreateModalOpen(false);
      setWorkspaceName('');
      setWorkspaceDescription('');
      setValidationError('');

      // Auto-switch to the new workspace; navigation waits for switch API success.
      if (data?.workspace?.id) {
        await handleSelect(data.workspace, { showToast: false });
      }
    },
    onError: (err) => {
      const errorMsg = getApiErrorMessage(err, 'Failed to create workspace');
      setValidationError(errorMsg);
      toast.error(errorMsg);
    },
  });

  const handleCreateWorkspace = (e) => {
    e.preventDefault();

    if (createWorkspaceMutation.isPending) return;

    const trimmedName = workspaceName.trim();
    const trimmedDescription = workspaceDescription.trim();

    // Validation
    if (!trimmedName) {
      setValidationError('Workspace name is required');
      return;
    }

    if (trimmedName.length < 2) {
      setValidationError('Workspace name must be at least 2 characters');
      return;
    }

    if (trimmedName.length > 100) {
      setValidationError('Workspace name must be less than 100 characters');
      return;
    }

    setValidationError('');

    createWorkspaceMutation.mutate({
      name: trimmedName,
      description: trimmedDescription,
    });
  };

  const openCreateModal = () => {
    setIsCreateModalOpen(true);
    setWorkspaceName('');
    setWorkspaceDescription('');
    setValidationError('');
  };

  const isSwitching = switchWorkspaceMutation.isPending;
  const switchingWorkspaceId = isSwitching ? switchWorkspaceMutation.variables : null;

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-h1 mb-2">Your workspaces</h1>
          <p className="text-[var(--color-text-hint)]">Select a workspace to continue</p>
        </div>

        {/* Error state */}
        {workspacesError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-danger/10 border border-danger/20 text-danger flex items-start gap-3"
          >
            <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Failed to load workspaces</p>
              <p className="text-sm mt-1 opacity-90">
                {getApiErrorMessage(workspacesQueryError, 'Please try again later')}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => refetchWorkspaces()}
                disabled={isRefetchingWorkspaces}
              >
                Retry
              </Button>
            </div>
          </div>
        )}

        {/* Loading state */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : workspacesError ? null : (
          <>
            {/* Workspace list */}
            {workspaces.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => handleSelect(ws)}
                    disabled={isSwitching}
                    aria-busy={switchingWorkspaceId === ws.id}
                    className="text-left p-5 bg-bg-elevated rounded-xl border border-[var(--color-border)] hover:border-primary hover:shadow-card transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-start gap-3">
                      <Avatar name={ws.name} size="lg" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[var(--color-text-heading)] group-hover:text-primary transition-colors truncate">
                          {ws.name}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-[var(--color-text-hint)] mt-1">
                          <Users size={13} />
                          <span>{ws.member_count || 0} members</span>
                        </div>
                        {ws.last_active && (
                          <p className="text-xs text-[var(--color-text-hint)] mt-1">
                            Active {formatDistanceToNow(new Date(ws.last_active), { addSuffix: true })}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {switchingWorkspaceId === ws.id && (
                          <span
                            role="status"
                            aria-label="Switching workspace"
                            className="spinner w-4 h-4"
                          />
                        )}
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          ws.role === 'admin'
                            ? 'bg-primary-light text-primary'
                            : 'bg-bg-panel text-[var(--color-text-body)]'
                        }`}>
                          {ws.role || 'Member'}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 mb-6">
                <div className="w-16 h-16 bg-bg-elevated rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-[var(--color-text-hint)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text-heading)] mb-2">
                  No workspaces yet
                </h3>
                <p className="text-[var(--color-text-hint)] mb-6">
                  Create your first workspace to get started
                </p>
              </div>
            )}
          </>
        )}

        {/* Create workspace button */}
        <div className="text-center">
          <Button 
            variant="secondary" 
            className="gap-2"
            onClick={openCreateModal}
            disabled={isLoading || isSwitching || createWorkspaceMutation.isPending}
          >
            <Plus size={16} />
            Create new workspace
          </Button>
        </div>
      </div>

      {/* Create Workspace Modal */}
      <Modal
        open={isCreateModalOpen}
        onClose={() => {
          if (!createWorkspaceMutation.isPending) {
            setIsCreateModalOpen(false);
            setValidationError('');
          }
        }}
        title="Create new workspace"
      >
        <form
          onSubmit={handleCreateWorkspace}
          noValidate
          aria-busy={createWorkspaceMutation.isPending}
          className="space-y-4"
        >
          {/* Validation/Error message */}
          {validationError && (
            <div role="alert" className="p-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-sm flex items-start gap-2">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Workspace name */}
          <Input
            label="Workspace name"
            aria-label="Workspace name"
            type="text"
            placeholder="e.g., Acme Corp, Marketing Team"
            value={workspaceName}
            onChange={(e) => {
              setWorkspaceName(e.target.value);
              setValidationError('');
            }}
            required
            autoFocus
            disabled={createWorkspaceMutation.isPending}
          />

          {/* Workspace description */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="workspace-picker-description"
              className="text-sm font-medium text-[var(--color-text-body)]"
            >
              Description (optional)
            </label>
            <textarea
              id="workspace-picker-description"
              placeholder="What is this workspace for?"
              value={workspaceDescription}
              onChange={(e) => setWorkspaceDescription(e.target.value)}
              disabled={createWorkspaceMutation.isPending}
              rows={3}
              className="w-full px-3.5 py-2.5 rounded-md text-[15px] bg-bg-elevated border border-[var(--color-border)] focus:border-[var(--color-border-focus)] focus:ring-2 focus:ring-primary/15 outline-none text-[var(--color-text-heading)] placeholder:text-[var(--color-text-hint)] resize-none"
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsCreateModalOpen(false)}
              disabled={createWorkspaceMutation.isPending}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={createWorkspaceMutation.isPending}
              aria-label="Create workspace"
              aria-busy={createWorkspaceMutation.isPending}
              className="flex-1"
            >
              Create workspace
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
