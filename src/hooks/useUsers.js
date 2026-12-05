import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createUser, fetchUser, fetchUsers } from '../api/users.js'

export const useUsers = () =>
  useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

export const useUser = (id) =>
  useQuery({
    queryKey: ['users', id],
    queryFn: () => fetchUser(id),
    enabled: !!id,
  })

export function useCreateUser() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: createUser,
    onSuccess: (created) => {
      qc.setQueryData(['users'], (old = []) => [...old, created])
    },
  })
}