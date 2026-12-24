"""Outil de bureau hors ligne. Aucune écriture de données commerciales."""
import tkinter as tk
from tkinter import ttk
from decimal import DecimalException
from estimer import calcul

labels = ["Support","Surface m²","Hauteur m","Journées","Intervenants","Coût journalier individuel","Marge sur vente %","Location totale","Transport","Opérateurs","Produits","Matériel","Sécurité","Autorisations","Assurance","Préparation","Frais généraux","Autres"]
keys = "support surface_m2 hauteur_m jours intervenants cout_journalier marge_vente_pct location transport operateurs produits materiel securite autorisations assurance preparation frais_generaux autres".split()

def main():
    root = tk.Tk()
    root.title("VITRIX • Étude interne en DH")
    box = ttk.Frame(root,padding=18)
    box.pack()
    entries = {}
    ttk.Label(box,text="Calcul interne • Indiquez 0 pour chaque frais sans objet.").grid(row=0,columnspan=4)
    for i,(key,label) in enumerate(zip(keys,labels)):
        r,c=i%9+1,i//9*2
        ttk.Label(box,text=label).grid(row=r,column=c,sticky="w",padx=8)
        field=ttk.Entry(box,width=16)
        field.grid(row=r,column=c+1,pady=5)
        entries[key]=field
    result=tk.StringVar()
    def update():
        try:
            totals=calcul({k:f.get().strip().replace(",",".") for k,f in entries.items()})
            result.set("\n".join(f"{k.replace('_',' ')}   {v}" for k,v in totals.items()))
        except (ValueError,DecimalException):
            result.set("Vérifiez les champs, les quantités positives et la marge entre 0 et moins de 100 %.")
    for field in entries.values():
        field.bind("<KeyRelease>",lambda e:result.set(""))
    ttk.Button(box,text="Calculer",command=update).grid(row=10,columnspan=4)
    ttk.Label(box,textvariable=result).grid(row=11,columnspan=4)
    root.mainloop()

if __name__=="__main__":
    main()
