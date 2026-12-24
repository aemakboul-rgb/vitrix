import unittest,json
from pathlib import Path
from estimer import calcul

class Calcul(unittest.TestCase):
    def setUp(self):
        self.d=dict.fromkeys(json.loads(Path(__file__).with_name("dossier.example.json").read_text(encoding="utf-8-sig")),0)
        self.d.update(support="simulation",surface_m2=1,hauteur_m=1,jours=2,intervenants=2,cout_journalier=10,location=40,marge_vente_pct=20)

    def test_total(self):
        self.assertEqual(list(calcul(self.d).values()),[80,100,20,25,20])

    def test_invalides(self):
        for k,v in [("jours",0),("intervenants",1.5),("location",-1),("marge_vente_pct",100),("produits","NaN")]:
            with self.assertRaises(ValueError):
                calcul({**self.d,k:v})

    def test_sans_marge(self):
        self.assertEqual(calcul({**self.d,"marge_vente_pct":0})["marge_brute_DH"],0)

if __name__=="__main__":
    unittest.main()
