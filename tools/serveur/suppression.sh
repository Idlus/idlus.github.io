#!/bin/bash
# Suppression définitive d'Idlus sur le serveur OVH (Mathis, 06/12/2026 20:33 Paris : « supprime », après la liste exacte :
# base, sauvegardes de nuit et « avant installation », serveur Supabase d'Idlus et ses images, relais Discord et crons mis de côté).
# Copie complète gardée sur le PC de Mathis (Documents\Idlus-archive\finale-20h). Lancé en root dans /opt/idlus/supabase.
# NE TOUCHE JAMAIS : service diablofus, /etc/diablofus (codes Vétéran figés), /home/diablofus, cloudflared, pare-feu, SSH.
set -euo pipefail
echo "== Avant"
du -sh /opt/idlus/* 2>/dev/null || true
df -h / | tail -1
echo "Diablofus : $(systemctl is-active diablofus)"

echo "== 1. Serveur Supabase d'Idlus : conteneurs, volumes, images"
cd /opt/idlus/supabase
docker compose down -v --rmi all --remove-orphans 2>&1 | tail -5 || true
cd /

echo "== 2. Base, réglages, sauvegardes, relais, crons mis de côté"
for d in /opt/idlus/supabase /opt/idlus/sauvegardes /opt/idlus/relais /opt/idlus/crons-arretes /opt/idlus/sauvegarde.sh; do
  case "$d" in /opt/idlus/?*) ;; *) echo "chemin refusé : $d" >&2; exit 1 ;; esac
  if [ -e "$d" ]; then rm -rf --one-file-system -- "$d"; echo "supprimé : $d"; fi
done
rm -f /etc/cron.d/idlus-* /var/log/idlus-*.log
docker image prune -f >/dev/null 2>&1 || true

echo "== Après"
ls -la /opt/idlus 2>/dev/null || true
docker ps -a --format '{{.Names}} {{.Image}} {{.Status}}'
df -h / | tail -1
echo "Diablofus : $(systemctl is-active diablofus) ; codes Vétéran : $(test -s /etc/diablofus/idlus-veterans.json && echo présents || echo ABSENTS)"
curl -s -m 10 http://127.0.0.1:3100/sante | head -c 200; echo
