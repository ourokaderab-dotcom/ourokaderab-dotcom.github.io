/* =========================================================
   GALERIES DU PORTFOLIO
   ---------------------------------------------------------
   Chaque galerie est une liste de médias. Pour ajouter une
   photo : la déposer dans assets/media/<dossier>/ en deux
   tailles (nom.jpg ≈ 1600 px de large, nom-thumb.jpg ≈ 560 px)
   puis ajouter une ligne ici.
     type    : 'image' ou 'video'
     src     : fichier affiché en grand (jpg ou mp4)
     thumb   : miniature (jpg)
     fr / en : légende dans chaque langue
     srcEn, posterEn : (facultatif) version anglaise d'une vidéo
   ========================================================= */
window.GALLERIES = {
  kuka: [
    { type: 'video', src: 'assets/media/kuka/kuka-dynamique.mp4', thumb: 'assets/media/kuka/poster-dynamique-thumb.jpg', poster: 'assets/media/kuka/poster-dynamique.jpg',
      fr: 'Prise dynamique : le robot suit le produit et le saisit sur le convoyeur en mouvement.',
      en: 'Dynamic pick: the robot tracks the product and grabs it on the moving conveyor.' },
    { type: 'video', src: 'assets/media/kuka/kuka-explique-fr.mp4', thumb: 'assets/media/kuka/kuka-explique-fr-thumb.jpg', poster: 'assets/media/kuka/kuka-explique-fr.jpg',
      srcEn: 'assets/media/kuka/kuka-explique-en.mp4', posterEn: 'assets/media/kuka/kuka-explique-en.jpg',
      fr: 'L\'interruption expliquée : le robot laisse le cube, traite le produit prioritaire, puis reprend son cycle.',
      en: 'The interrupt explained: the robot leaves the cube, handles the priority product, then resumes its cycle.' },
    { type: 'video', src: 'assets/media/kuka/kuka-gros-plan.mp4', thumb: 'assets/media/kuka/poster-gros-plan-thumb.jpg', poster: 'assets/media/kuka/poster-gros-plan.jpg',
      fr: 'Gros plan sur la prise : approche, serrage, dégagement.',
      en: 'Close-up of the pick: approach, grip, lift.' },
    { type: 'image', src: 'assets/media/kuka/vision-dashboard.jpg', thumb: 'assets/media/kuka/vision-dashboard-thumb.jpg',
      fr: 'Supervision web « Vision KUKA » : position du robot en temps réel, compteurs OK / NG, commandes et historique des prises.',
      en: '“Vision KUKA” web supervision: live robot position, OK / NG counters, controls and pick history.' },
    { type: 'image', src: 'assets/media/kuka/vision-analytique.jpg', thumb: 'assets/media/kuka/vision-analytique-thumb.jpg',
      fr: 'Analytique : répartition des prises OK / NG et taux de réussite.',
      en: 'Analytics: OK / NG split and success rate.' },
    { type: 'image', src: 'assets/media/kuka/vision-historique.jpg', thumb: 'assets/media/kuka/vision-historique-thumb.jpg',
      fr: 'Historique des déplacements du robot.',
      en: 'Robot movement history.' },
    { type: 'image', src: 'assets/media/kuka/vision-3d.jpg', thumb: 'assets/media/kuka/vision-3d-thumb.jpg',
      fr: 'Vue 3D de la cellule dans le navigateur.',
      en: '3D view of the cell in the browser.' },
    { type: 'image', src: 'assets/media/kuka/pont-liaison.jpg', thumb: 'assets/media/kuka/pont-liaison-thumb.jpg',
      fr: 'Pont logiciel en Python entre le robot, la caméra et la base de données (informations sensibles floutées).',
      en: 'Python software bridge between the robot, the camera and the database (sensitive details blurred).' }
  ],

  supervision: [
    { type: 'image', src: 'assets/media/supervision/station-reelle.jpg', thumb: 'assets/media/supervision/station-reelle-thumb.jpg',
      fr: 'La station pick & place réelle : 3 axes et une ventouse, câblée à l\'automate.',
      en: 'The real pick & place station: 3 axes and a suction cup, wired to the PLC.' },
    { type: 'video', src: 'assets/media/supervision/station-explique-fr.mp4', thumb: 'assets/media/supervision/station-explique-fr-thumb.jpg', poster: 'assets/media/supervision/station-explique-fr.jpg',
      srcEn: 'assets/media/supervision/station-explique-en.mp4', posterEn: 'assets/media/supervision/station-explique-en.jpg',          /* version anglaise de la vidéo */
      fr: 'Le cycle expliqué : démarrage, machine prête, puis les étapes du Grafcet au ralenti et à vitesse réelle.',
      en: 'The cycle explained: start-up, machine ready, then each step in slow motion and at real speed.' },
    { type: 'image', src: 'assets/media/supervision/poste-complet.jpg', thumb: 'assets/media/supervision/poste-complet-thumb.jpg',
      fr: 'Le poste complet : la station, l\'automate Siemens S7-1200 et son pupitre SIMATIC HMI.',
      en: 'The full setup: the station, the Siemens S7-1200 PLC and its SIMATIC HMI panel.' },
    { type: 'video', src: 'assets/media/supervision/demo-station.mp4', thumb: 'assets/media/supervision/demo-station-thumb.jpg', poster: 'assets/media/supervision/demo-station.jpg',
      fr: 'Démonstration : supervision web, simulation 3D, pupitre KTP700 et la station en marche.',
      en: 'Demo: web supervision, 3D simulation, KTP700 panel and the station running.' },
    { type: 'image', src: 'assets/media/supervision/supervision.jpg', thumb: 'assets/media/supervision/supervision-thumb.jpg',
      fr: 'Supervision Node-RED : état GEMMA, commandes, déplacements manuels et assistant de panne.',
      en: 'Node-RED supervision: GEMMA state, controls, manual moves and troubleshooting assistant.' },
    { type: 'image', src: 'assets/media/supervision/simulation-3d.jpg', thumb: 'assets/media/supervision/simulation-3d-thumb.jpg',
      fr: 'Simulation 3D de la station à ventouse, alimentée par la position des axes.',
      en: '3D simulation of the suction-cup station, driven by the axis positions.' },
    { type: 'image', src: 'assets/media/supervision/grafcet.jpg', thumb: 'assets/media/supervision/grafcet-thumb.jpg',
      fr: 'Vue GEMMA en direct : où en est la machine et quelle transition la fait avancer.',
      en: 'Live GEMMA view: where the machine is and which transition moves it on.' }
  ],

  moteur: [
    { type: 'image', src: 'assets/media/moteur/v3-vue-ensemble.jpg', thumb: 'assets/media/moteur/v3-vue-ensemble-thumb.jpg',
      fr: 'Page web de supervision (V3) : état du moteur, commandes START / STOP, jauges et courbes.',
      en: 'Supervision web page (V3): motor state, START / STOP controls, gauges and trends.' },
    { type: 'image', src: 'assets/media/moteur/v3-vue-defaut.jpg', thumb: 'assets/media/moteur/v3-vue-defaut-thumb.jpg',
      fr: 'Défaut détecté : moteur coupé et START refusé tant que les mesures sont hors norme.',
      en: 'Fault detected: motor stopped and START refused while readings are out of range.' },
    { type: 'image', src: 'assets/media/moteur/v3-etat-alerte.jpg', thumb: 'assets/media/moteur/v3-etat-alerte-thumb.jpg',
      fr: 'État ALERTE : vibration 7,6 mm/s, au-dessus du seuil de 7 mm/s.',
      en: 'ALERT state: vibration 7.6 mm/s, above the 7 mm/s threshold.' },
    { type: 'image', src: 'assets/media/moteur/v3-etat-defaut.jpg', thumb: 'assets/media/moteur/v3-etat-defaut-thumb.jpg',
      fr: 'État DÉFAUT : vibration 11,5 mm/s, au-dessus du seuil de 11 mm/s.',
      en: 'FAULT state: vibration 11.5 mm/s, above the 11 mm/s threshold.' },
    { type: 'image', src: 'assets/media/moteur/v3-courbes.jpg', thumb: 'assets/media/moteur/v3-courbes-thumb.jpg',
      fr: 'Courbes de température, vibration et courant, avec les périodes d\'alerte et de défaut.',
      en: 'Temperature, vibration and current trends, with alert and fault periods.' },
    { type: 'image', src: 'assets/media/moteur/v3-journal.jpg', thumb: 'assets/media/moteur/v3-journal-thumb.jpg',
      fr: 'Journal des événements (états, sécurité, commandes par utilisateur) et export CSV.',
      en: 'Event log (states, safety, commands per user) and CSV export.' },
    { type: 'image', src: 'assets/media/moteur/v3-vue-3d.jpg', thumb: 'assets/media/moteur/v3-vue-3d-thumb.jpg',
      fr: 'Vue 3D WebGL : la voiture réagit aux mesures (illustration, pas une vitesse mesurée).',
      en: 'WebGL 3D view: the car reacts to the readings (an illustration, not a measured speed).' },
    { type: 'image', src: 'assets/media/moteur/wokwi-circuit.jpg', thumb: 'assets/media/moteur/wokwi-circuit-thumb.jpg',
      fr: 'Simulation Wokwi : ESP32, 3 potentiomètres (capteurs), 4 LED et écran OLED.',
      en: 'Wokwi simulation: ESP32, 3 potentiometers (sensors), 4 LEDs and an OLED screen.' },
    { type: 'image', src: 'assets/media/moteur/v2-dashboard.jpg', thumb: 'assets/media/moteur/v2-dashboard-thumb.jpg',
      fr: 'Première version (V2) : dashboard Node-RED avec jauges et historique des états.',
      en: 'First version (V2): Node-RED dashboard with gauges and state history.' }
  ],

  bascule: [
    { type: 'image', src: 'assets/media/bascule/decoupe-laser.jpg', thumb: 'assets/media/bascule/decoupe-laser-thumb.jpg',
      fr: 'Découpe laser de la croix.',
      en: 'Laser cutting of the cross.' },
    { type: 'image', src: 'assets/media/bascule/interface-pid.jpg', thumb: 'assets/media/bascule/interface-pid-thumb.jpg',
      fr: 'Interface Python de réglage : gains du PID, consigne, angle mesuré, erreur et commande moteur en temps réel.',
      en: 'Python tuning interface: PID gains, setpoint, measured angle, error and motor command in real time.' },
    { type: 'image', src: 'assets/media/bascule/cao-deux-axes.jpg', thumb: 'assets/media/bascule/cao-deux-axes-thumb.jpg',
      fr: 'Phase 2 en CAO : la croix de la bascule sur deux axes (roulis et tangage).',
      en: 'Phase 2 in CAD: the cross-shaped frame tilting on two axes (roll and pitch).' },
    { type: 'image', src: 'assets/media/bascule/cao-piece-centrale.jpg', thumb: 'assets/media/bascule/cao-piece-centrale-thumb.jpg',
      fr: 'Pièce centrale conçue pour recevoir des bras coupés, car la découpeuse laser est trop petite pour la croix entière.',
      en: 'Central part designed to hold separate arms, because the laser cutter is too small for the whole cross.' },
    { type: 'video', src: 'assets/media/bascule/impression-3d.mp4', thumb: 'assets/media/bascule/impression-3d-thumb.jpg', poster: 'assets/media/bascule/impression-3d.jpg',
      fr: 'Impression 3D des pièces du montage.',
      en: '3D printing of the frame parts.' }
  ],

  limo: [
    { type: 'image', src: 'assets/media/limo/limo-reel.jpg', thumb: 'assets/media/limo/limo-reel-thumb.jpg',
      fr: 'Le robot AgileX Limo réel au laboratoire.',
      en: 'The real AgileX Limo robot in the lab.' },
    { type: 'image', src: 'assets/media/limo/limo-gazebo.jpg', thumb: 'assets/media/limo/limo-gazebo-thumb.jpg',
      fr: 'Le labyrinthe dans Gazebo, avec le balayage du lidar en bleu.',
      en: 'The maze in Gazebo, with the lidar scan in blue.' },
    { type: 'image', src: 'assets/media/limo/limo-gazebo-zoom.jpg', thumb: 'assets/media/limo/limo-gazebo-zoom-thumb.jpg',
      fr: 'Le robot simulé et les rayons de son lidar.',
      en: 'The simulated robot and its lidar beams.' }
  ],

  staubli: [
    { type: 'image', src: 'assets/media/staubli/programmation.jpg', thumb: 'assets/media/staubli/programmation-thumb.jpg',
      fr: 'Programmation du robot Stäubli au pupitre : définition de la base et de l\'outil.',
      en: 'Programming the Stäubli robot with the teach pendant: base and tool definition.' },
    { type: 'image', src: 'assets/media/staubli/robot.jpg', thumb: 'assets/media/staubli/robot-thumb.jpg',
      fr: 'Le robot Stäubli 6 axes et son préhenseur pneumatique, au-dessus des supports de pièces.',
      en: 'The Stäubli 6-axis robot and its pneumatic gripper, above the part holders.' },
    { type: 'image', src: 'assets/media/staubli/armoire.jpg', thumb: 'assets/media/staubli/armoire-thumb.jpg',
      fr: 'Armoire électrique de la cellule : alimentation, relais de sécurité, borniers et entrées/sorties.',
      en: 'The cell\'s electrical cabinet: power supply, safety relays, terminal blocks and I/O.' }
  ],

  pneumatique: [
    { type: 'image', src: 'assets/media/pneumatique/banc-pneumatique.jpg', thumb: 'assets/media/pneumatique/banc-pneumatique-thumb.jpg',
      fr: 'Banc pneumatique câblé : unité de traitement de l\'air, distributeurs, boutons poussoirs et deux vérins double effet.',
      en: 'Wired pneumatic bench: air service unit, valves, push buttons and two double-acting cylinders.' }
  ],

  stations: [
    { type: 'video', src: 'assets/media/stations/stations-s7-1200.mp4', thumb: 'assets/media/stations/station-thumb.jpg', poster: 'assets/media/stations/station.jpg',
      fr: 'Transfert d\'une palette entre les stations d\'assemblage.',
      en: 'A pallet transferred between the assembly stations.' },
    { type: 'image', src: 'assets/media/stations/automates-ip.jpg', thumb: 'assets/media/stations/automates-ip-thumb.jpg',
      fr: 'Automates Siemens S7-1200 en réseau Profinet, une adresse IP par station.',
      en: 'Siemens S7-1200 PLCs on a Profinet network, one IP address per station.' },
    { type: 'image', src: 'assets/media/stations/tia-reseau.jpg', thumb: 'assets/media/stations/tia-reseau-thumb.jpg',
      fr: 'Vue réseau des trois automates dans TIA Portal.',
      en: 'Network view of the three PLCs in TIA Portal.' },
    { type: 'image', src: 'assets/media/stations/ladder.jpg', thumb: 'assets/media/stations/ladder-thumb.jpg',
      fr: 'Programme en Ladder.',
      en: 'Ladder program.' }
  ],

  smartgate: [
    { type: 'image', src: 'assets/media/competitions/smartgate-prototype.jpg', thumb: 'assets/media/competitions/smartgate-prototype-thumb.jpg',
      fr: 'Prototype SmartGate : badge RFID, clavier, écran TFT et caméra.',
      en: 'SmartGate prototype: RFID badge, keypad, TFT screen and camera.' }
  ],

  /* Compétitions : uniquement dans la section Distinctions */
  smartelect2024: [
    { type: 'image', src: 'assets/media/competitions/smartgate-trophee.jpg', thumb: 'assets/media/competitions/smartgate-trophee-thumb.jpg',
      fr: '1re place à la compétition SmartElect 2024 (cycle ingénieur), avec le projet SmartGate.',
      en: '1st place at the SmartElect 2024 competition (engineering track), with the SmartGate project.' },
    { type: 'image', src: 'assets/media/competitions/smartgate-presentation.jpg', thumb: 'assets/media/competitions/smartgate-presentation-thumb.jpg',
      fr: 'Présentation du projet SmartGate devant le jury.',
      en: 'Presenting the SmartGate project to the jury.' },
    { type: 'image', src: 'assets/media/competitions/smartgate-laureats.jpg', thumb: 'assets/media/competitions/smartgate-laureats-thumb.jpg',
      fr: 'Les lauréats de SmartElect 2024.',
      en: 'SmartElect 2024 winners.' }
  ],

  smartelect2023: [
    { type: 'image', src: 'assets/media/competitions/smartelect-2023.jpg', thumb: 'assets/media/competitions/smartelect-2023-thumb.jpg',
      fr: 'Finale SmartElect 2023 : 1re place avec le système d\'arrosage connecté.',
      en: 'SmartElect 2023 final: 1st place with the connected watering system.' }
  ],

  smarthome: [
    { type: 'image', src: 'assets/media/competitions/is4bi-prototype.jpg', thumb: 'assets/media/competitions/is4bi-prototype-thumb.jpg',
      fr: 'Le boîtier Smart Home présenté par l\'équipe : afficheur, clavier et commande de porte.',
      en: 'The Smart Home unit shown by the team: display, keypad and door control.' }
  ],

  is4bi: [
    { type: 'image', src: 'assets/media/competitions/is4bi-prix.jpg', thumb: 'assets/media/competitions/is4bi-prix-thumb.jpg',
      fr: '2e place à IS4BI 2024, le 29 mai 2024, avec le projet Smart Home (photo : IGA).',
      en: '2nd place at IS4BI 2024, on 29 May 2024, with the Smart Home project (photo: IGA).' },
    { type: 'image', src: 'assets/media/competitions/is4bi-equipe.jpg', thumb: 'assets/media/competitions/is4bi-equipe-thumb.jpg',
      fr: 'L\'équipe Smart Home et son encadrant, certificats en main.',
      en: 'The Smart Home team and their mentor, holding their certificates.' },
    { type: 'image', src: 'assets/media/competitions/is4bi-finale.jpg', thumb: 'assets/media/competitions/is4bi-finale-thumb.jpg',
      fr: 'Les participants et le jury de la finale IS4BI 2024 (photo : IGA).',
      en: 'Participants and jury at the IS4BI 2024 final (photo: IGA).' }
  ]
};
