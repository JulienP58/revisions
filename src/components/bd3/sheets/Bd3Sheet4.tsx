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

export const Bd3Sheet4: React.FC<{ cloze: boolean; onOpenCalc?: () => void }> = ({
  cloze,
  onOpenCalc,
}) => (
  <div className="space-y-10">
    {/* 1. Pipeline & Statistiques */}
    <section className="space-y-5">
      <SectionHeading
        id="b4-stats"
        num="01"
        title="Les étapes du traitement d’une requête et les statistiques du SGBD"
        subtitle="Comprendre comment une requête SQL déclarative est transformée en un plan d’exécution physique performant grâce au catalogue interne."
      />

      <CourseBlock title="Du SQL déclaratif au plan d’exécution physique">
        <p>
          Le langage SQL est un langage <strong>déclaratif</strong> : l’utilisateur décrit <em>ce qu’il souhaite
          obtenir</em>, sans jamais indiquer au système <em>comment</em> parcourir les fichiers sur le disque ni dans
          quel ordre effectuer les jointures. C’est le moteur de traitement des requêtes du SGBD qui traduit cette
          demande en une suite concrète d’algorithmes de lecture, de filtrage et de jointure.
        </p>
        <p>
          Ce traitement s’effectue toujours en <strong>trois grandes étapes successives</strong> : l’analyse et la
          traduction algébrique, l’optimisation fondée sur les coûts, puis l’exécution effective du plan retenu. Seule
          l’étape centrale d’<strong>optimisation</strong> consulte les statistiques maintenues dans le catalogue du
          SGBD afin de comparer plusieurs plans équivalents et de choisir le moins coûteux en accès disque.
        </p>
      </CourseBlock>

      <FormulaCard
        title="Les 3 étapes du traitement d’une requête SQL"
        tex="\text{Analyse / Traduction} \;\longrightarrow\; \boxed{\textbf{Optimisation (statistiques !)}} \;\longrightarrow\; \text{Exécution}"
        cloze={cloze}
        accent="text-sky-600 dark:text-sky-400"
        note="L’analyse vérifie la syntaxe, les noms de tables/colonnes et les droits, puis produit un premier arbre algébrique. L’optimiseur réécrit cet arbre et choisit les algorithmes physiques en estimant leur coût."
      />

      <SheetTable
        headers={['Objet observé', 'Statistiques collectées par le catalogue du SGBD']}
        rows={[
          [
            <strong>Relations (tables)</strong>,
            'Le nombre total de tuples (cardinalité |R|), le nombre de pages disque occupées (n), la taille moyenne d’un tuple en octets et le facteur de blocage (nombre moyen de tuples par page).',
          ],
          [
            <strong>Attributs (colonnes)</strong>,
            'Le nombre de valeurs distinctes nd(A), les bornes minimale min(A) et maximale max(A), les histogrammes de distribution des valeurs, le nombre de valeurs NULL, ainsi que la présence et la hauteur d’éventuels index B+.',
          ],
        ]}
      />
    </section>

    {/* 2. Coûts des opérateurs */}
    <section className="space-y-5">
      <SectionHeading
        id="b4-couts"
        num="02"
        title="Coût des opérateurs physiques en accès pages disque"
        subtitle="Comparer l’ordre de grandeur des algorithmes de sélection, de projection et de jointure pour une relation R de n pages et une relation S de m pages."
      />

      <CourseBlock title="Pourquoi mesure-t-on le coût en pages disque ?">
        <p>
          Dans un SGBD relationnel, le goulot d’étranglement principal n’est pas le calcul en mémoire centrale, mais les
          entrées-sorties vers le stockage secondaire. On évalue donc le coût d’un opérateur physique d’après le{' '}
          <strong>nombre de pages disque</strong> lues ou écrites (en notant <MathFormula tex="n" /> la taille de{' '}
          <MathFormula tex="R" /> en pages et <MathFormula tex="m" /> celle de <MathFormula tex="S" />). Pour un même
          opérateur logique — par exemple une jointure —, le choix de l’algorithme physique (boucles imbriquées ou
          tri-fusion) et l’existence d’un index peuvent faire passer le coût de quadratique à quasi linéaire.
        </p>
      </CourseBlock>

      <SheetTable
        headers={['Opérateur logique et algorithme physique', 'Ordre de coût', 'Explication détaillée']}
        monoCols={[1]}
        rows={[
          [
            'Sélection sur R par parcours séquentiel',
            'O(n)',
            'Le moteur doit parcourir intégralement les n pages de la table R une par une.',
          ],
          [
            'Sélection sur R avec un index B+ sur l’attribut A',
            'O(log n)',
            'Le moteur descend directement de la racine jusqu’aux feuilles de l’arbre B+, ce qui ne lit que quelques pages.',
          ],
          [
            'Projection de R sans élimination des doublons',
            'O(n)',
            'Un simple balayage linéaire suffit pour extraire les colonnes demandées (sans mot-clé DISTINCT).',
          ],
          [
            'Projection de R avec élimination des doublons par tri',
            'O(n log n)',
            'Il faut trier la relation sur disque afin de rapprocher et supprimer les lignes identiques : le tri externe domine le coût.',
          ],
          [
            'Jointure par boucles imbriquées (Nested Loop) sans index',
            'O(n · m)',
            'Dans le pire cas, pour chaque page de la relation externe R, le moteur relit l’ensemble des m pages de la relation interne S.',
          ],
          [
            'Jointure par boucles imbriquées avec index sur S',
            'O(n · log m)',
            'Pour chaque tuple de R, la recherche dans S exploite l’index. Il faut toujours placer la plus petite relation en boucle externe.',
          ],
          [
            'Jointure par tri-fusion sur deux relations non triées',
            'O(n log n + m log m)',
            'On trie d’abord R, puis S, avant d’effectuer une passe de fusion linéaire sur les deux flux triés.',
          ],
          [
            'Jointure par tri-fusion sur deux relations déjà triées',
            'O(n + m)',
            'Les deux relations étant déjà dans l’ordre de l’attribut de jointure, une unique passe synchronisée suffit.',
          ],
        ]}
      />
    </section>

    {/* 3. Sélectivité & Tailles intermédiaires */}
    <section className="space-y-5">
      <SectionHeading
        id="b4-selectivite"
        num="03"
        title="Sélectivité et estimation de la taille des résultats intermédiaires"
        subtitle="Estimer combien de tuples et combien d’octets traversent chaque nœud d’un plan d’exécution sous hypothèse d’uniformité et d’indépendance."
      />

      <CourseBlock title="Principe du facteur de sélectivité">
        <p>
          Pour décider dans quel ordre exécuter plusieurs filtres ou plusieurs jointures, l’optimiseur doit estimer la
          taille des tables intermédiaires sans exécuter la requête. On définit la <strong>sélectivité</strong>{' '}
          <MathFormula tex="S_\sigma \in [0, 1]" /> d’un prédicat de sélection comme la <em>proportion</em> de tuples
          qui satisfont la condition : la cardinalité estimée du résultat vaut simplement{' '}
          <MathFormula tex="|\sigma_c(R)| = S_\sigma \times |R|" />.
        </p>
        <p>
          Faute d’histogrammes détaillés, le modèle classique du cours repose sur deux hypothèses simplificatrices :
          une <strong>distribution uniforme</strong> des valeurs dans le domaine de chaque attribut, et l’
          <strong>indépendance statistique</strong> entre les conditions portant sur des attributs différents.
        </p>
      </CourseBlock>

      <div className="grid gap-4 md:grid-cols-2">
        <FormulaCard
          title="Formules de sélectivité (égalité, intervalle, ET, OU)"
          tex="\begin{aligned} S_{\sigma(A = v)} &= \frac{1}{nd(A)} \\ S_{\sigma(A > v)} &= \frac{\max(A) - v}{\max(A) - \min(A)} \\ S(c_1 \land c_2) &= S_1 \times S_2 \\ S(c_1 \lor c_2) &= S_1 + S_2 - S_1 \times S_2 \end{aligned}"
          cloze={cloze}
          accent="text-sky-600 dark:text-sky-400"
          note="Sur un domaine discret inclusif (par exemple des années entières entre 2000 et 2010), comptez précisément les valeurs : la condition annee ≥ 2007 retient 4 années sur 11, soit S = 4/11."
        />
        <FormulaCard
          title="Taille estimée d’une jointure et d’une projection"
          tex="\begin{aligned} |R \bowtie S|_{\text{FK}\to\text{PK}} &= |R| \\ |R \bowtie S|_{\text{général}} &= \frac{|R| \cdot |S|}{\max(nd(R.A),\, nd(S.B))} \\ \text{Octets}(\pi_L(R)) &= |R| \times \sum_{A \in L} \text{taille}(A) \end{aligned}"
          cloze={cloze}
          accent="text-violet-600 dark:text-violet-400"
          note="Lorsqu’une clé étrangère de R référence une clé primaire de S, chaque tuple de R trouve exactement un partenaire dans S, d’où une cardinalité égale à |R|. Pour le volume en octets d’un SELECT *, on additionne la largeur des deux tuples (sans compter deux fois la colonne commune en jointure naturelle)."
        />
      </div>

      <KeyPointsList
        title="Heuristiques d’optimisation algébrique (TD 4, exercice 3)"
        items={[
          {
            lead: 'Pousser les sélections (σ) le plus bas possible dans l’arbre',
            text: (
              <span>
                En filtrant chaque table avant les jointures, on réduit drastiquement le nombre de lignes à apparier.
                Pour cela, on décompose d’abord les conjonctions via{' '}
                <MathFormula tex="\sigma_{p_1 \land p_2}(R) \equiv \sigma_{p_1}(\sigma_{p_2}(R))" />, puis on fait
                descendre chaque filtre sur la branche concernée :{' '}
                <MathFormula tex="\sigma_p(R \bowtie S) \equiv \sigma_p(R) \bowtie S" /> dès que <MathFormula tex="p" />{' '}
                ne porte que sur les attributs de <MathFormula tex="R" />.
              </span>
            ),
          },
          {
            lead: 'Pousser les projections (π) juste après les sélections',
            text: (
              <span>
                Éliminer tôt les colonnes inutiles réduit la taille en octets des résultats intermédiaires grâce à la
                règle <MathFormula tex="\pi_L(R \bowtie_c S) \equiv \pi_L\big(\pi_{L_R}(R) \bowtie_c \pi_{L_S}(S)\big)" />.
                Attention toutefois à toujours conserver dans <MathFormula tex="L_R" /> et <MathFormula tex="L_S" />{' '}
                non seulement les colonnes demandées en sortie, mais aussi les colonnes nécessaires à la condition de
                jointure <MathFormula tex="c" />.
              </span>
            ),
          },
          {
            lead: 'Réordonner les jointures en commençant par les plus sélectives',
            text: 'Puisque la jointure est commutative et associative, on exécute en priorité les jointures qui produisent le plus petit nombre de tuples intermédiaires afin d’éviter toute explosion combinatoire.',
          },
        ]}
      />

      <WorkedExample
        tag="TD 4 · Exercice 1"
        title="Simplification booléenne d’un prédicat et comparaison de plans d’exécution"
        prompt={
          <p>
            On considère la requête{' '}
            <code>SELECT titre FROM livres WHERE annee = 2009 OR (annee = 2009 AND id_auteur = 'Gard')</code>, sachant
            qu’il existe un index B+ sur la colonne <code>annee</code>. Que réalise la phase d’optimisation et quels
            plans physiques sont comparés ?
          </p>
        }
      >
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Simplification logique du prédicat :</strong> en algèbre de Boole, la loi d’absorption stipule que{' '}
            <MathFormula tex="A \lor (A \land B) \equiv A" />. Le prédicat redondant se réduit donc immédiatement à la
            condition simple{' '}
            <Cloze active={cloze}>
              <strong><code>annee = 2009</code></strong>
            </Cloze>
            , ce qui évite d’évaluer inutilement la condition sur <code>id_auteur</code>.
          </li>
          <li>
            <strong>Plan physique 1 (sans index) :</strong> un parcours séquentiel complet de la table{' '}
            <code>livres</code> en <MathFormula tex="O(n)" />, suivi de la projection sur <code>titre</code> (également
            linéaire).
          </li>
          <li>
            <strong>Plan physique 2 (avec l’index B+ sur <code>annee</code>) :</strong> une sélection indexée en{' '}
            <MathFormula tex="O(\log n)" /> qui localise directement les pointeurs des livres parus en 2009, suivie de
            la lecture des pages correspondantes et de la projection sur <code>titre</code>. Dès que la sélectivité est
            faible (peu de livres parus en 2009 par rapport au total), ce second plan est largement retenu par
            l’optimiseur.
          </li>
        </ol>
      </WorkedExample>

      <MiniExercise
        title="Estimer une cardinalité et un volume en octets"
        onOpenCalc={onOpenCalc}
        prompt={
          <p>
            Une table <code>auteurs</code> contient <MathFormula tex="T_a = 10\,000" /> tuples de 17 octets chacun, et
            l’attribut <code>labo</code> prend <MathFormula tex="nd(\text{labo}) = 50" /> valeurs distinctes réparties
            de façon uniforme. Estimez la cardinalité ainsi que le volume en octets du résultat de la requête{' '}
            <code>SELECT * FROM auteurs WHERE labo = 'LINA'</code>.
          </p>
        }
        solution={
          <div className="space-y-1.5">
            <p>
              Sous l’hypothèse de distribution uniforme, la sélectivité de l’égalité vaut{' '}
              <MathFormula tex="S_\sigma = \frac{1}{nd(\text{labo})} = \frac{1}{50} = 0{,}02" />.
            </p>
            <p>
              La cardinalité estimée du résultat est donc{' '}
              <MathFormula tex="10\,000 \times 0{,}02 = \mathbf{200\text{ tuples}}" />. Puisque la requête sélectionne
              toutes les colonnes (17 octets par tuple), le volume total vaut{' '}
              <MathFormula tex="200 \times 17 = \mathbf{3\,400\text{ octets}}" />.
            </p>
          </div>
        }
      />
    </section>
  </div>
);
