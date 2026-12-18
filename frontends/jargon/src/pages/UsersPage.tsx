import { useState } from 'react'
import { api, errorMessage, splitErrors, type UserDto } from '../api'
import { useAuth, useUser } from '../auth'
import { Alert, Button, ConfirmDialog, Dialog, Empty, LoadError, Loading, Page, PageHeader, Pagination, Row } from '../components/ui'
import { UserForm, UserTable, type UserFormErrors, type UserFormValues } from '../components/users'
import { useResource } from '../hooks/useResource'

const PAGE_SIZE = 10
const FIELDS = ['email', 'displayName', 'password', 'role', 'enabled'] as const

type Editing = { mode: 'create' } | { mode: 'edit'; user: UserDto }

export default function UsersPage() {
  const me = useUser()
  const { login } = useAuth()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const { data, error: loadError, reload } = useResource(() => api.listUsers(page, PAGE_SIZE, search), [page, search])
  const [message, setMessage] = useState<string | null>(null)
  const [editing, setEditing] = useState<Editing | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<UserFormErrors>({})
  const [deleting, setDeleting] = useState<UserDto | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  function openForm(next: Editing) {
    setFormError(null)
    setFieldErrors({})
    setMessage(null)
    setEditing(next)
  }

  async function save(values: UserFormValues) {
    if (!editing) return
    setFormError(null)
    setFieldErrors({})
    try {
      if (editing.mode === 'create') {
        const created = await api.createUser({ email: values.email, password: values.password, displayName: values.displayName, role: values.role })
        setMessage(`${created.displayName} a été créé.`)
      } else {
        const updated = await api.updateUser(editing.user.id, { email: values.email, displayName: values.displayName, role: values.role, enabled: values.enabled })
        if (updated.id === me.id) login(updated)
        setMessage(`${updated.displayName} a été modifié.`)
      }
      setEditing(null)
      reload()
    } catch (e) {
      const { message: rest, fields } = splitErrors(e, FIELDS)
      setFormError(rest)
      setFieldErrors(fields)
    }
  }

  function askDelete(user: UserDto) {
    setDeleteError(null)
    setMessage(null)
    setDeleting(user)
  }

  async function confirmDelete() {
    if (!deleting) return
    setDeleteError(null)
    try {
      await api.deleteUser(deleting.id)
      setMessage(`${deleting.displayName} a été supprimé.`)
      setDeleting(null)
      if (data && data.content.length === 1 && page > 0) setPage(page - 1)
      else reload()
    } catch (e) {
      setDeleteError(errorMessage(e))
    }
  }

  return (
    <Page>
      <PageHeader
        title="Utilisateurs"
        description="Comptes de la plateforme : création, rôle, activation et suppression."
        actions={
          <Row>
            <input type="search" placeholder="Rechercher…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} aria-label="Rechercher un utilisateur" />
            <Button variant="primary" onClick={() => openForm({ mode: 'create' })}>Nouvel utilisateur</Button>
          </Row>
        }
      />
      {message && <Alert variant="success">{message}</Alert>}
      {loadError && <LoadError message={loadError} onRetry={reload} />}
      {!data && !loadError && <Loading />}
      {data && data.content.length === 0 && <Empty>Aucun utilisateur ne correspond à cette recherche.</Empty>}
      {data && data.content.length > 0 && <UserTable users={data.content} currentUserId={me.id} onEdit={(user) => openForm({ mode: 'edit', user })} onDelete={askDelete} />}
      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      <Dialog open={editing !== null} title={editing?.mode === 'edit' ? 'Modifier un utilisateur' : 'Nouvel utilisateur'} onClose={() => setEditing(null)}>
        {editing && (
          <UserForm
            user={editing.mode === 'edit' ? editing.user : undefined}
            self={editing.mode === 'edit' && editing.user.id === me.id}
            error={formError}
            fieldErrors={fieldErrors}
            onSubmit={save}
            onCancel={() => setEditing(null)}
          />
        )}
      </Dialog>

      <ConfirmDialog
        open={deleting !== null}
        title="Supprimer l’utilisateur ?"
        confirmLabel="Supprimer"
        pendingLabel="Suppression…"
        error={deleteError}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      >
        {deleting && `${deleting.displayName} (${deleting.email}) sera définitivement supprimé.`}
      </ConfirmDialog>
    </Page>
  )
}
