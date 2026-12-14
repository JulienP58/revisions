import React from 'react';
import { MathFormula } from '../../MathText';
import { Cloze } from '../../Cloze';
import {
  Callout,
  CourseBlock,
  FormulaCard,
  KeyPointsList,
  MiniExercise,
  SectionHeading,
  SheetTable,
  WorkedExample,
} from '../../sheets/SheetPrimitives';
import { BPlusAfterInsert8Svg, BPlusFig1Svg } from '../Bd3Visuals';

export const Bd3Sheet5: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-10">
    {/* 1. Taxonomie des index */}
    <section className="space-y-5">
      <SectionHeading
        id="b5-types"
        num="01"
        title="Les 5 types d’index dans un SGBD (TD 5, exercice 1)"
        subtitle="Distinguer clairement les index primaires et secondaires, les structures denses et clairsemées, ainsi que l’intérêt des index multiniveaux."
      />

      <CourseBlock title="À quoi sert un index sur disque ?">
        <p>
          Sans structure d’accès auxiliaire, retrouver un enregistrement particulier dans un fichier non trié oblige le
          SGBD à parcourir séquentiellement la moitié des pages en moyenne, voire la totalité. Un <strong>index</strong>{' '}
          est un fichier auxiliaire composé d’entrées de la forme <code>(valeur de clé, pointeur)</code>, beaucoup plus
          compact que la table complète, qui permet de localiser directement la page disque contenant les données
          recherchées.
        </p>
        <p>
          On classe les index selon trois axes complémentaires : le lien avec l’ordre physique du fichier de données
          (<em>primaire</em> ou <em>secondaire</em>), la granularité des entrées stockées (<em>dense</em> ou{' '}
          <em>clairsemé</em>), et la présence éventuelle d’une hiérarchie d’index empilés les uns sur les autres
          (<em>index multiniveaux</em>).
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Type d’index', 'Définition précise', 'Contraintes et cas d’usage']}
        rows={[
          [
            <strong>Index primaire</strong>,
            'Index construit sur l’attribut (généralement la clé) selon lequel le fichier de données est physiquement trié sur le disque.',
            'Une table ne peut posséder au plus qu’un seul index primaire, puisque les données ne peuvent être triées physiquement que selon un seul ordre à la fois.',
          ],
          [
            <strong>Index secondaire</strong>,
            'Index construit sur un attribut selon lequel le fichier de données n’est pas trié physiquement.',
            'Une table peut posséder autant d’index secondaires que nécessaire (par exemple sur le nom ou le laboratoire). Un index secondaire est obligatoirement dense.',
          ],
          [
            <strong>Index dense</strong>,
            'Index contenant une entrée (clé, pointeur) pour chaque tuple — ou chaque valeur distincte de clé — présent dans le fichier de données.',
            'Indispensable pour tout index secondaire. Il occupe plus de place qu’un index clairsemé, mais permet de répondre à certaines requêtes d’existence sans même ouvrir le fichier de données.',
          ],
          [
            <strong>Index clairsemé</strong>,
            'Index contenant une seule entrée par bloc disque du fichier de données, pointant généralement vers la plus petite clé du bloc.',
            'Beaucoup plus compact et rapide à parcourir, mais il exige impérativement que le fichier de données soit physiquement trié (il ne peut donc être que primaire).',
          ],
          [
            <strong>Index multiniveaux</strong>,
            'Index clairsemé construit par-dessus un premier fichier d’index lorsque celui-ci devient lui-même trop volumineux pour tenir sur quelques blocs.',
            'Réduit la recherche à un nombre logarithmique d’accès disque. L’arbre B+ est la forme équilibrée et dynamique d’un index multiniveaux.',
          ],
        ]}
      />
    </section>

    {/* 2. Formules Arbres B+ */}
    <section className="space-y-5">
      <SectionHeading
        id="b5-bplus"
        num="02"
        title="Arbres B+ : structure, capacité de bloc et taux de remplissage"
        subtitle="Conventions de Garcia-Molina, Ullman et Widom utilisées en cours : soit n le nombre maximal de clés stockées dans un bloc de l’arbre."
      />

      <CourseBlock title="Pourquoi les SGBD utilisent-ils des arbres B+ plutôt que des arbres binaires ?">
        <p>
          Contrairement à un arbre binaire de recherche en mémoire vive où chaque nœud ne possède que deux fils, un{' '}
          <strong>arbre B+</strong> est conçu pour correspondre exactement à la taille d’un <strong>bloc disque</strong>{' '}
          (par exemple 4 Ko ou 8 Ko). Chaque bloc interne peut ainsi contenir plusieurs centaines de clés de routage et
          de pointeurs, ce qui produit un arbre extrêmement large et très peu profond : même pour des millions de
          lignes, la hauteur dépasse rarement 3 ou 4 niveaux, soit 3 ou 4 lectures disque par recherche.
        </p>
        <p>
          De plus, un arbre B+ présente deux particularités majeures : <strong>toutes les feuilles se trouvent à la même
          profondeur</strong> (l’arbre reste toujours parfaitement équilibré lors des insertions et suppressions), et{' '}
          <strong>toutes les clés de données résident dans les feuilles</strong>, qui sont chaînées entre elles de
          gauche à droite pour accélérer les recherches par intervalle (<code>BETWEEN</code>, <code>&gt;=</code>, etc.).
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Type de nœud', 'Pointeurs maximum', 'Pointeurs minimum', 'Clés minimum']}
        monoCols={[1, 2, 3]}
        rows={[
          [<strong>Racine (non feuille)</strong>, 'n + 1', '2', '1'],
          [<strong>Nœud intermédiaire</strong>, 'n + 1', '⌈(n + 1) / 2⌉', '⌈(n + 1) / 2⌉ − 1'],
          [
            <strong>Feuille</strong>,
            'n pointeurs de données + 1 suivant',
            '⌊(n + 1) / 2⌋ données (+ 1 suivant)',
            '⌊(n + 1) / 2⌋ (= ⌈n / 2⌉)',
          ],
        ]}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Calcul de la capacité n d’un bloc disque de B octets (TD 5, Q10)"
          tex="k\cdot n + p\cdot (n + 1) \le B \implies n = \left\lfloor \frac{B - p}{k + p} \right\rfloor"
          cloze={cloze}
          accent="text-amber-600 dark:text-amber-400"
          note="Où k est la taille d’une clé en octets et p la taille d’un pointeur. Par exemple, pour un bloc B = 8 192 octets avec k = 4 octets et p = 4 octets, on résout 8n + 4 ≤ 8 192, ce qui donne exactement n = 1 023 clés par nœud."
        />
        <FormulaCard
          title="Règle de routage dans un nœud interne [k1 | k2 | k3] (TD 5, Q7)"
          tex="P_0 : k < k_1 \quad|\quad P_1 : k_1 \le k < k_2 \quad|\quad P_2 : k_2 \le k < k_3 \quad|\quad P_3 : k \ge k_3"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Règle d’or du cours : une clé strictement inférieure au séparateur part à gauche, tandis qu’une clé supérieure ou égale au séparateur (≥) suit toujours le pointeur de droite."
        />
      </div>

      <Callout type="trap" title="Piège classique d’examen : distinguer Copy-Up (feuille) et Push-Up (nœud interne)">
        <p>
          Lorsqu’une insertion provoque le débordement d’une <strong>feuille</strong>, celle-ci éclate en deux feuilles
          et la plus petite clé de la nouvelle feuille droite est{' '}
          <Cloze active={cloze}>
            <strong>copiée (Copy-Up)</strong>
          </Cloze>{' '}
          dans le nœud parent : elle <strong>reste présente dans la feuille</strong>, car les feuilles doivent toujours
          contenir l’intégralité des clés de la table.
        </p>
        <p>
          En revanche, lorsqu’un <strong>nœud interne ou la racine</strong> déborde et éclate en deux, la clé médiane
          est{' '}
          <Cloze active={cloze}>
            <strong>déplacée vers le haut (Push-Up)</strong>
          </Cloze>{' '}
          dans le parent : elle disparaît des deux nœuds fils internes créés, car elle n’y servait que de séparateur de
          routage.
        </p>
      </Callout>
    </section>

    {/* 3. Exemple visuel Fig 1 */}
    <section className="space-y-5">
      <SectionHeading
        id="b5-fig1"
        num="03"
        title="Insertions pas à pas sur l’arbre B+ de la Figure 1 (TD 5, Q11 à Q14)"
        subtitle="Suivre concrètement un éclatement de feuille (Copy-Up) puis une propagation jusqu’à la création d’une nouvelle racine (Push-Up)."
      />

      <CourseBlock title="Observer l’état initial de la Figure 1">
        <p>
          Dans l’arbre B+ de la Figure 1 ci-dessous, chaque bloc peut contenir au maximum <MathFormula tex="n = 4" />{' '}
          clés. La racine actuelle contient 3 séparateurs (<code>14</code>, <code>24</code>, <code>33</code>) et
          pointe vers 4 feuilles chaînées. Chaque clé suivie d’une astérisque (par exemple <code>24*</code>) représente
          une entrée de feuille associée au pointeur vers l’enregistrement correspondant dans le fichier de données.
        </p>
      </CourseBlock>

      <BPlusFig1Svg />

      <WorkedExample
        tag="TD 5 · Question 11"
        title="Insertions successives des clés 28, 20 puis 8 dans la Figure 1"
        prompt={
          <p>
            En partant de l’arbre B+ de la Figure 1 (<MathFormula tex="n = 4" /> clés par bloc), insérez successivement
            les clés <strong>28</strong>, <strong>20</strong> puis <strong>8</strong> en détaillant chaque éclatement
            de nœud.
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
          <li>
            <strong>Insertion de 28 (cas simple sans éclatement) :</strong> comme{' '}
            <MathFormula tex="24 \le 28 < 33" />, le routage mène directement à la troisième feuille{' '}
            <code>[24*, 27*, 29*, _]</code>, qui dispose encore d’un emplacement libre. La clé s’insère simplement dans
            l’ordre croissant : <code>[24*, 27*, 28*, 29*]</code>.
          </li>
          <li>
            <strong>Insertion de 20 (éclatement d’une feuille par Copy-Up) :</strong> comme{' '}
            <MathFormula tex="14 \le 20 < 24" />, on atteint la deuxième feuille <code>[14*, 16*, 19*, 22*]</code>, qui
            est déjà pleine. Les 5 clés ordonnées <code>(14*, 16*, 19*, 20*, 22*)</code> sont réparties en deux
            feuilles : <code>[14*, 16*]</code> à gauche et <code>[19*, 20*, 22*]</code> à droite. La plus petite clé de
            droite (<code>19</code>) est <strong>copiée (Copy-Up)</strong> dans la racine, qui devient{' '}
            <code>[14 | 19 | 24 | 33]</code> et se retrouve désormais pleine.
          </li>
          <li>
            <strong>Insertion de 8 (double éclatement : Copy-Up puis Push-Up de la racine) :</strong> comme{' '}
            <MathFormula tex="8 < 14" />, on atteint la première feuille pleine <code>[2*, 3*, 5*, 7*]</code>. Elle
            éclate en <code>[2*, 3*]</code> et <code>[5*, 7*, 8*]</code>, et la clé <code>5</code> remonte par{' '}
            <strong>Copy-Up</strong> vers la racine. Or la racine ne peut pas contenir les 5 séparateurs{' '}
            <code>[5 | 14 | 19 | 24 | 33]</code> : elle éclate à son tour en deux nœuds internes <code>[5 | 14]</code>{' '}
            et <code>[24 | 33]</code>, tandis que la clé médiane <code>19</code> est{' '}
            <strong>déplacée (Push-Up)</strong> dans une toute nouvelle racine <code>[19]</code>. La hauteur de l’arbre
            augmente ainsi d’un niveau, comme l’illustre le schéma final ci-dessous.
          </li>
        </ol>
        <BPlusAfterInsert8Svg />
      </WorkedExample>

      <KeyPointsList
        title="Rappel sur la suppression dans un arbre B+"
        items={[
          {
            lead: 'Cas sans sous-remplissage',
            text: (
              <span>
                Si la feuille conserve au moins <MathFormula tex="\lfloor (n + 1)/2 \rfloor" /> clés après suppression,
                l’opération s’arrête immédiatement (il n’est pas nécessaire de modifier un séparateur interne si la clé
                supprimée y figure encore en simple guide de routage).
              </span>
            ),
          },
          {
            lead: 'Redistribution (emprunt à une feuille voisine)',
            text: 'Si la feuille passe sous le seuil minimal mais qu’une feuille sœur adjacente possède au moins une clé au-delà de son minimum, on lui emprunte une clé et on met à jour le séparateur dans le nœud parent.',
          },
          {
            lead: 'Fusion de deux feuilles',
            text: 'Si aucune feuille sœur ne peut prêter de clé, on fusionne les deux feuilles voisines en un seul bloc et l’on supprime le séparateur correspondant dans le parent (ce qui peut éventuellement se propager vers le haut).',
          },
        ]}
      />

      <MiniExercise
        title="Calculer la capacité minimale et maximale d’un arbre B+ à 3 niveaux (TD 5, Q8 et Q9)"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Un arbre B+ d’ordre <MathFormula tex="n = 5" /> clés par bloc possède 2 niveaux en dessous de la racine
            (autrement dit : un niveau racine, un niveau de nœuds internes et un niveau de feuilles). Calculez le nombre
            maximal et le nombre minimal de clés qui peuvent être indexées dans cet arbre.
          </p>
        }
        solution={
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Nombre maximal de clés :</strong> la racine possède au plus <MathFormula tex="n + 1 = 6" />{' '}
              pointeurs vers 6 nœuds internes. Chacun de ces 6 nœuds internes pointe au plus vers 6 feuilles, ce qui
              donne <MathFormula tex="6 \times 6 = 36" /> feuilles. Chaque feuille contenant au maximum 5 clés, l’arbre
              peut indexer au plus <MathFormula tex="36 \times 5 = \mathbf{180\text{ clés}}" />.
            </li>
            <li>
              <strong>Nombre minimal de clés :</strong> la racine (non feuille) possède au moins 2 pointeurs vers 2 nœuds
              internes. Chaque nœud interne possède au moins{' '}
              <MathFormula tex="\lceil (5 + 1)/2 \rceil = 3" /> pointeurs, ce qui impose au moins{' '}
              <MathFormula tex="2 \times 3 = 6" /> feuilles. Enfin, chaque feuille stocke au moins{' '}
              <MathFormula tex="\lfloor (5 + 1)/2 \rfloor = 3" /> clés, soit un minimum global de{' '}
              <MathFormula tex="6 \times 3 = \mathbf{18\text{ clés}}" />.
            </li>
          </ul>
        }
      />
    </section>
  </div>
);
