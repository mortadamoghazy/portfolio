import re

with open('src/data/cvData.ts', 'r') as f:
    content = f.read()

fr_projects = '''
    projects: [
      {
        title: "Suivi d'objets écoénergétique via MPC",
        context: "GIPSA-lab, CNRS / Université Grenoble Alpes",
        date: "2026 – présent",
        tags: ["MPC", "Vision par Ordinateur", "Filtre de Kalman", "YOLOv8", "DeepSORT", "ByteTrack", "RT-DETR", "Python"],
        description: "La plupart des systèmes de vision par ordinateur traitent chaque image vidéo à un taux fixe, peu importe ce qui se passe réellement dans la scène — une approche coûteuse et souvent inutile. Ce stage de recherche au GIPSA-lab étudie une alternative plus intelligente : utiliser la Commande Prédictive (MPC) pour adapter dynamiquement la fréquence de traitement en fonction de l'incertitude de suivi des objets. Le pipeline intègre une détection d'objets de pointe (RT-DETR / YOLOv8) avec un suivi multi-objets (DeepSORT / ByteTrack). L'idée clé est que le filtre de Kalman, déjà présent dans le tracker, produit naturellement des estimations d'incertitude — des matrices de covariance quantifiant la confiance du système quant à la position de chaque objet suivi. Le projet formule un problème d'optimisation MPC utilisant ces signaux d'incertitude pour décider quand le traitement d'une nouvelle image est nécessaire, et quand il peut être ignoré pour économiser de l'énergie. Le travail implique des tests sur des références standards, la quantification des compromis énergie-précision et l'identification de scénarios où le contrôle adaptatif surpasse les stratégies à taux fixe."
      },
      {
        title: "Drone Autonome – Livraison Médicale Sans GPS",
        context: "European Robotics League",
        date: "2026 – présent",
        tags: ["YOLOv8", "TensorRT", "ByteTrack", "RealSense D435", "Jetson Orin Nano", "IA Embarquée", "Fusion de Capteurs"],
        description: "Dans le cadre de l'European Robotics League, ce projet a consisté à concevoir un drone entièrement autonome capable de livrer des fournitures médicales dans un environnement extérieur sans GPS. Le pipeline de perception repose sur un modèle YOLOv8m spécialement affiné pour détecter un mannequin, exporté en TensorRT FP16 et déployé sur une Jetson Orin Nano. ByteTrack a été intégré pour un suivi de cible robuste, et une caméra de profondeur Intel RealSense D435 a fourni les mesures. En fusionnant les détections 2D avec les données de profondeur, le système a calculé la localisation 3D complète de la cible — permettant au drone d'approcher, suivre et atteindre la cible sans aucun signal GPS."
      },
      {
        title: "Évitement de Collision Véhicule–Vélo : CFTOC + MPC Robuste",
        context: "Grenoble INP – ENSE3",
        date: "2026",
        tags: ["MPC", "MPC Robuste", "CFTOC", "Python", "CVXPY", "Monte Carlo", "Véhicules Autonomes"],
        description: "Ce projet a abordé une situation critique en conduite urbaine : un véhicule autonome approchant une intersection où un cycliste peut croiser sa route. Le problème a d'abord été formulé comme une Commande Optimale sous Contraintes en Temps Fini (CFTOC), produisant une carte de décision dans l'espace d'états (PASSER ou S'ARRÊTER). Ce contrôleur a ensuite été implémenté comme un MPC à horizon fuyant avec des contraintes variant dans le temps. Enfin, le cadre a été étendu à un MPC Robuste pour tenir compte des incertitudes pires cas du comportement cycliste, et évalué via des milliers de simulations Monte Carlo pour caractériser la sécurité du contrôleur."
      },
      {
        title: "Suivi de Trajectoire de Véhicule Autonome via MPC",
        context: "Grenoble INP – ENSE3",
        date: "2025 – 2026",
        tags: ["MPC", "MATLAB", "Simulink", "YALMIP", "Dynamique du Véhicule", "Modèle de Pneu Pacejka", "Pure Pursuit"],
        description: "Ce projet a consisté à développer un système complet de commande longitudinale et latérale pour un véhicule autonome sur le Circuit de Barcelone-Catalunya. Le modèle non linéaire de bicyclette a intégré des modèles de forces de pneus de Buck–Hardt et Pacejka. Le suivi de la vitesse longitudinale a été géré par un contrôleur PI avec pré-compensation de pente. Le contrôle latéral a été implémenté sous forme de Commande Prédictive (MPC) conçue sous MATLAB avec YALMIP, résolvant un programme quadratique pour minimiser l'écart. Un contrôleur Pure Pursuit a également été implémenté pour comparaison."
      },
      {
        title: "Robot de Service à Domicile : ROS2, SLAM, Navigation et Vision",
        context: "Université d'Alexandrie",
        date: "2024 – 2025",
        tags: ["ROS2", "SLAM", "Nav2", "YOLOv8", "LiDAR", "Fusion Caméra-LiDAR", "Python", "Raspberry Pi"],
        description: "Projet de robotique autonome consistant à construire un robot mobile capable de cartographier un environnement intérieur inconnu, s'y localiser, naviguer vers des objectifs et éviter des obstacles. La stack de navigation a été entièrement réalisée sous ROS2 avec SLAM Toolbox, Cartographer et Nav2. Le système de perception a exploité YOLOv8 pour la détection d'objets en temps réel, corrigé dans l'espace HSV. Une fusion Caméra-LiDAR a été intégrée pour associer chaque boîte de détection à une mesure de profondeur du capteur LiDAR, générant ainsi des cibles de navigation intelligentes en 3D."
      },
      {
        title: "Estimation de Profondeur Stéréo : SAD/SSD + Prog. Dynamique",
        context: "Grenoble INP – ENSE3",
        date: "2025",
        tags: ["Vision Stéréo", "Estimation de Disparité", "Programmation Dynamique", "Python", "OpenCV"],
        description: "À partir d'une paire d'images stéréo rectifiées, le but était de reconstruire une carte de profondeur dense en calculant une valeur de disparité par pixel. Deux fonctions de coût de matching de blocs (SAD et SSD) ont été comparées. L'approche pixel par pixel naïve a été améliorée avec une optimisation globale sur chaque scanline en utilisant la programmation dynamique, imposant des contraintes d'ordre spatial et pénalisant les discontinuités de disparité pour fortement améliorer la consistance aux bords et sur les zones peu texturées."
      },
      {
        title: "Outil Interactif de Gestion de Projets et Ressources",
        context: "Grenoble INP – ENSE3",
        date: "2025 – présent",
        tags: ["Python", "Analyse de Données", "Automatisation Excel", "Tableau de Bord", "openpyxl", "Plotly"],
        description: "De nombreuses petites ONG gèrent leurs budgets et ressources RH sur Excel, sans grande capacité de prévision. Cet outil en Python a été conçu pour lire directement les fichiers Excel existants et offrir des analyses opérationnelles sans connaissances techniques. Il assure la consolidation automatique des données, le calcul des coûts, les prévisions de budget, les scénarios simulation (what-if) par curseurs interactifs et des tableaux de bord en Plotly pour faciliter la présentation aux parties prenantes."
      },
      {
        title: "Robot Autonome Ramasseur de Balles",
        context: "Université d'Alexandrie",
        date: "2024",
        tags: ["OpenCV", "Arduino", "SolidWorks", "C Embarqué", "Contrôle Moteur", "Vision par Ordinateur"],
        description: "Conception mécanique et logicielle complète d'un robot autonome chargé de détecter, approcher et ramasser des balles éparpillées sur un terrain. Mécanisme modélisé et fabriqué à partir de SolidWorks. Le contrôle moteur a été implémenté sur Arduino (asservissement PID). Le système de vision, exécuté sur Raspberry Pi avec OpenCV, s'est appuyé sur une segmentation de seuil en couleur dans l'espace HSV pour isoler les balles et générer les commandes de correction de direction. Le robot a fonctionné avec une autonomie totale lors du déploiement."
      },
      {
        title: "Robot Sumo de Compétition",
        context: "Université d'Alexandrie",
        date: "2024",
        tags: ["C Embarqué", "Intégration Capteurs", "Arduino", "Comportement Autonome", "Robotique Compétitive"],
        description: "Robot conçu pour le combat sumo autonome consistant à détecter et pousser l'adversaire hors d'un cercle sans aucun contrôle humain à distance, nécessitant de réelles contraintes en temps réel. Le système embarqué incluait des capteurs infrarouges (proximité et ligne). La logique a mis en œuvre une machine à états finis avec plusieurs modes (Recherche, Attaque, Retraite) avec règles de priorité lors de l'évitement du bord. La solution fut programmée en bare-metal C sur un microcontrôleur AVR avec un temps de boucle inframilliseconde."
      }
    ]'''

en_projects = '''
    projects: [
      {
        title: "Energy-Efficient Object Tracking via MPC",
        context: "GIPSA-lab, CNRS / Université Grenoble Alpes",
        date: "2026 – present",
        tags: ["MPC", "Computer Vision", "Kalman Filter", "YOLOv8", "DeepSORT", "ByteTrack", "RT-DETR", "Python"],
        description: "Most computer vision systems process every video frame at a fixed rate regardless of what's actually happening in the scene — a costly and often unnecessary approach. This research internship investigates a smarter alternative: using Model Predictive Control (MPC) to dynamically adapt the processing frame rate based on how uncertain the tracker is about the objects it's following. The pipeline integrates state-of-the-art object detection (RT-DETR / YOLOv8) with multi-object tracking (DeepSORT / ByteTrack). The key insight is that the Kalman filter already present inside the tracker naturally produces uncertainty estimates — covariance matrices that quantify how confident the system is about each tracked object's position. The project formulates a principled MPC optimisation problem that uses these uncertainty signals to decide when processing a new frame is actually necessary, modifying the fixed-rate boundaries."
      },
      {
        title: "Autonomous Drone – Medical Delivery in GPS-Denied Environment",
        context: "European Robotics League",
        date: "2026 – present",
        tags: ["YOLOv8", "TensorRT", "ByteTrack", "RealSense D435", "Jetson Orin Nano", "Embedded AI", "Sensor Fusion"],
        description: "As part of the European Robotics League competition, this project involved building a fully autonomous drone capable of delivering medical supplies in an outdoor GPS-denied environment — one of the most demanding scenarios in field robotics. The perception pipeline was built around a fine-tuned YOLOv8m model trained to detect a mannequin target, exported to TensorRT FP16 format and deployed on a Jetson Orin Nano. ByteTrack was integrated for robust multi-frame tracking, and an Intel RealSense D435 depth camera provided depth measurements. By fusing 2D detection bounding boxes with depth data, the system computed full 3D target localisation in the drone's frame — enabling the vehicle to approach, track, and engage the target without any GPS signal."
      },
      {
        title: "Vehicle–Bicycle Collision Avoidance: CFTOC + Robust MPC",
        context: "Grenoble INP – ENSE3",
        date: "2026",
        tags: ["MPC", "Robust MPC", "CFTOC", "Python", "CVXPY", "Monte Carlo", "Autonomous Vehicles"],
        description: "This project tackled one of the most safety-critical scenarios in urban autonomous driving: an ego vehicle approaching an intersection where a cyclist may cross its path. The problem was first formulated as a Constrained Finite-Time Optimal Control (CFTOC), producing a strategy map in state-space that classifies combinations of positions/velocities as either PASS or STOP. The online controller was implemented as a receding-horizon MPC with time-varying constraints that tighten depending on proximity to the collision zone. Finally, the framework was extended to Robust MPC, accounting for worst-case uncertainty in the cyclist's trajectory, and evaluated through thousands of Monte Carlo simulations."
      },
      {
        title: "Autonomous Vehicle Trajectory Tracking via MPC",
        context: "Grenoble INP – ENSE3",
        date: "2025 – 2026",
        tags: ["MPC", "MATLAB", "Simulink", "YALMIP", "Vehicle Dynamics", "Pacejka Tyre Model", "Pure Pursuit"],
        description: "This project developed a complete longitudinal and lateral control system for an autonomous vehicle tasked with following a reference trajectory on the Circuit de Barcelone-Catalunya. The vehicle model was built from first principles: a nonlinear bicycle model with Buck–Hardt and Pacejka tyre force models. Longitudinal tracking was handled by a PI controller with feedforward slope compensation. Lateral control was implemented as an MPC in MATLAB using YALMIP, solving a quadratic programme at each step to minimise deviation over a finite horizon. A Pure Pursuit geometric controller was also implemented as a baseline."
      },
      {
        title: "Home Service Robot: ROS2, SLAM, Navigation & Computer Vision",
        context: "Alexandria University",
        date: "2024 – 2025",
        tags: ["ROS2", "SLAM", "Nav2", "YOLOv8", "LiDAR", "Camera-LiDAR Fusion", "Python", "Raspberry Pi"],
        description: "A full-stack autonomous robotics project building a mobile robot capable of mapping an unknown indoor environment, localising itself, navigating to goals while avoiding obstacles, and recognising objects. The navigation stack was built entirely in ROS2 with a 2D LiDAR sensor feeding into SLAM Toolbox and Cartographer. Nav2 handled path planning (Dijkstra and DWA) and obstacle avoidance. The perception system used YOLOv8 for real-time object detection with HSV colour space correction. Camera-LiDAR fusion was implemented to associate bounding boxes with LiDAR depth, producing depth-aware detections."
      },
      {
        title: "Stereo Depth Estimation: SAD/SSD + Dynamic Programming",
        context: "Grenoble INP – ENSE3",
        date: "2025",
        tags: ["Stereo Vision", "Disparity Estimation", "Dynamic Programming", "Python", "OpenCV"],
        description: "Given a pair of rectified stereo images, the goal was to reconstruct a dense depth map of the scene by computing disparity for every pixel. Two block-matching cost functions were implemented: SAD and SSD, both with adaptive window sizing. The naive winner-takes-all approach was replaced with a global scanline optimisation using dynamic programming, enforcing the ordering constraint and penalising disparity discontinuities. This significantly improved depth consistency along edges and in low-texture regions."
      },
      {
        title: "Interactive Project and Resource Management Tool",
        context: "Grenoble INP – ENSE3",
        date: "2025 – present",
        tags: ["Python", "Data Analysis", "Excel Automation", "Dashboard", "openpyxl", "Plotly"],
        description: "Many small NGOs manage their projects in Excel, but lack the technical capacity for meaningful analyses. This tool bridges that gap: providing a Python-based interactive interface that reads directly from existing Excel files. Features include automated consolidation of data, human cost computation, budget forecasting under different scenario assumptions, what-if simulation sliders, and visual dashboards built with Plotly. It was designed with usability as a primary constraint with no programming knowledge required."
      },
      {
        title: "Autonomous Ball Collecting Robot",
        context: "Alexandria University",
        date: "2024",
        tags: ["OpenCV", "Arduino", "SolidWorks", "Embedded C", "Motor Control", "Computer Vision"],
        description: "A ground-up autonomous robot designed to detect, approach, and collect scattered tennis balls. The chassis and collection mechanism were designed in SolidWorks. Motor control was implemented on an Arduino with PID loops for speed and heading. The vision system, running on a Raspberry Pi, used OpenCV to segment balls by colour in HSV space, compute their centroid, and generate heading correction commands. The robot operated entirely autonomously during collection runs without human intervention."
      },
      {
        title: "Autonomous Sumo Robot",
        context: "Alexandria University",
        date: "2024",
        tags: ["Embedded C", "Sensor Integration", "Arduino", "Autonomous Behaviour", "Competition Robotics"],
        description: "Built for autonomous sumo competition, where two robots attempt to push each other out of a circular ring. The robot integrated IR proximity sensors for opponent detection, IR line sensors for boundary detection, and encoder feedback. The embedded control logic implemented a finite state machine with distinct modes: search, attack, and retreat. Conflicting priorities like simultaneous boundary and opponent detection were handled with strict priority rules. The system ran bare-metal C on an AVR microcontroller with sub-millisecond loop timing."
      }
    ]'''

import re

# Split into fr and en sections by finding "en: {"
parts = content.split('  en: {')

fr_part = parts[0]
en_part = '  en: {' + parts[1]

# Replace in fr_part
fr_part_new = re.sub(r'    projects: \[\s*\{[\s\S]*?\n    \],', fr_projects, fr_part, flags=re.MULTILINE)

# Replace in en_part
en_part_new = re.sub(r'    projects: \[\s*\{[\s\S]*?\n    \],', en_projects, en_part, flags=re.MULTILINE)

new_content = fr_part_new + en_part_new

with open('src/data/cvData.ts', 'w') as f:
    f.write(new_content)

print("Done!")
