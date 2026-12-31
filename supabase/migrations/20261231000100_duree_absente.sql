-- Appliquée au projet Supabase « nutrition » (ca-central-1) le 2026-12-31.
-- least(null, 3600) rend 3600 : une visite ou un départ, qui n'envoient pas de durée, en recevaient une de 3600 s.
create or replace function public.dernier_pont_noter(
  p_joueur uuid, p_type text, p_habillage text,
  p_route text default null, p_etape int default null, p_resultat text default null,
  p_pct int default null, p_duree int default null, p_niveau int default null, p_parties int default null
) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  -- frein : au plus 30 événements par minute pour un même identifiant
  if (select count(*) from dernier_pont.evenement e where e.joueur = p_joueur and e.cree_le > now() - interval '1 minute') >= 30 then
    return;
  end if;
  insert into dernier_pont.evenement (joueur, type, habillage, route, etape, resultat, pct, duree, niveau, parties)
  values (p_joueur, p_type, p_habillage, p_route, p_etape, p_resultat, p_pct,
          case when p_duree is not null then least(p_duree, 3600) end, p_niveau, p_parties);
exception when check_violation or not_null_violation then
  return;   -- valeur hors liste : ignorée sans bruit
end;
$$;

-- Les lignes déjà notées : la page n'envoie une durée qu'à la fin d'une étape.
update dernier_pont.evenement set duree = null where type in ('visite', 'depart') and duree = 3600;
