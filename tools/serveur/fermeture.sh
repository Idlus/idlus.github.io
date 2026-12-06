#!/bin/bash
# Fermeture d'Idlus (Mathis, 06/12/2026, « Fermeture totale », ce soir 20 h). Lancé en root dans /opt/idlus/supabase par
# l'étape « fermeture » de Serveur OVH. Ne SUPPRIME rien : tout peut être relancé (docker compose up -d + crons remis).
# Ne touche jamais au service diablofus (api.diablofus.com) : seulement le fichier d'archive des codes Vétéran qu'il lit.
#  1. coupe l'accès des joueurs : tous les services d'Idlus arrêtés sauf la base (le temps des copies) ;
#  2. crons d'Idlus (sauvegarde de nuit, relais Discord) mis de côté dans /opt/idlus/crons-arretes ;
#  3. paliers Vétéran figés pour Diablofus : /etc/diablofus/idlus-veterans.json (empreinte sha256 du code → palier, défi),
#     lu par serveur/idlus.mjs du dépôt dofus-diablo à la place de l'appel au serveur d'Idlus.
# La copie finale de la base et l'arrêt de la base sont faits ensuite par le workflow.
set -euo pipefail
echo "== 1. Accès des joueurs coupé"
SV=$(docker compose ps --services | grep -vx db | tr '\n' ' ')
docker compose stop $SV >/dev/null 2>&1 || true
docker compose ps -a --format '{{.Service}} {{.Status}}' | sort

echo "== 2. Crons d'Idlus mis de côté"
mkdir -p /opt/idlus/crons-arretes
for c in /etc/cron.d/idlus-*; do [ -e "$c" ] && mv "$c" /opt/idlus/crons-arretes/ && echo "arrêté : $(basename "$c")"; done
ls /opt/idlus/crons-arretes

echo "== 3. Paliers Vétéran figés pour Diablofus"
mkdir -p /etc/diablofus
t=$(mktemp /etc/diablofus/.idlus-veterans.XXXXXX)
docker exec -i -e PGOPTIONS='-c default_transaction_read_only=on' supabase-db psql -U supabase_admin -d postgres -X -At -v ON_ERROR_STOP=1 > "$t" <<'SQL'
select json_build_object('v', 1, 'fige', now(), 'codes', coalesce(json_object_agg(encode(sha256(convert_to(code, 'UTF8')), 'hex'), json_build_array(palier, case when adieu then 1 else 0 end)), '{}'::json))
from public.veterans;
SQL
n=$(python3 -c "import json,sys; print(len(json.load(open(sys.argv[1]))['codes']))" "$t")
if getent group diablofus >/dev/null; then chown root:diablofus "$t"; fi
chmod 640 "$t"; mv "$t" /etc/diablofus/idlus-veterans.json
echo "codes figés : $n"
docker exec supabase-db psql -U supabase_admin -d postgres -X -At -c "select 'paliers : ' || string_agg(palier || '=' || n, ' ') from (select palier, count(*) n from public.veterans group by 1 order by 1) x"
echo "Diablofus : $(systemctl is-active diablofus 2>/dev/null || echo ?) (non touché)"
