# ARCHI LAB — Révision Architecture des Ordinateurs (L3 · XLG5IE290)

Site interactif complet de révision pour le cours **Architecture des Ordinateurs (TD 1 à TD 7 + Hamilton PC-8 + RISC-V + Pipelines & Caches)**, conçu pour un examen sans feuille de notes.

## Fonctionnalités

- **Tableau de bord & Progression persistante** : indice de préparation à l'examen, maîtrise par module, XP, séries, historique d'examens blancs et **Carnet d'erreurs** automatique.
- **Fiches de cours complètes (Modules 1 à 7)** avec rendu mathématique **KaTeX** et **Mode Examen Sans Notes** (floutage/révélation active de toutes les formules et définitions).
- **5 Exercices corrigés pas à pas (Module 8)** : Ex 1.3, Compteur de Johnson Ex 4.2, Traductions RISC-V Ex 5.1/5.6/5.9, Pipeline Ex 7.2 et Cache Ex 7.5.
- **52 Flashcards intelligentes (Système Leitner)** avec raccourcis clavier (`Espace`, `1-4`, `←/→`) et **Mode Inversé** (Réponse → Concept).
- **6 Modes de Quiz & Jeux de mémorisation** :
  1. QCM ciblé par module (48 questions avec explications détaillées)
  2. Générateur infini d'exercices chiffrés (Speedup, CPI, MIPS, C2, Flags ALU, Alignement `struct` C, Parité base 3, Gray, Bascules, RISC-V, Cache Direct-Mapped, Wait States, L1/L2)
  3. Sprint Pièges Vrai/Faux (60 s, 3 vies, 30 pièges d'examen)
  4. Association Éclair (6 decks chronométrés)
  5. Constructeur de code C++ → RISC-V (7 défis progressifs)
  6. Examen Blanc chronométré (20 questions / 20 min, note sur 20 et bilan par module)
- **7 Laboratoires Interactifs** :
  1. Comparateur CPU & Paradoxe MIPS
  2. Additionneur 8 bits, Astuce Complément à 2, Flags ALU (`ZF/SF/CF/OF`), Visualiseur `struct` C & Encodeur UTF-8
  3. Solveur de Tableau de Karnaugh Torique 4 variables & Convertisseur Binaire → Gray
  4. Simulateur Digicode `ABD` (Automate de Moore SVG), Compteur de Johnson & Drill Tables d'excitation D/T/JK
  5. Processeur Hamilton PC-8 interactif + Extension matérielle `clr i` + Mémo `jal` RISC-V
  6. Simulateur Pipeline 5 étages (`IF/ID/EX/MEM/WB`) avec bascule Forwarding ON/OFF & Load-Use Hazard
  7. Simulateur Cache Direct-Mapped (avec Mode Prédiction) & Calculateur Wait States / L1-L2

## Lancer en local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
```
