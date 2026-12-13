import { MathFormula } from '../../../components/MathText';
import { ExTable, ResultBanner } from '../../exercises/exPrimitives';
import {
  HasseEx14After,
  HasseEx14Before,
  HasseEx15Cross,
} from '../../../components/tlp/TlpVisuals';
import { TlpWorkedExercise } from './tlpExTypes';

export const TLP_EX_TD1: TlpWorkedExercise[] = [
  /* ===================== EX 1.1 ===================== */
  {
    id: 'tex-1-1',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.1',
    title: 'Plan de tramway de Nantes : équivalence & clôture transitive',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Soit <MathFormula tex="T" /> l’ensemble des arrêts de tramway de Nantes.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            On définit <MathFormula tex="x\mathcal{R}y \iff x \text{ et } y" /> sont sur la <strong>même ligne</strong>.
            <MathFormula tex="\mathcal{R}" /> est-elle réflexive ? symétrique ? transitive ? Prouver ou donner un contre-exemple.
          </li>
          <li>
            On définit <MathFormula tex="x\mathcal{S}y \iff" /> un passager peut aller de <MathFormula tex="x" /> vers{' '}
            <MathFormula tex="y" /> en tramway. <MathFormula tex="\mathcal{S}" /> est-elle une relation d’équivalence ?
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Étude des 3 propriétés de R (« sur la même ligne »)',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Réflexive (OUI) :</strong> tout arrêt <MathFormula tex="x \in T" /> appartient à au moins une ligne,
                donc il est sur la même ligne que lui-même : <MathFormula tex="\forall x \in T,\; x\mathcal{R}x" />.
              </li>
              <li>
                <strong>Symétrique (OUI) :</strong> si <MathFormula tex="x" /> et <MathFormula tex="y" /> sont sur une même
                ligne <MathFormula tex="L" />, alors <MathFormula tex="y" /> et <MathFormula tex="x" /> sont sur cette même
                ligne <MathFormula tex="L" /> : <MathFormula tex="x\mathcal{R}y \Rightarrow y\mathcal{R}x" />.
              </li>
              <li>
                <strong>Transitive (NON) — Contre-exemple :</strong> <em>Commerce</em> et <em>Bouffay</em> sont sur la ligne 1
                (<MathFormula tex="\text{Bouffay}\,\mathcal{R}\,\text{Commerce}" />), <em>Commerce</em> et <em>Michelet</em>{' '}
                sont sur la ligne 2 (<MathFormula tex="\text{Commerce}\,\mathcal{R}\,\text{Michelet}" />), mais{' '}
                <em>Bouffay</em> et <em>Michelet</em> ne partagent aucune ligne !
              </li>
            </ul>
            <ResultBanner>
              R est réflexive et symétrique, mais NON transitive (ce n’est donc pas une équivalence).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Étude de S (« pouvoir aller de x vers y en tramway »)',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Réflexive :</strong> un passager qui est déjà à l’arrêt <MathFormula tex="x" /> y arrive en 0 trajet,
                donc <MathFormula tex="x\mathcal{S}x" />.
              </li>
              <li>
                <strong>Symétrique :</strong> chaque ligne circule dans les deux sens ; en prenant les mêmes correspondances
                en sens inverse, si <MathFormula tex="x\mathcal{S}y" /> alors <MathFormula tex="y\mathcal{S}x" />.
              </li>
              <li>
                <strong>Transitive :</strong> si l’on peut aller de <MathFormula tex="x" /> à <MathFormula tex="y" /> et de{' '}
                <MathFormula tex="y" /> à <MathFormula tex="z" />, il suffit d’enchaîner les deux trajets en changeant à{' '}
                <MathFormula tex="y" /> : <MathFormula tex="x\mathcal{S}z" />.
              </li>
            </ul>
            <ResultBanner>
              S est une relation d’équivalence ! C’est la clôture réflexive-transitive de R. Le réseau nantais étant connexe,
              S = T × T (une seule classe d’équivalence).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.2 ===================== */
  {
    id: 'tex-1-2',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.2',
    title: 'Chiffres à cristaux liquides (7 segments) : Ordre vs Préordre',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Soit <MathFormula tex="E = \{0,1,2,3,4,5,6,7,8,9\}" /> l’ensemble des chiffres affichés sur un afficheur 7 segments.
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            On pose <MathFormula tex="a\mathcal{R}b" /> si <MathFormula tex="b" /> est obtenu à partir de <MathFormula tex="a" />{' '}
            en allumant <MathFormula tex="n \in \mathbb{N}" /> cristaux supplémentaires (sans jamais en éteindre). Montrer que{' '}
            <MathFormula tex="\mathcal{R}" /> est une relation d’ordre.
          </li>
          <li>
            On pose <MathFormula tex="a\mathcal{R}'b" /> si <MathFormula tex="b" /> possède autant ou plus de cristaux allumés
            que <MathFormula tex="a" /> (on peut en éteindre). Est-ce encore un ordre ?
          </li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Formalisation par ensembles de segments et preuve que R est un ordre',
        body: (
          <div className="space-y-2">
            <p>
              Notons <MathFormula tex="\mathrm{seg}(a)" /> l’ensemble des segments allumés pour afficher le chiffre{' '}
              <MathFormula tex="a" />. Ne jamais éteindre de segment signifie exactement :
            </p>
            <MathFormula block tex="a\mathcal{R}b \iff \mathrm{seg}(a) \subseteq \mathrm{seg}(b)" />
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Réflexive :</strong> <MathFormula tex="\mathrm{seg}(x) \subseteq \mathrm{seg}(x)" /> (on allume{' '}
                <MathFormula tex="n = 0" /> segment en plus).
              </li>
              <li>
                <strong>Transitive :</strong> si <MathFormula tex="\mathrm{seg}(x) \subseteq \mathrm{seg}(y)" /> et{' '}
                <MathFormula tex="\mathrm{seg}(y) \subseteq \mathrm{seg}(z)" />, alors{' '}
                <MathFormula tex="\mathrm{seg}(x) \subseteq \mathrm{seg}(z)" /> par transitivité de <MathFormula tex="\subseteq" />.
              </li>
              <li>
                <strong>Antisymétrique :</strong> si <MathFormula tex="x\mathcal{R}y" /> et <MathFormula tex="y\mathcal{R}x" />,
                alors <MathFormula tex="\mathrm{seg}(x) \subseteq \mathrm{seg}(y)" /> et{' '}
                <MathFormula tex="\mathrm{seg}(y) \subseteq \mathrm{seg}(x)" />, donc{' '}
                <MathFormula tex="\mathrm{seg}(x) = \mathrm{seg}(y)" />. Or sur un afficheur 7 segments, deux chiffres distincts
                ont toujours des ensembles de segments distincts (l’application <MathFormula tex="\mathrm{seg}" /> est injective),
                donc <MathFormula tex="x = y" />.
              </li>
            </ul>
            <ResultBanner>R est bien une relation d’ordre (partiel : ex. 4 et 7 sont incomparables, 8 est le maximum).</ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Réfutation pour R’ (cardinal des segments)',
        body: (
          <div className="space-y-2">
            <p>
              La relation se réécrit <MathFormula tex="a\mathcal{R}'b \iff |\mathrm{seg}(a)| \le |\mathrm{seg}(b)|" />.
            </p>
            <ExTable
              headers={['Nb de segments', '2', '3', '4', '5', '6', '7']}
              rows={[['Chiffres', '1', '7', '4', '2, 3, 5', '0, 6, 9', '8']]}
              centerCols={[1, 2, 3, 4, 5, 6]}
            />
            <p>
              <MathFormula tex="\mathcal{R}'" /> reste réflexive et transitive (hérité de <MathFormula tex="\le" /> sur{' '}
              <MathFormula tex="\mathbb{N}" />), mais elle échoue sur l’<strong>antisymétrie</strong> :{' '}
              <MathFormula tex="|\mathrm{seg}(2)| = |\mathrm{seg}(3)| = 5" />, donc <MathFormula tex="2\mathcal{R}'3" /> et{' '}
              <MathFormula tex="3\mathcal{R}'2" /> alors que <MathFormula tex="2 \neq 3" /> (idem pour 0, 6, 9 à 6 segments).
            </p>
            <ResultBanner>R’ n’est PAS un ordre, c’est seulement un préordre (réflexif et transitif).</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.3 ===================== */
  {
    id: 'tex-1-3',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.3',
    title: 'Fiches de paye (S, P) : tester 4 relations candidates',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Une fiche de paye est un couple <MathFormula tex="(S, P)" /> (salaire <MathFormula tex="S" />, primes{' '}
          <MathFormula tex="P" />). Les relations suivantes sont-elles des ordres ?
        </p>
        <ol className="list-decimal pl-5 space-y-1">
          <li><MathFormula tex="(S, P)\mathcal{R}_1(S', P') \iff S \le S' \;\text{ou}\; P \le P'" /></li>
          <li><MathFormula tex="(S, P)\mathcal{R}_2(S', P') \iff S < S' \;\text{ou}\; (S = S' \;\text{et}\; P \le P')" /></li>
          <li><MathFormula tex="(S, P)\mathcal{R}_3(S', P') \iff S + P \le S' + P'" /></li>
          <li><MathFormula tex="(S, P)\mathcal{R}_4(S', P') \iff S \le S' \;\text{et}\; P \ge P'" /></li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Étude de R1 (OU logique) → PAS un ordre',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Réflexive :</strong> <MathFormula tex="S \le S \lor P \le P" /> est VRAI.</li>
              <li>
                <strong>NON transitive :</strong> <MathFormula tex="(2, 2)\mathcal{R}_1(3, 0)" /> (car <MathFormula tex="2\le 3" />)
                et <MathFormula tex="(3, 0)\mathcal{R}_1(1, 1)" /> (car <MathFormula tex="0\le 1" />), mais{' '}
                <MathFormula tex="\neg((2, 2)\mathcal{R}_1(1, 1))" /> car <MathFormula tex="2 > 1" /> et <MathFormula tex="2 > 1" />.
              </li>
              <li>
                <strong>NON antisymétrique :</strong> <MathFormula tex="(1, 5)\mathcal{R}_1(2, 1)" /> (car <MathFormula tex="1\le 2" />)
                et <MathFormula tex="(2, 1)\mathcal{R}_1(1, 5)" /> (car <MathFormula tex="1\le 5" />), avec{' '}
                <MathFormula tex="(1,5) \neq (2,1)" />.
              </li>
            </ul>
            <ResultBanner>R1 n’est pas un ordre (ni transitive, ni antisymétrique).</ResultBanner>
          </div>
        ),
      },
      {
        title: '2. Étude de R2 (Ordre lexicographique) → ORDRE TOTAL',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Réflexive :</strong> <MathFormula tex="S = S \land P \le P" /> est VRAI.</li>
              <li>
                <strong>Transitive :</strong> supposons <MathFormula tex="(S,P)\mathcal{R}_2(S',P')" /> et{' '}
                <MathFormula tex="(S',P')\mathcal{R}_2(S'',P'')" />. Par distributivité, on a 4 cas :
                <ol className="list-decimal pl-5 text-xs space-y-0.5 mt-1">
                  <li><MathFormula tex="S < S' \land S' < S'' \Rightarrow S < S''" /></li>
                  <li><MathFormula tex="S < S' \land (S'=S'' \land P'\le P'') \Rightarrow S < S''" /></li>
                  <li><MathFormula tex="(S=S' \land P\le P') \land S' < S'' \Rightarrow S < S''" /></li>
                  <li><MathFormula tex="(S=S' \land P\le P') \land (S'=S'' \land P'\le P'') \Rightarrow S=S'' \land P\le P''" /></li>
                </ol>
                Dans les 4 cas, <MathFormula tex="(S,P)\mathcal{R}_2(S'',P'')" /> !
              </li>
              <li>
                <strong>Antisymétrique :</strong> supposons <MathFormula tex="(S,P)\mathcal{R}_2(S',P')" /> et{' '}
                <MathFormula tex="(S',P')\mathcal{R}_2(S,P)" />. Parmi les 4 cas distributifs, les 3 cas contenant une inégalité
                stricte donnent <MathFormula tex="S<S'<S" /> ou <MathFormula tex="S<S'=S" /> (FAUX). Seul le 4e cas survit :{' '}
                <MathFormula tex="S=S' \land P\le P' \land P'\le P \Rightarrow (S,P) = (S',P')" />.
              </li>
            </ul>
            <ResultBanner>R2 est une relation d’ordre (ordre lexicographique, de plus total).</ResultBanner>
          </div>
        ),
      },
      {
        title: '3. Étude de R3 (Somme S + P) → Préordre uniquement',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Réflexive :</strong> <MathFormula tex="S+P \le S+P" /> VRAI.</li>
              <li><strong>Transitive :</strong> <MathFormula tex="S+P \le S'+P' \le S''+P'' \Rightarrow S+P \le S''+P''" /> VRAI.</li>
              <li>
                <strong>NON antisymétrique :</strong> <MathFormula tex="(1, 2)\mathcal{R}_3(2, 1)" /> et{' '}
                <MathFormula tex="(2, 1)\mathcal{R}_3(1, 2)" /> (les deux sommes valent 3), alors que{' '}
                <MathFormula tex="(1, 2) \neq (2, 1)" />.
              </li>
            </ul>
            <ResultBanner>R3 n’est pas un ordre (seulement un préordre).</ResultBanner>
          </div>
        ),
      },
      {
        title: '4. Étude de R4 (Ordre produit ≤ × ≥) → ORDRE PARTIEL',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Réflexive :</strong> <MathFormula tex="S \le S \land P \ge P" /> VRAI.</li>
              <li>
                <strong>Transitive :</strong> <MathFormula tex="(S\le S' \land P\ge P') \land (S'\le S'' \land P'\ge P'') \Rightarrow S\le S'' \land P\ge P''" /> VRAI.
              </li>
              <li>
                <strong>Antisymétrique :</strong> <MathFormula tex="(S\le S' \land S'\le S) \land (P\ge P' \land P'\ge P) \Rightarrow S=S' \land P=P'" /> VRAI.
              </li>
            </ul>
            <ResultBanner>R4 est une relation d’ordre (partiel : ex. (1,1) et (2,2) sont incomparables).</ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.4 ===================== */
  {
    id: 'tex-1-4',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.4',
    title: 'Ordre & Treillis sur E = {0, 1, 2, 3, 4, 5}',
    prompt: (
      <div className="space-y-2">
        <p>
          Soit la relation binaire sur <MathFormula tex="E = \{0, 1, 2, 3, 4, 5\}" /> donnée par :{' '}
          <MathFormula tex="0 \le x \;(\forall x \in \{0,1,2,3,5\}),\; 1\le 3,\; 3\le 5,\; 1\le 5,\; 2\le 4" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Pourquoi cette relation n’est-elle pas un ordre ? Que faut-il ajouter ?</li>
          <li>Dessiner le diagramme de Hasse de l’ordre complété. Est-ce un ordre total ?</li>
          <li>Calculer <MathFormula tex="\inf\{x, y\}" /> pour tous <MathFormula tex="x, y \in E" />.</li>
          <li>Est-ce un treillis ? Sinon, comment le compléter en un treillis ?</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1 & 2. Complétion en une relation d’ordre',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Transitivité violée :</strong> on a <MathFormula tex="0 \le 2" /> et <MathFormula tex="2 \le 4" />, mais{' '}
                <MathFormula tex="0 \not\le 4" /> (4 manquait dans la liste pour 0 !).
              </li>
              <li>
                <strong>Réflexivité violée :</strong> seul <MathFormula tex="0 \le 0" /> est présent ; il manque les 5 paires{' '}
                <MathFormula tex="1\le 1,\; 2\le 2,\; 3\le 3,\; 4\le 4,\; 5\le 5" />.
              </li>
            </ul>
            <ResultBanner>
              Il faut ajouter exactement 6 couples : 0 ≤ 4 (transitivité) et 1≤1, 2≤2, 3≤3, 4≤4, 5≤5 (réflexivité).
            </ResultBanner>
          </div>
        ),
      },
      {
        title: '3. Diagramme de Hasse & caractère total',
        body: (
          <div className="space-y-2">
            <HasseEx14Before />
            <p>
              L’ordre se compose de deux chaînes partant de 0 : <MathFormula tex="0 < 1 < 3 < 5" /> et{' '}
              <MathFormula tex="0 < 2 < 4" />. Il n’est <strong>PAS total</strong> car 4 et 5 (ou 1 et 2, ou 3 et 4) sont
              incomparables.
            </p>
          </div>
        ),
      },
      {
        title: '4. Table complète de inf{x, y} sur E',
        body: (
          <div className="space-y-2">
            <p>
              Deux éléments sur la même branche ont pour <MathFormula tex="\inf" /> le plus petit des deux ; deux éléments sur
              deux branches distinctes n’ont que 0 comme minorant commun :
            </p>
            <ExTable
              headers={['inf{l, c}', '0', '1', '2', '3', '4', '5']}
              rows={[
                ['0', '0', '0', '0', '0', '0', '0'],
                ['1', '0', '1', '0', '1', '0', '1'],
                ['2', '0', '0', '2', '0', '2', '0'],
                ['3', '0', '1', '0', '3', '0', '3'],
                ['4', '0', '0', '2', '0', '4', '0'],
                ['5', '0', '1', '0', '3', '0', '5'],
              ]}
              monoCols={[0, 1, 2, 3, 4, 5, 6]}
              centerCols={[0, 1, 2, 3, 4, 5, 6]}
            />
          </div>
        ),
      },
      {
        title: '5 & 6. Est-ce un treillis ? Complétion en treillis',
        body: (
          <div className="space-y-3">
            <p>
              Ce n’est <strong>PAS un treillis</strong> car <MathFormula tex="\sup\{4, 5\}" /> (de même que{' '}
              <MathFormula tex="\sup\{1, 2\}" />, <MathFormula tex="\sup\{3, 4\}" />, etc.) n’existe pas : 4 et 5 n’ont aucun
              majorant commun.
            </p>
            <p>
              <strong>Complétion :</strong> il suffit d’ajouter <strong><MathFormula tex="4 \le 5" /></strong> (la transitivité
              impose automatiquement <MathFormula tex="2 \le 5" />). Alors 5 devient le plus grand élément et toute paire admet un{' '}
              <MathFormula tex="\inf" /> et un <MathFormula tex="\sup" /> (<MathFormula tex="\sup\{4,5\}=\sup\{1,2\}=\sup\{3,4\}=5" />).
            </p>
            <HasseEx14After />
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.5 ===================== */
  {
    id: 'tex-1-5',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.5',
    title: 'Diagramme en sablier sur A = {a, b, c, d, e, f} (Non-Treillis)',
    prompt: (
      <div className="space-y-2">
        <p>
          On considère la relation d’ordre <MathFormula tex="R" /> sur <MathFormula tex="A = \{a, b, c, d, e, f\}" /> donnée
          par le diagramme de Hasse ci-dessous.
        </p>
        <HasseEx15Cross />
        <ol className="list-decimal pl-5 space-y-0.5">
          <li>Donner la définition en extension de <MathFormula tex="R" /> (ensemble de paires).</li>
          <li>Calculer, lorsqu’ils sont définis, <MathFormula tex="\sup\{d, f\}" />, <MathFormula tex="\sup\{b, c\}" /> et <MathFormula tex="\inf\{b, c\}" />.</li>
          <li>Cet ordre est-il un treillis ? Justifier.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Définition de R en extension (19 paires)',
        body: (
          <div className="space-y-2">
            <p>
              En notant <MathFormula tex="(x, y) \in R \iff x \le y" /> (du bas vers le haut) et en n’oubliant ni les 6 boucles
              réflexives ni les arêtes transitives :
            </p>
            <ExTable
              headers={['Catégorie', 'Paires (x, y) ∈ R', 'Nombre']}
              rows={[
                ['Réflexives (x = y)', '(a,a), (b,b), (c,c), (d,d), (e,e), (f,f)', '6'],
                ['Strictement < a', '(b,a), (c,a), (d,a), (e,a), (f,a)', '5'],
                ['Strictement < b', '(d,b), (e,b), (f,b)', '3'],
                ['Strictement < c', '(d,c), (e,c), (f,c)', '3'],
                ['Strictement > f (directs)', '(f,d), (f,e)', '2'],
              ]}
              monoCols={[1, 2]}
              centerCols={[2]}
            />
            <ResultBanner>Total exact : 6 + 5 + 3 + 3 + 2 = 19 paires dans R.</ResultBanner>
          </div>
        ),
      },
      {
        title: '2 & 3. Calcul des bornes et conclusion (pas un treillis !)',
        body: (
          <div className="space-y-2">
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <MathFormula tex="\sup\{d, f\} = d" /> (car <MathFormula tex="f \le d" />, donc le plus petit majorant est{' '}
                <MathFormula tex="d" />).
              </li>
              <li>
                <MathFormula tex="\sup\{b, c\} = a" /> (seul majorant commun à <MathFormula tex="b" /> et <MathFormula tex="c" />).
              </li>
              <li>
                <MathFormula tex="\inf\{b, c\}" /> <strong>n’est PAS défini</strong> : les minorants communs de{' '}
                <MathFormula tex="\{b, c\}" /> sont <MathFormula tex="\{d, e, f\}" />. Or <MathFormula tex="d" /> et{' '}
                <MathFormula tex="e" /> sont <strong>incomparables</strong> : aucun minorant n’est plus grand que les deux !
              </li>
            </ul>
            <ResultBanner>
              Ce n’est PAS un treillis (bien qu’il possède un min f et un max a !), car inf{'{b, c}'} et sup{'{d, e}'} n’existent pas.
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.6 ===================== */
  {
    id: 'tex-1-6',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.6',
    title: 'Monotonie des opérations binaires inf et sup',
    prompt: (
      <p>
        Dans un treillis <MathFormula tex="(E, \le)" />, montrer que si <MathFormula tex="x \le x'" /> et{' '}
        <MathFormula tex="y \le y'" />, alors <MathFormula tex="\inf\{x, y\} \le \inf\{x', y'\}" /> et{' '}
        <MathFormula tex="\sup\{x, y\} \le \sup\{x', y'\}" />.
      </p>
    ),
    steps: [
      {
        title: '1. Preuve pour inf',
        body: (
          <div className="space-y-2">
            <p>
              Par définition de la borne inférieure, <MathFormula tex="\inf\{x, y\} \le x" /> et{' '}
              <MathFormula tex="\inf\{x, y\} \le y" />.
            </p>
            <p>
              Par hypothèse <MathFormula tex="x \le x'" /> et <MathFormula tex="y \le y'" /> ; par <strong>transitivité</strong>{' '}
              de <MathFormula tex="\le" />, on obtient :
            </p>
            <MathFormula block tex="\inf\{x, y\} \le x' \quad \text{et} \quad \inf\{x, y\} \le y'" />
            <p>
              Donc <MathFormula tex="\inf\{x, y\}" /> est un <strong>minorant commun</strong> de <MathFormula tex="\{x', y'\}" />.
              Comme <MathFormula tex="\inf\{x', y'\}" /> est le <em>plus grand</em> minorant de <MathFormula tex="\{x', y'\}" />,
              il vient immédiatement <MathFormula tex="\inf\{x, y\} \le \inf\{x', y'\}" />.
            </p>
          </div>
        ),
      },
      {
        title: '2. Preuve symétrique pour sup',
        body: (
          <div className="space-y-2">
            <p>
              Par définition, <MathFormula tex="x' \le \sup\{x', y'\}" /> et <MathFormula tex="y' \le \sup\{x', y'\}" />.
              Par transitivité avec <MathFormula tex="x \le x'" /> et <MathFormula tex="y \le y'" />, on obtient{' '}
              <MathFormula tex="x \le \sup\{x', y'\}" /> et <MathFormula tex="y \le \sup\{x', y'\}" />.
            </p>
            <p>
              Ainsi <MathFormula tex="\sup\{x', y'\}" /> est un <strong>majorant commun</strong> de{' '}
              <MathFormula tex="\{x, y\}" />, donc supérieur ou égal au <em>plus petit</em> majorant{' '}
              <MathFormula tex="\sup\{x, y\}" />.
            </p>
            <ResultBanner>
              inf et sup sont toutes deux des opérations monotones (croissantes en chaque argument).
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.7 ===================== */
  {
    id: 'tex-1-7',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.7',
    title: 'Monotonie des inf et sup arbitraires en treillis complet',
    prompt: (
      <p>
        Soit <MathFormula tex="(E, \le)" /> un treillis complet et <MathFormula tex="E_1, E_2" /> deux parties{' '}
        <strong>non vides</strong> de <MathFormula tex="E" /> telles que <MathFormula tex="E_1 \subseteq E_2" />. Prouver que{' '}
        <MathFormula tex="\inf(E_2) \le \inf(E_1) \le \sup(E_1) \le \sup(E_2)" />.
      </p>
    ),
    steps: [
      {
        title: '1. Inégalités extrêmes : inf(E2) ≤ inf(E1) et sup(E1) ≤ sup(E2)',
        body: (
          <div className="space-y-1.5">
            <p>
              Par définition, <MathFormula tex="\forall y \in E_2,\; \inf(E_2) \le y" />. Comme{' '}
              <MathFormula tex="E_1 \subseteq E_2" />, on a a fortiori <MathFormula tex="\forall y \in E_1,\; \inf(E_2) \le y" />.
              Donc <MathFormula tex="\inf(E_2)" /> est un minorant de <MathFormula tex="E_1" />, d’où{' '}
              <MathFormula tex="\inf(E_2) \le \inf(E_1)" /> (plus grand minorant de <MathFormula tex="E_1" />).
            </p>
            <p>
              Symétriquement, <MathFormula tex="\sup(E_2)" /> majore tout élément de <MathFormula tex="E_2" />, donc tout
              élément de <MathFormula tex="E_1" />, d’où <MathFormula tex="\sup(E_1) \le \sup(E_2)" />.
            </p>
          </div>
        ),
      },
      {
        title: '2. Inégalité centrale : inf(E1) ≤ sup(E1) (rôle de E1 ≠ ∅ !)',
        body: (
          <div className="space-y-2">
            <p>
              Comme <MathFormula tex="E_1" /> est <strong>non vide</strong>, il existe au moins un élément{' '}
              <MathFormula tex="x \in E_1" />. Par définition des bornes, on a <MathFormula tex="\inf(E_1) \le x" /> et{' '}
              <MathFormula tex="x \le \sup(E_1)" />, d’où par transitivité <MathFormula tex="\inf(E_1) \le \sup(E_1)" />.
            </p>
            <ResultBanner>
              En combinant les 3 inégalités : inf(E₂) ≤ inf(E₁) ≤ sup(E₁) ≤ sup(E₂). (Note : si E₁ = ∅, inf(∅) = ⊤ ≥ ⊥ = sup(∅) renverserait l’inégalité centrale !)
            </ResultBanner>
          </div>
        ),
      },
    ],
  },

  /* ===================== EX 1.8 ===================== */
  {
    id: 'tex-1-8',
    group: 'td1',
    moduleId: 't1',
    ref: 'TD 1 · Ex 1.8',
    title: 'Ordre bien-fondé, ordre dense & théorème du bon ordre',
    prompt: (
      <div className="space-y-1.5">
        <p>
          Un ordre <MathFormula tex="(E, \preceq)" /> est <strong>bien-fondé</strong> s’il n’existe aucune chaîne infinie
          strictement décroissante <MathFormula tex="\dots \prec x_{n+1} \prec x_n \prec \dots \prec x_1" />, et{' '}
          <strong>dense</strong> si <MathFormula tex="\forall x\prec z,\; \exists y,\; x\prec y\prec z" />.
        </p>
        <ol className="list-decimal pl-5 space-y-0.5">
          <li><MathFormula tex="(\mathbb{Q}, \le)" /> est-il bien-fondé ? dense ?</li>
          <li>L’ensemble des mots muni de l’ordre lexicographique (dictionnaire) est-il bien-fondé ? dense ?</li>
          <li>Prouver : bien-ordonné (total + toute partie non vide a un min) ⇔ totalement ordonné ET bien-fondé.</li>
        </ol>
      </div>
    ),
    steps: [
      {
        title: '1. Étude de (ℚ, ≤)',
        body: (
          <div className="space-y-1.5">
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>NON bien-fondé :</strong> la suite <MathFormula tex="x_n = \frac{1}{n}" /> (<MathFormula tex="n \ge 1" />)
                est infinie et strictement décroissante : <MathFormula tex="1 > \frac{1}{2} > \frac{1}{3} > \dots" />.
              </li>
              <li>
                <strong>OUI dense :</strong> pour tous <MathFormula tex="x, z \in \mathbb{Q}" /> avec <MathFormula tex="x < z" />,
                leur moyenne <MathFormula tex="y = \frac{x + z}{2}" /> appartient à <MathFormula tex="\mathbb{Q}" /> et vérifie{' '}
                <MathFormula tex="x < y < z" />.
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: '2. Étude des mots (Σ*, ≤_lex)',
        body: (
          <div className="space-y-1.5">
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>NON bien-fondé :</strong> considérons la suite <MathFormula tex="x_n = a^n b" /> (<MathFormula tex="n \in \mathbb{N}" />).
                Dans l’ordre du dictionnaire :
                <MathFormula block tex="\dots \prec a^{n+1}b \prec a^n b \prec \dots \prec aab \prec ab \prec b" />
                En effet, au premier indice où <MathFormula tex="a^{n+1}b" /> et <MathFormula tex="a^n b" /> diffèrent
                (position <MathFormula tex="n+1" />), le premier a un <MathFormula tex="a" /> et le second un{' '}
                <MathFormula tex="b" />, avec <MathFormula tex="a < b" /> !
              </li>
              <li>
                <strong>NON dense :</strong> on a <MathFormula tex="a \prec aa" />, mais aucun mot n’est strictement compris
                entre <MathFormula tex="a" /> et <MathFormula tex="aa" /> (le plus petit prolongement non vide de{' '}
                <MathFormula tex="a" /> commence par la plus petite lettre <MathFormula tex="a" />).
              </li>
            </ul>
          </div>
        ),
      },
      {
        title: '3. Double implication : Bien-ordonné ⇔ Totalement ordonné et Bien-fondé',
        body: (
          <div className="space-y-2">
            <p>
              <strong>Sens (⇒) :</strong> Supposons <MathFormula tex="E" /> bien-ordonné. Par définition, l’ordre est total.
              Supposons par l’absurde qu’il existe une chaîne infinie décroissante{' '}
              <MathFormula tex="\dots \prec x_{n+1} \prec x_n \prec \dots \prec x_1" />. Posons{' '}
              <MathFormula tex="S = \{x_n \mid n \ge 1\} \neq \emptyset" />. Comme <MathFormula tex="E" /> est bien-ordonné,{' '}
              <MathFormula tex="S" /> possède un plus petit élément <MathFormula tex="x_{n_0}" />. Mais alors{' '}
              <MathFormula tex="x_{n_0+1} \in S" /> vérifie <MathFormula tex="x_{n_0+1} \prec x_{n_0} \preceq x_{n_0+1}" />,
              contradiction ! Donc <MathFormula tex="E" /> est bien-fondé.
            </p>
            <p>
              <strong>Sens (⇐) :</strong> Supposons <MathFormula tex="E" /> totalement ordonné et bien-fondé. Supposons par
              l’absurde qu’il existe une partie non vide <MathFormula tex="S \subseteq E" /> sans plus petit élément. Alors
              pour tout <MathFormula tex="x \in S" />, <MathFormula tex="x" /> n’est pas minimum de <MathFormula tex="S" />,
              donc il existe <MathFormula tex="y \in S" /> tel que <MathFormula tex="x \not\preceq y" />, soit{' '}
              <MathFormula tex="y \prec x" /> puisque l’ordre est <strong>total</strong>. En partant d’un{' '}
              <MathFormula tex="x_1 \in S" /> et en itérant de proche en proche, on construit une chaîne infinie{' '}
              <MathFormula tex="\dots \prec x_{n+1} \prec x_n \prec \dots \prec x_1" />, ce qui contredit le caractère
              bien-fondé de <MathFormula tex="E" /> !
            </p>
            <ResultBanner>CQFD : Bien-ordonné ⇔ Totalement ordonné ∧ Bien-fondé.</ResultBanner>
          </div>
        ),
      },
    ],
  },
];
