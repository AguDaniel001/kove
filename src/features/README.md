# Feature modules

All backend-backed domain code lives under `src/features/<domain>/`. Each
domain follows the same structure:

```
src/features/<domain>/
  components/   # domain-specific UI (compose src/components/ui primitives)
  hooks/        # TanStack Query hooks (useQuery / useMutation wrappers)
  services/     # Axios calls — the ONLY place that touches src/lib/axios
  schemas/      # Zod schemas + inferred form types
  types/        # domain types aligned with the backend contract
```

## Rules

- Components and pages **must never call the API directly**. They consume hooks
  (and, in turn, hooks call services). No `axios`, `fetch`, or `apiClient`
  imports outside `services/`.
- Every service function returns unwrapped domain data via `apiRequest<T>` and
  throws normalized errors (`src/lib/api/errors.ts`).
- All query/mutation keys come from `src/lib/query/keys.ts`.
- Forms use React Hook Form + Zod schemas from `schemas/`; never duplicate
  manual validation inside components.
- Domain data types live in `types/` and mirror the documented API contract
  (`docs/API-CONTRACT.md` once created).

## Planned domains

`auth`, `users`, `kyc`, `payouts`, `products`, `affiliate`, `tracking`,
`checkout`, `library`, `notifications`, `creator`.
