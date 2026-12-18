---
title: 3ème journée Jumeaux Numériques
type: news
date: "2026-12-10"
draft: false
archives: ["2026-12"]
---

La prochaine journée Jumeaux Numériques du {{% scilog %}} ont eu lieu à Toulouse, le **10 décembre 2026** à la suite de la [journée du programme EDT](https://www.edtlab.fr/en/news/event-2026-12-09-plenary-session).

**Programme**
 
- Accueil (8h45-9h00)
- Introduction (9h00-9h30)
- Le CT JNUM de la SAGIP : une communauté du génie industriel autour du jumeau numérique – Sébastien Henry (9h30-10h15)
- Discussions autour d’un café (10h15-10h30)
- 5 présentations de travaux (20 minutes par présentation) (10h30-12h10)
- Brainstorming pour les ateliers (12h10-12h30)
- Repas
- Ateliers (14h00-15h20)
- Restitution des ateliers (15h20-16h00)
- Clôture (16h00-16h30)

**Les présentations**

- [Introduction](../20261210/1-JJN_dem.pdf) -- Jannik Laval
- [Le CT JNUM de la SAGIP : une communauté du génie industriel autour du jumeau numérique](../20261210/2-2026-CT-JNUM-Journee-GDR-SCILOG-v2.pdf)
	- présenté par Sébastien Henry
	- abstract : Créé fin 2023, le Comité Technique Jumeau Numérique (CT JNUM) de la SAGIP fédère aujourd'hui 135 membres autour d'un manifeste publié en décembre 2024. Ce manifeste structure la recherche selon trois axes : le cycle de vie du jumeau, son ingénierie et l'ingénierie système avec le jumeau. L'intervention présentera les activités du comité, la diversité des travaux de sa communauté et le Challenge national Jumeau Numérique 2026-2027. Elle mettra en avant les verrous partagés avec le génie logiciel : vérification et validation, fidélité, interopérabilité, synchronisation et architectures. Enfin, elle proposera des actions communes avec le GDR SCILOG, dans la continuité du rapprochement avec le GDR GPL inscrit dans le manifeste.	
- [Adaptation du Processus de Conception Centrée Utilisateur aux Interfaces Opérationnelles des Digital Twins : Comment passer d’interfaces et interactions génériques à des spécifiques](../20261210/3-Philippe_Palanque_EDT_SciLog_Toulouse_2026.pdf)
	- présenté par Philippe Palanque
	- abstract : Les jumeaux numériques sont des outils particulièrement efficaces pour permettre aux opérateurs d’effectuer des tâches qui seraient impossibles à réaliser sur le jumeau physique. Par exemple, ces tâches peuvent être réalisées sur les données collectées par le digital twin (e.g. exploration ou prédiction) mais aussi indirectement sur le jumeau physique (e.g. commande et monitoring). Pour rendre les interfaces des jumeaux numériques efficaces et performantes, les interfaces des jumeaux numériques doivent être conçues, construites et évaluées. De part leur nature, les processus standard de conception d’interfaces ne sont pas adaptés à ces usages multiples et doivent être adaptés. Cette présentation proposera une adaptation du processus de Conception Centrée Utilisateur du standard ISO 9241 part 210 aux jumeaux numériques. Nous utiliserons le jumeau numérique de la grille électrique du Luxembourg comme exemple concret.
- [Multiverse-DT: A Generic Multiverse Software Infrastructure for Digital Twins]()
	- présenté par Ikram Yousfi
	- abstract : "Multiverse-DT: A Generic Multiverse Software Infrastructure for Digital Twins
Testing an idea on a reference system is slow, costly and sometimes impossible to undo. In our use case, a bioreactor, a biologist starts an experiment and waits for hours. Sometimes the result only comes after manual work in the laboratory. A digital twin could answer much faster, but the reference system could be represented by several models, which may give different answers. One run of such twin only shows one possible future. Deciding what to apply to the reference system therefore requires comparing several runs. 
We propose to use the multiverse concept for digital twins, where several timelines of the same twin exist side by side. One timeline monitors the real experiment and mirrors what is happening in reality. The others are created on purpose. Each starts from a configuration, which gathers the models, parameters of the twin and the environment it is in. A scenario of actions and events then drives it over time.
The user can explore many possible futures of the same experiment without touching the reference system. Because each timeline keeps its whole run, the user can compare the timelines and apply analyses to them. The conclusions and decisions drawn from these analyses are carried back to the reference system.
"
- [Engineering DT: LLMs and MBSSE driven approach](../20261210/5-Presentation_EDT_Maha.pdf)
	- présenté par Maha Moujahed
	- abstract : "Energy systems are safety-critical, yet they are often designed on estimates and analysed only once in operation. Formal methods could catch errors earlier, but energy and formal-methods experts rarely share a common language, and while large language models (LLMs) make model-based systems engineering more accessible, the models they produce carry no formal guarantees.
This ongoing PhD work explores how LLMs can help build verified models of energy systems within a digital-twin approach."
- [Testing the Validator: A Framework for Assessing Digital Twin Fidelity](../20261210/6-Samah_journee_JN.pdf)
	- présenté par Samah Zebboudj
	- abstract : A digital twin is kept in correspondence with a physical system so that it can monitor it, predict
its behaviour and, in closed loop, act on it. Twins are increasingly used to judge the system they
mirror, to detect a failure, trigger a recovery, or try a change before it is applied. In that role
the twin is a validator, and its verdict drives decisions on the physical system.
That verdict is only as good as the twin. A twin can run without error and still give wrong
verdicts because it no longer behaves like its physical counterpart. Both sides also change over
the twin’s operational life: the physical system wears and is recalibrated, while the twin is
updated and reconfigured. Keeping a twin in operational condition therefore requires validating
it throughout that life.
Validating a twin differs from validating a model against a fixed dataset. First, the referent is
the physical system itself: observable at any time, but never giving the same trace twice. No
specification states how close the twin must be, so fidelity is usually a distance compared with a
tolerance chosen by the analyst. If that tolerance is tighter than the system’s own variation, it
rejects even a perfect twin; if it is much looser, it accepts flawed ones.
Second, the referent is reached only through data. Sensors are imperfect, and the same data
feed the twin, may recalibrate it, and serve as evidence of its validity. Third, a twin is software,
data and models, and each layer can fail on its own with the same symptom: a twin that lags
may run an outdated build, receive late data or contain slow dynamics. Measuring fidelity alone
blames the model by default. Finally, the stakes grow with coupling: a faulty twin that only
observes may mislead an analysis, while one that acts can carry its errors into the control loop.
We address these difficulties by testing the twin in a declared context, against a tolerance
drawn from the physical system itself, and by checking its software and data before its fidelity.
Synchronization sets the test context. Before testing, we declare the referent, which defines
conformity without being assumed error-free, and the coupling class, that is, how the two sides
are synchronized. In C1 (offline replay), the twin is run after the fact on recorded data. In C2
(parallel execution), it runs alongside the physical system on live data, without acting on it. In
C3 (closed loop), its outputs are sent back to the physical system and act on it. The class decides
which tests apply: in C1, for instance, there is no live data path, so there is no link to test.
The tolerance comes from the referent itself. The same scenario is executed several times, and the
90th percentile of pairwise distances between executions forms a repeatability band B. Comparing
the twin’s deviation d with B gives two verdicts: non-conformant (d > B), or conformant within
a declared validity domain (scenario, window, coupling class, measurement setup).
This comparison is the last of three ordered, non-compensatory gates: D1, software testing (did
the twin run from the intended build and produce a usable trace for a scenario it claims to
support?), D2, data testing (is the state exchanged with the physical system fresh, complete,
ordered and intact?), and D3, model testing (does the twin agree with the referent within the
repeatability band?). A failure stops the test at that gate, and no fidelity score can make up for
it.

**Lieu de rassemblement**

INP Toulouse, ENSEEIHT

**Quelques chiffres**
- 31 personnes sur site
- 6 personnes à distance

**Informations**

Sponsored by CNRS

![Logo CNRS](../20261210/LOGO_CNRS_BLEU.png "{width='50'}")
