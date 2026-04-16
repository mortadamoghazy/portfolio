import re

with open('src/data/cvData.ts', 'r') as f:
    content = f.read()

fr_projects = '''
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
        date: "2025 – présent",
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
      }
    ],
'''

en_projects = '''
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
        date: "2025 – present",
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
      }
    ],
'''

# Split into fr and en sections by finding "en: {"
parts = content.split('  en: {')

if len(parts) == 2:
    fr_part = parts[0]
    en_part = '  en: {' + parts[1]
    
    # Replace in fr_part
    fr_part_new = re.sub(r'    projects: \[\s*\{[\s\S]*?\n    \],', fr_projects, fr_part, flags=re.MULTILINE)
    
    # Replace in en_part
    en_part_new = re.sub(r'    projects: \[\s*\{[\s\S]*?\n    \],', en_projects, en_part, flags=re.MULTILINE)
    
    new_content = fr_part_new + en_part_new
    
    with open('src/data/cvData.ts', 'w') as f:
        f.write(new_content)
    
    print("Update successful")
else:
    print("Failed to split content")
