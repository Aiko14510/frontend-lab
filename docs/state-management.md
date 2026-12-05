State Management — Assignment 1.4

Part C: Mutations and Cache Invalidation

Why is invalidateQueries preferred when the server is the source of truth?

`invalidateQueries` marks cached data as stale and triggers a refetch for active queries. This allows the application to retrieve the latest authoritative data from the server and keeps the cache synchronized with the backend.

For this assignment, `setQueryData` is used because JSONPlaceholder does not permanently save newly created users. It allows the new user to appear immediately in the local React Query cache.