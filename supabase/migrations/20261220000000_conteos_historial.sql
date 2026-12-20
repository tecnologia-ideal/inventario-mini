-- Historial de conteos (issue #20). Solo crea una tabla nueva; no borra ni cambia datos.
-- La empresa del usuario sale del token de sesión: app_metadata.empresa_id.
-- El historial solo se agrega: no hay políticas de update ni delete.

create table if not exists public.conteos_historial (
  id               uuid        primary key default gen_random_uuid(),
  empresa_id       uuid        not null default ((auth.jwt() -> 'app_metadata' ->> 'empresa_id')::uuid),
  fecha            timestamptz not null default now(),
  codigo_articulo  text        not null check (length(btrim(codigo_articulo)) > 0),
  cantidad         numeric     not null check (cantidad > 0),
  usuario_id       uuid        not null default auth.uid()
);

comment on table public.conteos_historial is 'Cada conteo guardado, por empresa. Solo se agregan filas.';
comment on column public.conteos_historial.cantidad is 'Puede ser decimal (kilos, litros).';

create index if not exists conteos_historial_empresa_fecha_idx
  on public.conteos_historial (empresa_id, fecha desc);

alter table public.conteos_historial enable row level security;

-- Leer: solo los conteos de la empresa del token.
create policy conteos_historial_select_propia_empresa
  on public.conteos_historial
  for select
  to authenticated
  using (empresa_id = (auth.jwt() -> 'app_metadata' ->> 'empresa_id')::uuid);

-- Agregar: solo en la empresa del token y a nombre del propio usuario.
create policy conteos_historial_insert_propia_empresa
  on public.conteos_historial
  for insert
  to authenticated
  with check (
    empresa_id = (auth.jwt() -> 'app_metadata' ->> 'empresa_id')::uuid
    and usuario_id = auth.uid()
  );
