"""Génère six documents HTML autonomes, imprimables en PDF, sans données de clients."""
from pathlib import Path
from html import escape
import sys
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
models=Path(__file__).with_name("README.md").read_text(encoding="utf-8-sig").split("\n### ")[1:]
assert len(models)==6
for n,model in enumerate(models,1):
    title,scope,*_=model.splitlines()
    fields=["Référence et date","Destinataire et site","Matériau et surface en m²","Hauteur, accès et obstacles","Matériel envisagé et fournisseur","Effectif et durée prévisionnelle","Préparation, sécurité et autorisations","Prestations et contrôle des finitions","Fréquence et calendrier","Prix après validation, taxes et total DH","Conditions de paiement à confirmer","Validité et exclusions complémentaires"]
    rows="".join(f"<tr><th>{x}</th><td contenteditable='true'></td></tr>" for x in fields)
    html=f"""<!doctype html><html lang="fr"><meta charset=utf-8><title>Simulation VITRIX</title>
<style>body{{font:15px Arial;color:#102d52;margin:8%}}table{{border-collapse:collapse;width:100%}}th,td{{border:1px solid #aac;padding:10px;text-align:left;width:50%}}@media print{{button{{display:none}}body{{margin:0}}}}</style>
<strong>VITRIX • SIMULATION NON CONTRACTUELLE</strong><h1>{escape(title)}</h1>
<p>{escape(scope)}</p><table>{rows}</table><p>Proposition soumise à visite et validation technique et commerciale. Aucun chantier réalisé n’est représenté.</p>
<p>devis@vitres.online · 07 05 54 08 64</p><button onclick="window.print()">Imprimer / Enregistrer en PDF</button></html>"""
    (out/f"simulation-{n}.html").write_text(html,encoding="utf8")
