export type Language = 'fr' | 'en';

export const cvData = {
  fr: {
    nav: {
      about: "À propos",
      education: "Formation",
      experience: "Expérience",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
      resume: "Télécharger CV",
      languages: "Langues"
    },
    personal: {
      name: "Mortada MOGHAZY",
      title: "Candidat Thèse - Robotique, AI & Contrôle (Fin 2026)",
      summary: "Diplômé de Master 2 en Systèmes Robotiques Mobiles et Autonomes, actuellement Stagiaire Chercheur au GIPSA-lab (CNRS / UGA), travaillant sur le suivi d'objets écoénergétique via la Commande Prédictive. À la recherche d'un poste en thèse en robotique, systèmes autonomes ou commande intelligente à partir de fin 2026.",
      email: "mortada-amr-mohamed.moghazy@grenoble-inp.org",
      phone: "+33 7 67 32 64 74",
      location: "Grenoble, France",
      linkedin: "https://www.linkedin.com/in/mortada-moghazy-886971282",
      github: "https://github.com/mortadamoghazy",
      resumeUrl: "https://drive.google.com/uc?export=download&id=1Ad58Swt_KyT6eA9H_T7V-yGjQnL8Comu"
    },
    education: [
      {
        degree: "Master 2 -- Mobile Autonomous Robotic Systems (MARS)",
        institution: "Grenoble INP -- ENSE3",
        location: "Grenoble, France",
        date: "2025 -- présent",
        details: "Moyenne : 15,5/20"
      },
      {
        degree: "B.Eng. Mécatronique & Génie Robotique",
        institution: "Alexandria University",
        location: "Alexandrie, Égypte",
        date: "2020 -- 2025",
        details: "GPA : 3,62/4"
      }
    ],
    experience: [
      {
        title: "Stagiaire Chercheur -- Suivi d'Objets Écoénergétique via MPC",
        company: "GIPSA-lab, CNRS / Université Grenoble Alpes",
        location: "Grenoble, France",
        date: "Avr. 2026 -- présent",
        tags: ["MPC", "Vision par Ordinateur", "Filtre de Kalman", "YOLOv8", "DeepSORT", "ByteTrack", "RT-DETR", "Python"],
        description: [
          "Développement d'une chaîne de contrôle adaptatif du taux de traitement intégrant la détection d'objets (RT-DETR / YOLOv8) et le suivi multi-objets (DeepSORT / ByteTrack) sur des benchmarks standard.",
          "Conception d'un cadre d'optimisation MPC piloté par des estimations d'incertitude du filtre de Kalman en temps réel pour ajuster dynamiquement le taux de traitement et quantifier les compromis énergie--précision."
        ]
      },
      {
        title: "Stagiaire Ingénieur Mécanique",
        company: "Mantrac Group",
        location: "Alexandrie, Égypte",
        date: "2024",
        tags: ["Moteurs Diesel", "Hydraulique", "Groupe Motopropulseur", "Caterpillar", "Maintenance Préventive"],
        description: [
          "Diagnostics et maintenance préventive sur moteurs diesel (compression, alimentation carburant, tests d'injecteurs), dépannage de circuits hydrauliques (pompes, vannes de contrôle, actionneurs), et étude des sous-systèmes de transmission, y compris convertisseurs de couple, différentiels et réducteurs finaux."
        ]
      },
      {
        title: "Stagiaire Ingénieur Maintenance Lignes Pétrolières",
        company: "PetroMaint",
        location: "Alexandrie, Égypte",
        date: "2024",
        tags: ["Équipements Statiques", "Équipements Rotatifs", "Systèmes de Tuyauterie", "Maintenance Industrielle"],
        description: [
          "Stage sur des sites d'infrastructure pétrolière couvrant les équipements statiques (réservoirs sous pression, échangeurs de chaleur — normes ASME, évaluation d'épaisseur) et les équipements rotatifs (pompes centrifuges et volumétriques, ventilateurs, moteurs). Étude des systèmes de tuyauterie industrielle : codes couleurs, spécifications de classe, brides et documentation de maintenance."
        ]
      },
      {
        title: "Stagiaire Gestion de Projets Industriels",
        company: "Guardian Glass",
        location: "Le Caire, Égypte",
        date: "2023",
        tags: ["Gestion de Projets", "Analyse de Risques", "Chaîne Logistique", "Agile", "Waterfall"],
        description: [
          "Intégré au département de gestion de projets d'une usine de verre plat. Contribution à des projets industriels via l'analyse de risques, la coordination de la chaîne logistique et le suivi des délais d'approvisionnement. Étude des méthodologies Waterfall et Agile, participation à des réunions transversales entre ingénierie, achats et opérations."
        ]
      }
    ],


    projects: [
      {
        title: "Drone Autonome – Livraison Médicale en Milieu Extérieur Sans GPS",
        context: "European Robotics League",
        date: "2026 – présent",
        tags: ["YOLOv8", "TensorRT FP16", "ByteTrack", "RealSense D435", "Isaac ROS", "Jetson Orin Nano", "Fusion de Capteurs", "IA Embarquée"],
        description: "Détecteur YOLOv8m personnalisé, affiné sur un ensemble de données de mannequins annoté manuellement dans diverses conditions d'éclairage extérieur et d'occlusion. Le modèle entraîné a été exporté vers ONNX, optimisé avec la quantification TensorRT FP16 et déployé sur une Jetson Orin Nano via Isaac ROS, atteignant une inférence en temps réel tout en respectant le budget énergétique du drone. ByteTrack a été intégré en aval pour assurer l'identité des cibles à travers les images à l'aide d'une association basée sur l'IoU et du filtre de Kalman durant les pertes de détection. Une Intel RealSense D435 a fourni des images RGB-D alignées ; la position 3D de la cible a été calculée en projetant le centreide de chaque détection sur la carte de profondeur et transformée dans le référentiel du drone via une matrice extrinsèque calibrée — transmise au contrôleur de position en l'absence de GPS."
      },
      {
        title: "Évitement de Collision Véhicule–Vélo : CFTOC + MPC Robuste",
        context: "Grenoble INP – ENSE3",
        date: "2026",
        tags: ["CFTOC", "MPC Robuste", "CVXPY", "Python", "Monte Carlo", "Véhicules Autonomes"],
        description: "Le véhicule égo et le cycliste sont modélisés comme des systèmes de masses ponctuelles couplés avec une dynamique longitudinale en double-intégrateur. Une CFTOC est résolue hors ligne sur une grille discrétisée de l'espace d'états (position et vitesse relatives), classifiant chaque état comme PASSER ou S'ARRÊTER en minimisant un coût pénalisant le risque de collision et les arrêts inutiles — générant une carte de stratégie interrogeable en temps réel. Le contrôleur en ligne est un MPC à horizon glissant avec des contraintes de sécurité variables dans le temps qui se resserrent en fonction du temps-avant-conflit estimé. La formulation a été étendue à un MPC Robuste en remplaçant la prédiction nominale du cycliste par un polytope de perturbation maximale bornée sur son accélération, garantissant le respect des contraintes pour toutes les réalisations dans l'incertitude bornée. La politique a été évaluée via la simulation de Monte Carlo de trajectoires cyclistes aléatoires."
      },
      {
        title: "Suivi de Trajectoire de Véhicule Autonome via MPC",
        context: "Grenoble INP – ENSE3",
        date: "2025 – 2026",
        tags: ["MPC", "YALMIP", "MATLAB", "Simulink", "Modèle Bicyclette", "Pacejka", "Pure Pursuit", "Dynamique non linéaire"],
        description: "Le véhicule est modélisé selon un modèle non linéaire à simple trace (bicyclette) à quatre états : vitesse longitudinale, vitesse latérale, taux de lacet et angle de lacet. Les forces de pneus latérales utilisent la Formule Magique de Pacejka capturant la saturation non linéaire à grand angle de glissement au niveau de la zone de contact. Les forces longitudinales utilisent le modèle Buck-Hardt prenant en compte le couplage accélération/adhérence. Le modèle non linéaire complet est implémenté sous MATLAB/Simulink/Simscape et linéarisé à chaque point d'opération pour la conception de l'MPC. La commande longitudinale exploite un PI avec pré-compensation de pente, suivant un profil de vitesse issu de la courbure du circuit — réduisant la vitesse aux sections serrées. Le contrôle latéral repose sur un MPC linéaire variable dans le temps avec YALMIP, résolvant un QP sous contraintes utilisant l'erreur latérale linéarisée. Le vecteur d'état est l'écart latéral et l'erreur de cap. La trajectoire provient d'une spline lissée au centre du Circuit de Barcelone-Catalunya. Le Pure Pursuit a également été implémenté en parallèle par comparaison géométrique."
      },
      {
        title: "Outil Interactif de Gestion de Projets et Ressources",
        context: "Grenoble INP – ENSE3",
        date: "2026",
        tags: ["Python", "Analyse de Données", "Automatisation Excel", "Tableau de Bord", "openpyxl", "Plotly"],
        description: "De nombreuses petites ONG gèrent leurs budgets et ressources RH sur Excel, sans grande capacité de prévision. Cet outil en Python a été conçu pour lire directement les fichiers Excel existants et offrir des analyses opérationnelles sans connaissances techniques. Il assure la consolidation automatique des données, le calcul des coûts, les prévisions de budget, les scénarios simulation (what-if) par curseurs interactifs et des tableaux de bord en Plotly pour faciliter la présentation aux parties prenantes."
      },
      {
        title: "Robot de Service à Domicile : ROS2, SLAM, Navigation et Vision",
        context: "Université d'Alexandrie",
        date: "2024 – 2025",
        tags: ["ROS2", "SLAM Toolbox", "Cartographer", "Nav2", "Gazebo", "LiDAR", "Arbres de Comportement", "Python"],
        description: "La stack d'autonomie complète opère sous ROS2 Humble, validée d'abord sous Gazebo avant déploiement matériel. En simulation, la vérité terrain de Gazebo a servi de référence pour deux backend SLAM : SLAM Toolbox (mode asynchrone, ICP et Ceres) et Cartographer (bouclage par approche de sous-cartes), en évaluant la cohérence des cartes et la localisation. Nav2 a été configuré avec le planificateur global NavFn sur la carte de coûts initiale, et le planificateur local DWB pour l'évitement d'obstacles dynamiques. La carte de coûts globale inclut l'inflation, tandis que la carte locale fusionne en direct sur une fenêtre glissante les scans LiDAR de manière réactive. La navigation est pilotée par un Arbre de Comportements (Behaviour Tree) avec des routines de récupération (spin-in-place, recul, dégagement du costmap) en cas de défaillance. Les paramètres validés ont ensuite été transférés à la plateforme avec un minimum de réajustements."
      },
      {
        title: "Estimation de Profondeur Stéréo : SAD/SSD + Prog. Dynamique",
        context: "Grenoble INP – ENSE3",
        date: "2025",
        tags: ["Vision Stéréo", "Estimation de Disparité", "Programmation Dynamique", "Python", "OpenCV"],
        description: "À partir d'une paire d'images stéréo rectifiées, le but était de reconstruire une carte de profondeur dense en calculant une valeur de disparité par pixel. Deux fonctions de coût de matching de blocs (SAD et SSD) ont été comparées. L'approche pixel par pixel naïve a été améliorée avec une optimisation globale sur chaque scanline en utilisant la programmation dynamique, imposant des contraintes d'ordre spatial et pénalisant les discontinuités de disparité pour fortement améliorer la consistance aux bords et sur les zones peu texturées."
      },
      {
        title: "Robot Autonome Ramasseur de Balles",
        context: "Université d'Alexandrie",
        date: "2024",
        tags: ["OpenCV", "Arduino", "SolidWorks", "Contrôle Moteur", "Vision par Ordinateur"],
        description: "Conception mécanique et logicielle complète d'un robot autonome chargé de détecter, approcher et ramasser des balles éparpillées sur un terrain. Mécanisme modélisé et fabriqué à partir de SolidWorks. Le contrôle moteur a été implémenté sur Arduino (asservissement PID). Le système de vision, exécuté sur Raspberry Pi avec OpenCV, s'est appuyé sur une segmentation de seuil en couleur dans l'espace HSV pour isoler les balles et générer les commandes de correction de direction. Le robot a fonctionné avec une autonomie totale lors du déploiement."
      },
      {
        title: "Robot Sumo de Compétition",
        context: "Université d'Alexandrie",
        date: "2024",
        tags: ["Intégration Capteurs", "Arduino", "Comportement Autonome", "Robotique Compétitive"],
        description: "Robot conçu pour le combat sumo autonome consistant à détecter et pousser l'adversaire hors d'un cercle sans aucun contrôle humain à distance, nécessitant de réelles contraintes en temps réel. Le système embarqué incluait des capteurs infrarouges (proximité et ligne). La logique a mis en œuvre une machine à états finis avec plusieurs modes (Recherche, Attaque, Retraite) avec règles de priorité lors de l'évitement du bord. La solution fut programmée en bare-metal C sur un microcontrôleur AVR avec un temps de boucle inframilliseconde."
      },
      {
        title: "Bras Robotique : Cinématique, Dynamique et Planification de Trajectoire",
        context: "Université d'Alexandrie",
        date: "2024",
        tags: ["MATLAB", "Simulink", "Cinématique Directe", "Cinématique Inverse", "Dynamique", "Planification de Trajectoire", "SolidWorks"],
        description: "Conception d'un bras robotique multi-DDL sous SolidWorks puis développement d'un modèle cinématique et dynamique complet sous MATLAB/Simulink. La cinématique directe a été dérivée par la convention de Denavit–Hartenberg ; la cinématique inverse a été résolue analytiquement et numériquement. La modélisation dynamique a utilisé la formulation lagrangienne pour dériver les équations du mouvement (inertie, Coriolis, centrifuge, gravité). La planification de trajectoire a employé des polynômes cubiques et quintiques en espace articulaire, garantissant un mouvement lisse et limité en jerk entre les points de passage."
      },
      {
        title: "Modélisation et Commande de Système de Suspension",
        context: "Université d'Alexandrie",
        date: "2024",
        tags: ["MATLAB", "Simulink", "Systèmes de Commande", "Vibration", "Suspension Active", "PID"],
        description: "Modélisation d'un système de suspension quart-de-véhicule sous MATLAB/Simulink capturant la dynamique masse-ressort-amortisseur soumise à des excitations routières. L'analyse fréquentielle a caractérisé les fréquences naturelles et les taux d'amortissement. Un contrôleur de suspension active a ensuite été conçu pour ajuster la force d'amortissement selon l'accélération verticale mesurée et la déflexion de suspension, validé sur divers profils routiers."
      }
    ],

    skills: {
      programming: "Python, C/C++, C embarqué, MATLAB, YALMIP",
      robotics: "ROS2, SLAM, Nav2, PyTorch, OpenCV, YOLOv8, DeepSORT, ByteTrack, TensorRT",
      hardware: "Jetson Orin Nano, Raspberry Pi, Arduino, AVR, microcontrôleur 8051",
      tools: "Linux, Git, ROS/ROS2, SOLIDWORKS, MATLAB Simulink/Simscape, VS Code, Eclipse"
    },
    extracurricular: [
      {
        title: "Entraîneur de Gymnastique",
        organization: "Royal Gymnastics Services Center",
        date: "2021 -- 2025"
      },
      {
        title: "Instructeur de Musique",
        organization: "Cours privés & Membre du groupe",
        date: "2019 -- 2025",
        link: "https://www.instagram.com/_bandetta_?igsh=eHBmemtnem1mN3pm"
      }
    ],
    languages: "Français (DELF B2), Anglais (IELTS C1), Arabe (Langue maternelle)",
    contactForm: {
      title: "Me Contacter",
      name: "Votre Nom",
      email: "Votre Email",
      message: "Votre Message",
      send: "Envoyer",
      success: "Message envoyé avec succès!",
      error: "Une erreur est survenue."
    }
  },
  en: {
    nav: {
      about: "About",
      education: "Education",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      resume: "Download CV",
      languages: "Languages"
    },
    personal: {
      name: "Mortada MOGHAZY",
      title: "PhD Candidate - Robotics, AI & Control (Late 2026)",
      summary: "M2 graduate in Mobile Autonomous Robotic Systems, currently a Research Intern at GIPSA-lab (CNRS / UGA), working on energy-efficient object tracking via Model Predictive Control. Seeking a PhD position in robotics, autonomous systems, or intelligent control starting late 2026.",
      email: "mortada-amr-mohamed.moghazy@grenoble-inp.org",
      phone: "+33 7 67 32 64 74",
      location: "Grenoble, France",
      linkedin: "https://www.linkedin.com/in/mortada-moghazy-886971282",
      github: "https://github.com/mortadamoghazy",
      resumeUrl: "https://drive.google.com/uc?export=download&id=1Gk2gAukaxEUvnBqil75bUiZQSNOPnqAY"
    },
    education: [
      {
        degree: "Master 2 -- Mobile Autonomous Robotic Systems (MARS)",
        institution: "Grenoble INP -- ENSE3",
        location: "Grenoble, France",
        date: "2025 -- present",
        details: "GPA: 15.5/20"
      },
      {
        degree: "B.Eng. Mechatronics & Robotics Engineering",
        institution: "Alexandria University",
        location: "Alexandria, Egypt",
        date: "2020 -- 2025",
        details: "GPA: 3.62/4"
      }
    ],
    experience: [
      {
        title: "Research Intern -- Energy-Efficient Object Tracking via MPC",
        company: "GIPSA-lab, CNRS / Université Grenoble Alpes",
        location: "Grenoble, France",
        date: "Apr 2026 -- Present",
        tags: ["MPC", "Computer Vision", "Kalman Filter", "YOLOv8", "DeepSORT", "ByteTrack", "RT-DETR", "Python"],
        description: [
          "Developing an adaptive frame rate control pipeline integrating object detection (RT-DETR / YOLOv8) and multi-object tracking (DeepSORT / ByteTrack) on standard benchmarks.",
          "Designing an MPC optimisation framework driven by real-time Kalman filter uncertainty estimates to dynamically adjust the processing rate and quantify energy--accuracy trade-offs."
        ]
      },
      {
        title: "Mechanical Engineer Intern",
        company: "Mantrac Group",
        location: "Alexandria, Egypt",
        date: "2024",
        tags: ["Diesel Engines", "Hydraulics", "Powertrain", "Caterpillar", "Preventive Maintenance"],
        description: [
          "Performed diagnostics and preventive maintenance on diesel engines (compression, fuel delivery, injector testing), troubleshot hydraulic circuits (pumps, control valves, actuators), and studied powertrain subsystems including torque converters, differentials, and final drives. Gained practical experience with industrial maintenance documentation standards and field service tooling."
        ]
      },
      {
        title: "Petrol Lines Maintenance Engineer Intern",
        company: "PetroMaint",
        location: "Alexandria, Egypt",
        date: "2024",
        tags: ["Static Equipment", "Rotating Equipment", "Piping Systems", "Industrial Maintenance"],
        description: [
          "Internship across active petroleum infrastructure sites covering static equipment (pressure vessels, storage tanks, heat exchangers — inspection, ASME standards, wall thickness assessment) and rotating equipment (centrifugal and positive displacement pumps, fans, motors — failure signatures, maintenance intervals). Also studied industrial piping systems: colour coding standards, pipe class specifications, flange ratings, and multi-line maintenance documentation systems."
        ]
      },
      {
        title: "Engineering Project Management Intern",
        company: "Guardian Glass",
        location: "Cairo, Egypt",
        date: "2023",
        tags: ["Project Management", "Risk Assessment", "Supply Chain", "Agile", "Waterfall"],
        description: [
          "Embedded within the project management department of a flat glass manufacturing facility. Contributed to active industrial projects through risk assessment, supply chain coordination, and tracking material lead times against project schedules. Studied Waterfall and Agile methodologies and participated in cross-functional meetings between engineering, procurement, and operations teams."
        ]
      }
    ],


    projects: [
      {
        title: "Autonomous Drone – Medical Delivery in GPS-Denied Environment",
        context: "European Robotics League",
        date: "2026 – present",
        tags: ["YOLOv8", "TensorRT FP16", "ByteTrack", "RealSense D435", "Isaac ROS", "Jetson Orin Nano", "Sensor Fusion", "Embedded AI"],
        description: "Custom YOLOv8m detector fine-tuned on a manually annotated dataset of mannequin images under varying outdoor lighting and occlusion conditions. The trained model was exported to ONNX, optimised with TensorRT FP16 quantisation, and deployed on a Jetson Orin Nano using Isaac ROS, achieving real-time inference throughput within the drone's onboard power budget. ByteTrack was integrated downstream of the detector for consistent target identity across frames using IoU-based association and Kalman filter state prediction during detection gaps. An Intel RealSense D435 provided aligned RGB-D frames; 3D target position was computed by projecting each detection's centroid onto the depth map and transforming to the drone body frame via the calibrated camera-to-body extrinsic transform — fed directly to the position controller in the absence of GPS."
      },
      {
        title: "Vehicle–Bicycle Collision Avoidance: CFTOC + Robust MPC",
        context: "Grenoble INP – ENSE3",
        date: "2026",
        tags: ["CFTOC", "Robust MPC", "CVXPY", "Python", "Monte Carlo", "Autonomous Vehicles"],
        description: "The ego vehicle and cyclist are modelled as coupled point-mass systems with double-integrator longitudinal dynamics. A CFTOC is solved offline over a discretised state-space grid of relative position and velocity, classifying each state as PASS or STOP by minimising a cost penalising both collision risk and unnecessary stopping — producing a strategy map queryable in real time. The online controller is a receding-horizon MPC with time-varying safety constraints that tighten as a function of estimated time-to-conflict derived from current relative kinematics. This was extended to a Robust MPC formulation by replacing the nominal cyclist prediction with a worst-case bounded disturbance polytope on cyclist acceleration, guaranteeing constraint satisfaction for all realisations within the uncertainty set. The policy was evaluated through Monte Carlo simulation over randomised cyclist trajectories, characterising the empirical safety rate as a function of uncertainty set size."
      },
      {
        title: "Autonomous Vehicle Trajectory Tracking via MPC",
        context: "Grenoble INP – ENSE3",
        date: "2025 – 2026",
        tags: ["MPC", "YALMIP", "MATLAB", "Simulink", "Bicycle Model", "Pacejka", "Pure Pursuit", "Nonlinear Dynamics"],
        description: "The vehicle is modelled as a nonlinear single-track (bicycle) model with four states: longitudinal velocity, lateral velocity, yaw rate, and yaw angle. Lateral tyre forces are computed using the Pacejka Magic Formula, capturing the nonlinear saturation of cornering force at high slip angles as a function of the tyre slip angle. Longitudinal tyre forces use the Buck–Hardt combined-slip model accounting for the coupling between longitudinal slip and lateral grip. The full nonlinear model is implemented in MATLAB/Simulink using Simscape and linearised at each operating point for MPC design. Longitudinal control uses a PI controller with grade-based feedforward compensation, tracking a reference speed profile derived from the circuit curvature — lower speeds through high-curvature sections such as the chicane and final hairpin. Lateral control is implemented as a linear time-varying MPC in YALMIP, solving a constrained QP at each timestep using the linearised lateral error dynamics as the prediction model. The state vector consists of lateral deviation from the reference path and heading error; the MPC minimises predicted deviation over a receding horizon of N steps subject to steering angle amplitude and rate constraints. The reference trajectory was parameterised as a spline fitted to the geometric centreline of the Circuit de Barcelone-Catalunya, with arc-length-based curvature computation feeding both the speed profile generator and the MPC feedforward term. Pure Pursuit was implemented in parallel as a geometric baseline, with comparative analysis of lateral RMSE, heading error, and controller effort across the full circuit at multiple reference speeds."
      },
      {
        title: "Interactive Project and Resource Management Tool",
        context: "Grenoble INP – ENSE3",
        date: "2026",
        tags: ["Python", "Data Analysis", "Excel Automation", "Dashboard", "openpyxl", "Plotly"],
        description: "Many small NGOs manage their projects in Excel, but lack the technical capacity for meaningful analyses. This tool bridges that gap: providing a Python-based interactive interface that reads directly from existing Excel files. Features include automated consolidation of data, human cost computation, budget forecasting under different scenario assumptions, what-if simulation sliders, and visual dashboards built with Plotly. It was designed with usability as a primary constraint with no programming knowledge required."
      },
      {
        title: "Home Service Robot: ROS2, SLAM, Navigation & Computer Vision",
        context: "Alexandria University",
        date: "2024 – 2025",
        tags: ["ROS2", "SLAM Toolbox", "Cartographer", "Nav2", "Gazebo", "LiDAR", "Behaviour Trees", "Python"],
        description: "The full autonomy stack runs under ROS2 Humble, developed and validated first in Gazebo simulation before deployment on hardware. In simulation, ground truth pose from Gazebo was used to benchmark both SLAM backends — SLAM Toolbox (online async mode, scan-to-map ICP matching with pose graph optimisation via Ceres) and Cartographer (submap-based approach with branch-and-bound loop closure) — evaluating localisation accuracy and map consistency across repeated runs of the same environment. Nav2 is configured with a NavFn global planner operating on the SLAM-generated costmap and a DWB local planner for dynamic obstacle avoidance. The global costmap uses a static layer seeded from the SLAM map with an inflation layer; the local costmap runs on a rolling window fusing live LiDAR scans for reactive avoidance. Navigation is governed by a Behaviour Tree executive with recovery behaviours — spin-in-place, backup, and costmap clearing — triggered on planner or controller failure. Simulation-validated parameters were then transferred directly to the physical platform with minimal retuning."
      },
      {
        title: "Stereo Depth Estimation: SAD/SSD + Dynamic Programming",
        context: "Grenoble INP – ENSE3",
        date: "2025",
        tags: ["Stereo Vision", "Disparity Estimation", "Dynamic Programming", "Python", "OpenCV"],
        description: "Given a pair of rectified stereo images, the goal was to reconstruct a dense depth map of the scene by computing disparity for every pixel. Two block-matching cost functions were implemented: SAD and SSD, both with adaptive window sizing. The naive winner-takes-all approach was replaced with a global scanline optimisation using dynamic programming, enforcing the ordering constraint and penalising disparity discontinuities. This significantly improved depth consistency along edges and in low-texture regions."
      },
      {
        title: "Autonomous Ball Collecting Robot",
        context: "Alexandria University",
        date: "2024",
        tags: ["OpenCV", "Arduino", "SolidWorks", "Motor Control", "Computer Vision"],
        description: "A ground-up autonomous robot designed to detect, approach, and collect scattered tennis balls. The chassis and collection mechanism were designed in SolidWorks. Motor control was implemented on an Arduino with PID loops for speed and heading. The vision system, running on a Raspberry Pi, used OpenCV to segment balls by colour in HSV space, compute their centroid, and generate heading correction commands. The robot operated entirely autonomously during collection runs without human intervention."
      },
      {
        title: "Autonomous Sumo Robot",
        context: "Alexandria University",
        date: "2024",
        tags: ["Sensor Integration", "Arduino", "Autonomous Behaviour", "Competition Robotics"],
        description: "Built for autonomous sumo competition, where two robots attempt to push each other out of a circular ring. The robot integrated IR proximity sensors for opponent detection, IR line sensors for boundary detection, and encoder feedback. The embedded control logic implemented a finite state machine with distinct modes: search, attack, and retreat. Conflicting priorities like simultaneous boundary and opponent detection were handled with strict priority rules. The system ran bare-metal C on an AVR microcontroller with sub-millisecond loop timing."
      },
      {
        title: "Robotic Arm: Kinematics, Dynamics & Trajectory Planning",
        context: "Alexandria University",
        date: "2024",
        tags: ["MATLAB", "Simulink", "Forward Kinematics", "Inverse Kinematics", "Dynamics", "Trajectory Planning", "SolidWorks"],
        description: "Designed a multi-DOF robotic arm in SolidWorks then developed a complete kinematic and dynamic model in MATLAB/Simulink. Forward kinematics were derived using the Denavit–Hartenberg convention; inverse kinematics were implemented both analytically and numerically. Dynamic modelling used the Lagrangian formulation to derive equations of motion accounting for inertia, Coriolis, centrifugal, and gravitational terms. Trajectory planning used cubic and quintic polynomial interpolation in joint space, ensuring smooth jerk-limited motion between waypoints — validated in Simulink against the dynamic model."
      },
      {
        title: "Suspension System Modelling and Control",
        context: "Alexandria University",
        date: "2024",
        tags: ["MATLAB", "Simulink", "Control Systems", "Vibration", "Active Suspension", "PID"],
        description: "Modelled a quarter-car bus suspension system in MATLAB/Simulink capturing the two-mass spring-damper dynamics under road excitation inputs. Frequency-domain analysis characterised natural frequencies and damping ratios, identifying the ride comfort vs. road-holding trade-off in passive suspension tuning. An active suspension controller was then designed to adjust damping force in response to measured body acceleration and suspension deflection, and validated across road profiles of varying roughness and speed — demonstrating improved vertical body acceleration against the passive baseline."
      }
    ],

    skills: {
      programming: "Python, C/C++, Embedded C, MATLAB, YALMIP",
      robotics: "ROS2, SLAM, Nav2, PyTorch, OpenCV, YOLOv8, DeepSORT, ByteTrack, TensorRT",
      hardware: "Jetson Orin Nano, Raspberry Pi, Arduino, AVR, 8051 microcontroller",
      tools: "Linux, Git, ROS/ROS2, SOLIDWORKS, MATLAB Simulink/Simscape, VS Code, Eclipse"
    },
    extracurricular: [
      {
        title: "Gymnastics Coach",
        organization: "Royal Gymnastics Services Center",
        date: "2021 -- 2025"
      },
      {
        title: "Music Instructor",
        organization: "Private Sessions & Band Member",
        date: "2019 -- 2025",
        link: "https://www.instagram.com/_bandetta_?igsh=eHBmemtnem1mN3pm"
      }
    ],
    languages: "French (DELF B2), English (IELTS C1), Arabic (Native)",
    contactForm: {
      title: "Contact Me",
      name: "Your Name",
      email: "Your Email",
      message: "Your Message",
      send: "Send Message",
      success: "Message sent successfully!",
      error: "An error occurred."
    }
  }
};
