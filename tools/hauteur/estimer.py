"""Usage hors ligne : python estimer.py dossier.json. Ne pas versionner un dossier rempli."""
from decimal import Decimal as D, ROUND_HALF_UP
import json
import sys

def calcul(d):
    def nombre(k):
        v = D(str(d[k]))
        if not v.is_finite() or v < 0 or v > 10**10:
            raise ValueError(k)
        return v

    if not isinstance(d["support"], str) or not d["support"].strip():
        raise ValueError("support")
    for k in ["surface_m2","hauteur_m","jours","intervenants","cout_journalier"]:
        v = nombre(k)
        if not v or (k == "intervenants" and v != int(v)):
            raise ValueError(k)
    taux = nombre("marge_vente_pct")/100
    if taux >= 1:
        raise ValueError("marge sur vente < 100 %")
    cout = nombre("jours")*nombre("intervenants")*nombre("cout_journalier")
    cout += sum(nombre(k) for k in ["location","transport","operateurs","produits","materiel","securite","autorisations","assurance","preparation","frais_generaux","autres"])
    cout = cout.quantize(D(".01"), rounding=ROUND_HALF_UP)
    if not cout:
        raise ValueError("Coût nul")
    vente = (cout/(1-taux)).quantize(D(".01"), rounding=ROUND_HALF_UP)
    marge = vente-cout
    return {"cout_DH":cout,"vente_avant_taxes_DH":vente,"marge_brute_DH":marge,
            "marge_sur_cout_pct":round(marge*100/cout,2),"marge_sur_vente_pct":round(marge*100/vente,2)}

if __name__ == "__main__":
    with open(sys.argv[1],encoding="utf-8-sig") as f:
        print(json.dumps(calcul(json.load(f)),default=str,indent=2))
