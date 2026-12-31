-- Appliquée au projet Supabase « le-dernier-pont » (ca-central-1) le 2026-12-25. Remplacée le 2026-12-31 : voir 20261231000000.
-- Mesure anonyme du jeu : la page n'a aucun accès direct à la table ; elle appelle noter(), qui vérifie chaque valeur.
-- Voir mesure.js pour le côté navigateur.
create table if not exists public.evenement (
  id         bigint generated always as identity primary key,
  cree_le    timestamptz not null default now(),
  joueur     uuid not null,          -- identifiant tiré au hasard par le navigateur ; aucun nom, aucun courriel
  type       text not null check (type in ('visite', 'depart', 'fin')),
  habillage  text not null check (habillage in ('noel', 'zombies')),
  route      text check (route in ('bois', 'village', 'lac', 'mont')),
  etape      smallint check (etape between 1 and 6),
  resultat   text check (resultat in ('win', 'dead')),
  pct        smallint check (pct between 0 and 100),
  duree      smallint check (duree between 0 and 3600),
  niveau     smallint check (niveau between 1 and 999),
  parties    integer check (parties between 0 and 100000)
);
create index if not exists evenement_cree_le on public.evenement (cree_le);
create index if not exists evenement_joueur on public.evenement (joueur, cree_le);
alter table public.evenement enable row level security;
revoke all on public.evenement from anon, authenticated;

create or replace function public.noter(
  p_joueur uuid, p_type text, p_habillage text,
  p_route text default null, p_etape int default null, p_resultat text default null,
  p_pct int default null, p_duree int default null, p_niveau int default null, p_parties int default null
) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  -- frein : au plus 30 événements par minute pour un même identifiant
  if (select count(*) from public.evenement e where e.joueur = p_joueur and e.cree_le > now() - interval '1 minute') >= 30 then
    return;
  end if;
  insert into public.evenement (joueur, type, habillage, route, etape, resultat, pct, duree, niveau, parties)
  values (p_joueur, p_type, p_habillage, p_route, p_etape, p_resultat, p_pct, least(p_duree, 3600), p_niveau, p_parties);
exception when check_violation or not_null_violation then
  return;   -- valeur hors liste : ignorée sans bruit
end;
$$;
revoke all on function public.noter(uuid, text, text, text, int, text, int, int, int, int) from public;
grant execute on function public.noter(uuid, text, text, text, int, text, int, int, int, int) to anon;
