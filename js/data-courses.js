/* Cours par thème. Chaque leçon : notions à retenir, configuration VRP commentée, vérification, pièges. */
window.COURSES = [
/* ===================== FUNDAMENTALS ===================== */
{t:"Fundamentals", title:"Modèles OSI et TCP/IP", html:`
<h3>À retenir</h3>
<table><thead><tr><th>Couche OSI</th><th>Unité (PDU)</th><th>Équipement / protocoles</th></tr></thead><tbody>
<tr><td>7 Application, 6 Présentation, 5 Session</td><td>Données</td><td>HTTP, DNS, SSH, FTP, DHCP, SNMP</td></tr>
<tr><td>4 Transport</td><td>Segment (TCP) / datagramme (UDP)</td><td>TCP, UDP, ports</td></tr>
<tr><td>3 Réseau</td><td>Paquet</td><td>Routeur, IP, ICMP, OSPF</td></tr>
<tr><td>2 Liaison</td><td>Trame</td><td>Commutateur, Ethernet, VLAN, STP, ARP*</td></tr>
<tr><td>1 Physique</td><td>Bits</td><td>Câble, concentrateur, répéteur</td></tr></tbody></table>
<p class="note">* ARP fait le lien entre les couches 2 et 3 ; on le classe souvent en couche 2 ou 2,5.</p>
<ul>
<li>Le modèle TCP/IP regroupe les couches 5-6-7 en une couche Application ; on parle de 4 ou 5 couches selon les ouvrages.</li>
<li><b>Encapsulation</b> : à l'émission, chaque couche ajoute son en-tête (Ethernet ajoute aussi une queue, le FCS). À la réception, on désencapsule.</li>
<li>Numéros de protocole dans l'en-tête IP : ICMP 1, TCP 6, UDP 17, OSPF 89, VRRP 112. Valeurs Type Ethernet : IPv4 0x0800, ARP 0x0806, IPv6 0x86DD, VLAN 0x8100.</li>
</ul>
<h3>Pièges</h3><ul><li>Un routeur sépare les domaines de diffusion ; un commutateur sépare les domaines de collision (chaque port).</li><li>Le concentrateur (hub) est en couche 1 : un seul domaine de collision.</li></ul>`},
{t:"Fundamentals", title:"Ethernet, adresses MAC et ARP", html:`
<h3>À retenir</h3><ul>
<li>Adresse MAC : 48 bits ; les 24 premiers forment l'OUI du constructeur. Diffusion : FF-FF-FF-FF-FF-FF. Le bit de poids faible du premier octet à 1 indique une adresse de multidiffusion.</li>
<li>Trame Ethernet II : MAC destination (6), MAC source (6), Type (2), données (46 à 1500), FCS (4). Taille de 64 à 1518 octets (1522 avec une étiquette VLAN). MTU par défaut : 1500.</li>
<li><b>Le commutateur</b> apprend l'adresse MAC <i>source</i> de chaque trame et l'associe au port d'arrivée. Pour la destination : connue, il transmet sur le bon port ; inconnue ou diffusion, il inonde le VLAN sauf le port d'arrivée. Durée de vie d'une entrée dynamique : 300 s par défaut.</li>
<li><b>ARP</b> : la requête est diffusée (« qui a 192.168.1.1 ? »), la réponse revient en unicast. L'hôte garde la réponse dans son cache ARP. L'<b>ARP gratuit</b> (pour sa propre adresse) détecte les conflits d'adresse et met à jour les voisins.</li>
<li>Pour joindre un hôte d'un autre réseau, l'hôte fait un ARP vers sa <b>passerelle</b>, pas vers la destination.</li>
<li>CSMA/CD pour l'Ethernet semi-duplex, CSMA/CA pour le Wi-Fi. Paire torsadée : 100 m au plus.</li></ul>
<h3>Vérifier sur Huawei</h3><pre>display mac-address
display arp
display interface GigabitEthernet0/0/1</pre>`},
{t:"Fundamentals", title:"TCP, UDP, ports et ICMP", html:`
<h3>À retenir</h3><ul>
<li><b>TCP</b> : orienté connexion, fiable (numéros de séquence, accusés de réception, retransmission), contrôle de flux par la fenêtre. Ouverture en 3 échanges : SYN, SYN+ACK, ACK. Fermeture en 4 échanges avec FIN et ACK ; RST coupe brutalement.</li>
<li><b>UDP</b> : sans connexion ni accusé de réception, en-tête de 8 octets ; utilisé pour DNS, DHCP, TFTP, SNMP, la voix et la vidéo.</li>
<li>Ports : bien connus 0-1023, enregistrés 1024-49151, dynamiques 49152-65535.</li></ul>
<table><thead><tr><th>Service</th><th>Port</th><th>Service</th><th>Port</th></tr></thead><tbody>
<tr><td>FTP</td><td>TCP 20 (données), 21 (commande)</td><td>DNS</td><td>UDP 53 (TCP 53 aussi)</td></tr>
<tr><td>SSH / STelnet</td><td>TCP 22</td><td>DHCP</td><td>UDP 67 serveur, 68 client</td></tr>
<tr><td>Telnet</td><td>TCP 23</td><td>TFTP</td><td>UDP 69</td></tr>
<tr><td>SMTP</td><td>TCP 25</td><td>NTP</td><td>UDP 123</td></tr>
<tr><td>HTTP</td><td>TCP 80</td><td>SNMP</td><td>UDP 161, traps UDP 162</td></tr>
<tr><td>HTTPS</td><td>TCP 443</td><td>Syslog</td><td>UDP 514</td></tr>
<tr><td>BGP</td><td>TCP 179</td><td>RADIUS</td><td>UDP 1812/1813</td></tr>
<tr><td>HWTACACS</td><td>TCP 49</td><td>NETCONF</td><td>TCP 830</td></tr>
<tr><td>CAPWAP</td><td>UDP 5246 / 5247</td><td>RIP</td><td>UDP 520</td></tr></tbody></table>
<ul><li><b>ICMP</b> : ping envoie Echo Request (type 8) et reçoit Echo Reply (type 0). Destination inaccessible : type 3. TTL expiré : type 11, ce qu'utilise <code>tracert</code>.</li></ul>
<h3>Sur Huawei</h3><pre>ping -c 10 192.168.1.1        # 10 requêtes
ping -s 1400 192.168.1.1      # taille des paquets
tracert 8.8.8.8</pre>`},

/* ===================== IPv4 ===================== */
{t:"IPv4", title:"Adressage, classes et adresses spéciales", html:`
<h3>À retenir</h3><ul>
<li>Adresse IPv4 : 32 bits en 4 octets. Masque : suite de 1 (partie réseau) puis de 0 (partie hôte). /24 = 255.255.255.0.</li>
<li>Classes (historiques) : A 1-126 (/8), B 128-191 (/16), C 192-223 (/24), D 224-239 (multicast), E 240-255 (réservée). 127.0.0.0/8 : bouclage.</li>
<li>Privées (RFC 1918) : 10.0.0.0/8, 172.16.0.0/12 (172.16 à 172.31), 192.168.0.0/16. APIPA : 169.254.0.0/16. 255.255.255.255 : diffusion limitée, jamais routée. 0.0.0.0 : « cette machine » ou route par défaut.</li>
<li>Champs clés de l'en-tête IPv4 (20 octets sans options) : TTL, Protocol, adresses, Identification / Flags / Fragment Offset pour la fragmentation.</li></ul>`},
{t:"IPv4", title:"Sous-réseaux : la méthode rapide", html:`
<h3>La méthode du pas</h3>
<ol><li>Trouvez l'octet « intéressant » : celui où le masque n'est ni 255 ni 0.</li>
<li>Pas = 256 moins la valeur du masque dans cet octet. Exemple : /27 → 255.255.255.224 → pas de 32.</li>
<li>Les réseaux commencent aux multiples du pas : 0, 32, 64, 96… Le réseau de l'adresse est le multiple juste inférieur ou égal.</li>
<li>Diffusion = réseau suivant moins 1. Hôtes utilisables = 2<sup>bits hôte</sup> − 2.</li></ol>
<p><b>Exemple</b> : 192.168.10.77/27. Pas 32 ; 77 est entre 64 et 96. Réseau 192.168.10.64, diffusion 192.168.10.95, hôtes de .65 à .94 (30 hôtes).</p>
<table><thead><tr><th>Préfixe</th><th>Masque</th><th>Adresses</th><th>Hôtes</th><th>Préfixe</th><th>Masque</th><th>Hôtes</th></tr></thead><tbody>
<tr><td>/24</td><td>255.255.255.0</td><td>256</td><td>254</td><td>/20</td><td>255.255.240.0</td><td>4094</td></tr>
<tr><td>/25</td><td>.128</td><td>128</td><td>126</td><td>/21</td><td>255.255.248.0</td><td>2046</td></tr>
<tr><td>/26</td><td>.192</td><td>64</td><td>62</td><td>/22</td><td>255.255.252.0</td><td>1022</td></tr>
<tr><td>/27</td><td>.224</td><td>32</td><td>30</td><td>/23</td><td>255.255.254.0</td><td>510</td></tr>
<tr><td>/28</td><td>.240</td><td>16</td><td>14</td><td>/16</td><td>255.255.0.0</td><td>65 534</td></tr>
<tr><td>/29</td><td>.248</td><td>8</td><td>6</td><td>/8</td><td>255.0.0.0</td><td>16 777 214</td></tr>
<tr><td>/30</td><td>.252</td><td>4</td><td>2</td><td>/32</td><td>255.255.255.255</td><td>1 (hôte)</td></tr></tbody></table>
<h3>VLSM et agrégation</h3><ul>
<li><b>VLSM</b> : découpez d'abord les plus grands besoins, puis les plus petits, pour éviter les chevauchements. Liaisons entre routeurs : /30 (ou /31).</li>
<li><b>Agrégation</b> : 2<sup>n</sup> réseaux contigus et alignés se résument avec n bits de moins. 192.168.0.0/24 à 192.168.3.0/24 → 192.168.0.0/22.</li>
<li><b>Masque générique</b> (wildcard) = 255.255.255.255 − masque. Il sert dans les ACL et la commande <code>network</code> d'OSPF.</li></ul>
<p>Entraînez-vous avec le <a href="#generateur">générateur infini</a> jusqu'à répondre en moins de 20 secondes.</p>`},

/* ===================== VRP ===================== */
{t:"VRP", title:"Le système VRP et ses vues", html:`
<h3>Les vues</h3><pre>&lt;Huawei&gt;                         # vue utilisateur (consultation)
&lt;Huawei&gt; system-view
[Huawei] sysname R1               # vue système (configuration)
[R1] interface GigabitEthernet0/0/0
[R1-GigabitEthernet0/0/0] quit    # remonte d'un niveau
[R1] return                       # retour direct à la vue utilisateur (Ctrl+Z)</pre>
<ul><li><code>undo</code> annule une commande (équivalent de <code>no</code> chez Cisco).</li>
<li>Abréviations acceptées si elles ne sont pas ambiguës : <code>dis cu</code> = <code>display current-configuration</code>. Tab complète, <code>?</code> affiche l'aide.</li>
<li>Niveaux de commandes : 0 visite, 1 surveillance, 2 configuration, 3 à 15 gestion.</li></ul>
<h3>Fichiers et configuration</h3><pre>save                              # enregistre (fichier par défaut vrpcfg.zip)
display current-configuration     # configuration en cours
display saved-configuration       # configuration enregistrée
display startup                   # fichiers utilisés au prochain démarrage
display this                      # configuration de la vue en cours
reset saved-configuration         # efface la configuration enregistrée
reboot
dir                               # fichiers de flash:
startup system-software xxx.cc    # logiciel du prochain démarrage</pre>
<h3>Accès à distance sécurisé (SSH)</h3><pre>[R1] aaa
[R1-aaa] local-user admin password irreversible-cipher Huawei@123
[R1-aaa] local-user admin privilege level 15
[R1-aaa] local-user admin service-type ssh
[R1-aaa] quit
[R1] stelnet server enable
[R1] rsa local-key-pair create
[R1] user-interface vty 0 4
[R1-ui-vty0-4] authentication-mode aaa
[R1-ui-vty0-4] protocol inbound ssh
[R1] ssh user admin authentication-type password
[R1] ssh user admin service-type stelnet</pre>
<h3>Pièges</h3><ul><li><code>save</code> se tape dans la vue utilisateur (ou système selon les versions) et demande une confirmation <code>Y</code>.</li><li>Console : 9600 bit/s, 8 bits, sans parité, 1 bit d'arrêt.</li></ul>`},

/* ===================== SWITCHING ===================== */
{t:"Switching", title:"VLAN et types de ports", html:`
<h3>À retenir</h3><ul>
<li>Étiquette 802.1Q : 4 octets (TPID 0x8100, priorité 3 bits, CFI 1 bit, VID 12 bits). VLAN utilisables : 1 à 4094. VLAN 1 par défaut.</li>
<li>Chaque port a un <b>PVID</b> (VLAN par défaut) utilisé pour les trames reçues sans étiquette.</li></ul>
<table><thead><tr><th>Type</th><th>Réception sans étiquette</th><th>Réception avec étiquette</th><th>Émission</th></tr></thead><tbody>
<tr><td><b>Access</b></td><td>Étiquetée avec le PVID</td><td>Acceptée seulement si VID = PVID</td><td>Étiquette retirée</td></tr>
<tr><td><b>Trunk</b></td><td>Étiquetée avec le PVID (si autorisé)</td><td>Acceptée si le VLAN est autorisé</td><td>Sans étiquette si VID = PVID, sinon étiquetée</td></tr>
<tr><td><b>Hybrid</b></td><td>Étiquetée avec le PVID (si autorisé)</td><td>Acceptée si le VLAN est autorisé</td><td>Selon la liste tagged / untagged du port</td></tr></tbody></table>
<h3>Configuration</h3><pre>[SW1] vlan batch 10 20 30
[SW1] interface GigabitEthernet0/0/1
[SW1-GigabitEthernet0/0/1] port link-type access
[SW1-GigabitEthernet0/0/1] port default vlan 10
[SW1] interface GigabitEthernet0/0/24
[SW1-GigabitEthernet0/0/24] port link-type trunk
[SW1-GigabitEthernet0/0/24] port trunk allow-pass vlan 10 20 30
[SW1-GigabitEthernet0/0/24] port trunk pvid vlan 99          # VLAN natif, si demandé
[SW1] interface GigabitEthernet0/0/2
[SW1-GigabitEthernet0/0/2] port link-type hybrid
[SW1-GigabitEthernet0/0/2] port hybrid pvid vlan 10
[SW1-GigabitEthernet0/0/2] port hybrid untagged vlan 10 20
[SW1-GigabitEthernet0/0/2] port hybrid tagged vlan 30
# Plusieurs ports d'un coup :
[SW1] port-group group-member GigabitEthernet0/0/3 to GigabitEthernet0/0/10</pre>
<h3>Vérifier</h3><pre>display vlan
display port vlan
display interface brief</pre>
<h3>Pièges</h3><ul><li>Changer le type d'un port qui a déjà une configuration de VLAN échoue : retirez d'abord cette configuration (<code>undo port default vlan</code>…).</li>
<li>Un trunk n'autorise que le VLAN 1 par défaut : pensez à <code>port trunk allow-pass vlan</code>.</li>
<li>Le PVID doit être identique aux deux bouts d'un trunk, sinon les VLAN natifs se mélangent.</li></ul>`},
{t:"Switching", title:"Routage entre VLAN", html:`
<h3>Avec un commutateur de niveau 3 (Vlanif)</h3><pre>[SW1] vlan batch 10 20
[SW1] interface Vlanif10
[SW1-Vlanif10] ip address 192.168.10.254 24
[SW1] interface Vlanif20
[SW1-Vlanif20] ip address 192.168.20.254 24</pre>
<p>L'interface Vlanif n'est active que si au moins un port actif appartient au VLAN.</p>
<h3>Avec un routeur sur un trunk (router on a stick)</h3><pre>[R1] interface GigabitEthernet0/0/1.10
[R1-GigabitEthernet0/0/1.10] dot1q termination vid 10
[R1-GigabitEthernet0/0/1.10] ip address 192.168.10.254 24
[R1-GigabitEthernet0/0/1.10] arp broadcast enable
[R1] interface GigabitEthernet0/0/1.20
[R1-GigabitEthernet0/0/1.20] dot1q termination vid 20
[R1-GigabitEthernet0/0/1.20] ip address 192.168.20.254 24
[R1-GigabitEthernet0/0/1.20] arp broadcast enable</pre>
<p>Le port du commutateur vers le routeur doit être en trunk et autoriser les VLAN 10 et 20.</p>
<h3>Pièges</h3><ul><li>Oublier <code>arp broadcast enable</code> sur la sous-interface : les PC ne joignent pas leur passerelle.</li><li>La passerelle des PC doit être l'adresse de la Vlanif ou de la sous-interface de leur VLAN.</li></ul>`},
{t:"Switching", title:"STP, RSTP et MSTP", html:`
<h3>Fonctionnement</h3><ol>
<li><b>Élection du pont racine</b> : plus petit identifiant de pont = priorité (32768 par défaut, multiple de 4096) puis adresse MAC.</li>
<li><b>Port racine</b> sur chaque autre commutateur : plus petit coût vers la racine, puis plus petit identifiant du pont émetteur, puis plus petit identifiant de port émetteur.</li>
<li><b>Port désigné</b> : un par segment, celui qui offre le meilleur chemin vers la racine. Tous les ports de la racine sont désignés.</li>
<li>Les autres ports sont bloqués (alternate en RSTP).</li></ol>
<ul><li>Temporisateurs STP : Hello 2 s, Forward Delay 15 s, Max Age 20 s. États STP : disabled, blocking, listening, learning, forwarding (30 à 50 s de convergence).</li>
<li><b>RSTP</b> (802.1w) : états discarding, learning, forwarding ; rôles root, designated, alternate (secours du port racine), backup (secours d'un port désigné) ; convergence en quelques secondes grâce au mécanisme proposition / accord et aux ports de bordure.</li>
<li><b>MSTP</b> (802.1s, mode par défaut chez Huawei) : des groupes de VLAN sont associés à des instances, chacune avec sa topologie, pour répartir la charge. Tous les commutateurs d'une région doivent avoir le même nom de région, la même révision et la même table VLAN-instance.</li></ul>
<h3>Configuration</h3><pre>[SW1] stp mode rstp
[SW1] stp root primary              # ou stp priority 0
[SW2] stp root secondary            # priorité 4096
[SW1] interface GigabitEthernet0/0/5
[SW1-GigabitEthernet0/0/5] stp edged-port enable     # port vers un PC
[SW1] stp bpdu-protection                           # coupe un port de bordure qui reçoit un BPDU
[SW1-GigabitEthernet0/0/1] stp root-protection       # sur un port désigné
[SW1-GigabitEthernet0/0/2] stp loop-protection       # sur un port racine ou alternate
# MSTP
[SW1] stp mode mstp
[SW1] stp region-configuration
[SW1-mst-region] region-name RG1
[SW1-mst-region] revision-level 1
[SW1-mst-region] instance 1 vlan 10 20
[SW1-mst-region] instance 2 vlan 30 40
[SW1-mst-region] active region-configuration
[SW1] stp instance 1 root primary
[SW1] stp instance 2 root secondary</pre>
<h3>Vérifier</h3><pre>display stp brief
display stp region-configuration
display stp instance 1 brief</pre>
<h3>Pièges</h3><ul><li>Oublier <code>active region-configuration</code> : la configuration MSTP n'est pas appliquée.</li><li>Le coût de chemin dépend de la norme de calcul choisie ; à l'examen, regardez les valeurs données dans l'énoncé.</li></ul>`},
{t:"Switching", title:"Agrégation de liens (Eth-Trunk) et sécurité de port", html:`
<h3>À retenir</h3><ul>
<li>L'Eth-Trunk additionne les débits, supporte la perte d'un lien et répartit le trafic par flux (hachage des adresses).</li>
<li>Deux modes : <b>manuel</b> (tous les liens actifs, pas de négociation) et <b>LACP</b> (négociation, liens de secours, détection des erreurs de câblage). La priorité système (32768 par défaut, la plus petite gagne) désigne le côté qui choisit les liens actifs ; la priorité des ports départage les liens.</li>
<li>Les membres doivent avoir le même débit et le même mode duplex.</li></ul>
<pre>[SW1] interface Eth-Trunk 1
[SW1-Eth-Trunk1] mode lacp                # lacp-static sur les versions anciennes
[SW1-Eth-Trunk1] trunkport GigabitEthernet 0/0/1 to 0/0/3
[SW1-Eth-Trunk1] max active-linknumber 2
[SW1-Eth-Trunk1] port link-type trunk
[SW1-Eth-Trunk1] port trunk allow-pass vlan 10 20
[SW1] lacp priority 100                   # priorité système
display eth-trunk 1</pre>
<h3>Sécurité de niveau 2</h3><pre>[SW1-GigabitEthernet0/0/5] port-security enable
[SW1-GigabitEthernet0/0/5] port-security max-mac-num 2
[SW1-GigabitEthernet0/0/5] port-security protect-action restrict
[SW1-GigabitEthernet0/0/5] port-security mac-address sticky
[SW1-GigabitEthernet0/0/5] port-isolate enable          # isolement des ports d'un même VLAN
[SW1] dhcp snooping enable
[SW1-GigabitEthernet0/0/24] dhcp snooping trusted       # seul port autorisé vers le vrai serveur DHCP</pre>`},

/* ===================== ROUTING ===================== */
{t:"Routing", title:"Table de routage et routes statiques", html:`
<h3>Choix d'une route</h3><ol>
<li><b>Plus longue correspondance</b> : le préfixe le plus long qui contient la destination gagne, quel que soit le protocole.</li>
<li>À préfixe égal, entre protocoles : la plus petite <b>préférence</b>.</li>
<li>À préférence égale, dans un même protocole : le plus petit <b>coût</b>. À coût égal : partage de charge (ECMP).</li></ol>
<table><thead><tr><th>Source</th><th>Préférence Huawei</th><th>(Cisco)</th></tr></thead><tbody>
<tr><td>Direct</td><td>0</td><td>0</td></tr><tr><td>OSPF interne</td><td>10</td><td>110</td></tr><tr><td>IS-IS</td><td>15</td><td>115</td></tr>
<tr><td>Statique</td><td>60</td><td>1</td></tr><tr><td>RIP</td><td>100</td><td>120</td></tr><tr><td>OSPF externe (ASE, NSSA)</td><td>150</td><td>110</td></tr>
<tr><td>BGP (IBGP et EBGP)</td><td>255</td><td>200 / 20</td></tr></tbody></table>
<h3>Configuration</h3><pre>[R1] ip route-static 10.0.0.0 8 192.168.12.2                # par le saut suivant
[R1] ip route-static 10.0.0.0 255.0.0.0 GigabitEthernet0/0/1 192.168.12.2
[R1] ip route-static 0.0.0.0 0 202.1.1.1                    # route par défaut
[R1] ip route-static 10.0.0.0 8 192.168.13.3 preference 70  # route de secours (flottante)
[R1] ip route-static 172.16.0.0 16 NULL0                    # trou noir pour une route agrégée
display ip routing-table
display ip routing-table 10.1.1.1         # route utilisée pour cette destination
display ip routing-table protocol static</pre>
<h3>Pièges</h3><ul><li>Sur Ethernet, indiquez le saut suivant (pas seulement l'interface de sortie).</li><li>Une route statique n'apparaît que si son saut suivant est joignable.</li><li>Il faut une route <b>dans les deux sens</b> : le ping échoue si le retour n'est pas routé.</li></ul>`},
{t:"Routing", title:"OSPF : principes", html:`
<h3>À retenir</h3><ul>
<li>Protocole à état de liens, IGP, protocole IP 89. Chaque routeur construit la base des états de liens (LSDB), puis calcule l'arbre des plus courts chemins (algorithme de Dijkstra).</li>
<li><b>Router ID</b> : identifiant de 32 bits, unique. Fixez-le à la main (<code>ospf 1 router-id 1.1.1.1</code>) ; sinon il est choisi automatiquement parmi les adresses des interfaces.</li>
<li>Paquets : Hello, DD (description de base), LSR (demande), LSU (mise à jour), LSAck (accusé). Hello vers 224.0.0.5 ; vers le DR et le BDR : 224.0.0.6.</li>
<li>Hello 10 s et Dead 40 s sur broadcast et P2P (30 s et 120 s sur NBMA).</li>
<li>États des voisins : Down, Init, 2-Way, ExStart, Exchange, Loading, Full. L'élection du DR a lieu après 2-Way ; sur un réseau broadcast, les DROther restent en 2-Way entre eux et passent en Full avec le DR et le BDR.</li>
<li><b>Conditions pour devenir voisins</b> : même aire, mêmes intervalles Hello et Dead, même authentification, même masque sur un réseau broadcast, même type d'aire (stub…), Router ID différents. Huawei ne vérifie pas la MTU par défaut ; avec <code>ospf mtu-enable</code>, une MTU différente bloque les voisins en ExStart ou Exchange.</li>
<li><b>DR / BDR</b> (réseaux broadcast et NBMA) : priorité la plus haute (1 par défaut, 0 = jamais DR), puis Router ID le plus haut. L'élection n'est pas préemptive.</li>
<li><b>Coût</b> = bande passante de référence (100 Mbit/s par défaut) / débit, au moins 1. Avec des liens à 1 Gbit/s et plus, augmentez la référence sur tous les routeurs : <code>bandwidth-reference 10000</code>.</li></ul>
<h3>Types de réseaux</h3><p>Broadcast (Ethernet, DR élu), P2P (PPP, pas de DR), NBMA, P2MP. On peut forcer : <code>ospf network-type p2p</code> sur une liaison Ethernet entre deux routeurs pour éviter l'élection.</p>`},
{t:"Routing", title:"OSPF : configuration, aires et LSA", html:`
<h3>Configuration de base</h3><pre>[R1] ospf 1 router-id 1.1.1.1
[R1-ospf-1] area 0
[R1-ospf-1-area-0.0.0.0] network 10.1.12.0 0.0.0.255
[R1-ospf-1-area-0.0.0.0] network 1.1.1.1 0.0.0.0
[R1-ospf-1] silent-interface GigabitEthernet0/0/2      # côté utilisateurs : pas de Hello
[R1-ospf-1] default-route-advertise always             # annonce une route par défaut
[R1-ospf-1] import-route static                        # redistribue les routes statiques
[R1-GigabitEthernet0/0/0] ospf cost 20
[R1-GigabitEthernet0/0/0] ospf dr-priority 0
[R1-GigabitEthernet0/0/0] ospf timer hello 5
# Authentification
[R1-GigabitEthernet0/0/0] ospf authentication-mode md5 1 cipher Huawei@123
[R1-ospf-1-area-0.0.0.0] authentication-mode md5 1 cipher Huawei@123   # pour toute l'aire</pre>
<h3>Aires et rôles</h3><ul>
<li>L'aire 0 (backbone) relie toutes les autres. <b>ABR</b> : routeur entre l'aire 0 et une autre aire. <b>ASBR</b> : routeur qui importe des routes externes.</li></ul>
<table><thead><tr><th>LSA</th><th>Émis par</th><th>Contenu, diffusion</th></tr></thead><tbody>
<tr><td>Type 1 Router</td><td>Chaque routeur</td><td>Ses liens, dans son aire</td></tr>
<tr><td>Type 2 Network</td><td>Le DR</td><td>Les routeurs du segment, dans l'aire</td></tr>
<tr><td>Type 3 Summary</td><td>L'ABR</td><td>Les réseaux des autres aires</td></tr>
<tr><td>Type 4 ASBR Summary</td><td>L'ABR</td><td>Comment joindre l'ASBR</td></tr>
<tr><td>Type 5 External</td><td>L'ASBR</td><td>Routes externes, dans tout le domaine sauf stub et NSSA</td></tr>
<tr><td>Type 7 NSSA External</td><td>L'ASBR d'une NSSA</td><td>Routes externes dans la NSSA, converties en type 5 par l'ABR</td></tr></tbody></table>
<ul><li><b>Stub</b> (<code>stub</code> sur tous les routeurs de l'aire) : pas de LSA 4 et 5, route par défaut injectée. <b>Totally stub</b> : <code>stub no-summary</code> sur l'ABR, plus de LSA 3 non plus. <b>NSSA</b> (<code>nssa</code>) : stub mais avec un ASBR local (LSA 7).</li>
<li>Agrégation sur l'ABR : <code>abr-summary 10.1.0.0 255.255.0.0</code> dans la vue de l'aire. Sur l'ASBR : <code>asbr-summary</code>.</li></ul>
<h3>Vérifier</h3><pre>display ospf peer brief
display ospf peer
display ospf interface
display ospf lsdb
display ip routing-table protocol ospf
reset ospf process                  # relance après un changement de Router ID</pre>
<h3>Pièges</h3><ul><li>Changer le Router ID ne prend effet qu'après <code>reset ospf process</code>.</li><li>Voisins bloqués en ExStart ou Exchange : MTU différente avec <code>ospf mtu-enable</code>, ou Router ID en double.</li><li>Une aire non reliée à l'aire 0 ne reçoit pas les routes (lien virtuel nécessaire).</li></ul>`},
{t:"Routing", title:"VRRP, RIP, BGP et politiques de routage", html:`
<h3>VRRP</h3><ul><li>Plusieurs routeurs partagent une adresse IP virtuelle, la passerelle des PC. Le <b>Master</b> (priorité la plus haute, de 1 à 254, 100 par défaut, puis IP la plus haute) répond ; les Backup attendent. Annonces toutes les secondes vers 224.0.0.18 (protocole 112). Adresse MAC virtuelle 0000-5E00-01xx. Préemption activée par défaut.</li></ul>
<pre>[R1-GigabitEthernet0/0/1] vrrp vrid 1 virtual-ip 192.168.1.254
[R1-GigabitEthernet0/0/1] vrrp vrid 1 priority 120
[R1-GigabitEthernet0/0/1] vrrp vrid 1 preempt-mode timer delay 20
[R1-GigabitEthernet0/0/1] vrrp vrid 1 track interface GigabitEthernet0/0/2 reduced 30
display vrrp brief</pre>
<p>Avec <code>track</code>, si le lien vers l'extérieur tombe, la priorité baisse de 30 et le Backup devient Master.</p>
<h3>RIP</h3><ul><li>Vecteur de distance, métrique = nombre de sauts (16 = inaccessible), mises à jour toutes les 30 s, UDP 520, RIPv2 en multicast 224.0.0.9 avec masques (VLSM) et authentification.</li></ul>
<pre>[R1] rip 1
[R1-rip-1] version 2
[R1-rip-1] network 10.0.0.0          # réseau par classe</pre>
<h3>BGP (notions)</h3><ul><li>Protocole à vecteur de chemin entre systèmes autonomes (EGP), sur TCP 179. EBGP entre AS différents, IBGP dans un même AS. États : Idle, Connect, Active, OpenSent, OpenConfirm, Established.</li></ul>
<pre>[R1] bgp 100
[R1-bgp] router-id 1.1.1.1
[R1-bgp] peer 10.1.12.2 as-number 200
[R1-bgp] network 192.168.1.0 24
display bgp peer
display bgp routing-table</pre>
<h3>Filtrer et contrôler les routes</h3><pre>[R1] ip ip-prefix P1 index 10 permit 192.168.1.0 24
[R1] route-policy RP permit node 10
[R1-route-policy] if-match ip-prefix P1
[R1-route-policy] apply cost 50
[R1] ospf 1
[R1-ospf-1] import-route static route-policy RP</pre>
<p>Seules les routes statiques vers 192.168.1.0/24 sont importées, avec un coût de 50. Une route-policy se termine par un refus implicite.</p>`},

/* ===================== SERVICES ===================== */
{t:"Services", title:"DHCP", html:`
<h3>À retenir</h3><ul><li>Échanges DORA : Discover (diffusion), Offer, Request, ACK. Serveur UDP 67, client UDP 68. Renouvellement à 50 % du bail (T1), puis à 87,5 % (T2).</li>
<li>Le <b>relais DHCP</b> transforme la diffusion du client en unicast vers un serveur d'un autre réseau.</li>
<li>Options utiles : 3 (passerelle), 6 (DNS), 43 (adresse de l'AC pour les bornes Wi-Fi).</li></ul>
<h3>Serveur avec pool global</h3><pre>[R1] dhcp enable
[R1] ip pool VLAN10
[R1-ip-pool-VLAN10] network 192.168.10.0 mask 24
[R1-ip-pool-VLAN10] gateway-list 192.168.10.254
[R1-ip-pool-VLAN10] dns-list 8.8.8.8
[R1-ip-pool-VLAN10] excluded-ip-address 192.168.10.200 192.168.10.253
[R1-ip-pool-VLAN10] lease day 3
[R1] interface Vlanif10
[R1-Vlanif10] dhcp select global</pre>
<h3>Pool d'interface (plus rapide)</h3><pre>[R1-Vlanif20] dhcp select interface
[R1-Vlanif20] dhcp server dns-list 8.8.8.8
[R1-Vlanif20] dhcp server excluded-ip-address 192.168.20.250</pre>
<h3>Relais</h3><pre>[SW1] dhcp enable
[SW1] interface Vlanif30
[SW1-Vlanif30] dhcp select relay
[SW1-Vlanif30] dhcp relay server-ip 10.1.1.1</pre>
<h3>Vérifier</h3><pre>display ip pool
display ip pool name VLAN10 used</pre>
<h3>Pièges</h3><ul><li>Oublier <code>dhcp enable</code> en vue système.</li><li>Le serveur doit avoir une route de retour vers le réseau du client relayé.</li></ul>`},
{t:"Services", title:"ACL", html:`
<h3>À retenir</h3><ul><li>Basique 2000-2999 : adresse IP source. Avancée 3000-3999 : source, destination, protocole, ports. Couche 2 4000-4999 : adresses MAC, type Ethernet.</li>
<li>Les règles sont lues dans l'ordre croissant de leur numéro (pas de 5 par défaut) ; la première qui correspond s'applique.</li>
<li>Masque générique : 0 = bit vérifié. <code>0.0.0.0</code> = une seule adresse ; <code>any</code> = toutes.</li>
<li>Avec <code>traffic-filter</code>, un paquet qui ne correspond à aucune règle est <b>autorisé</b>. Ajoutez une règle <code>deny</code> générale si vous voulez tout bloquer sauf l'autorisé.</li>
<li>Placez une ACL avancée près de la source ; une ACL basique près de la destination.</li></ul>
<pre>[R1] acl 3000
[R1-acl-adv-3000] rule 5 permit tcp source 192.168.10.0 0.0.0.255 destination 10.1.1.10 0 destination-port eq 80
[R1-acl-adv-3000] rule 10 deny ip source 192.168.10.0 0.0.0.255 destination 10.1.1.0 0.0.0.255
[R1-acl-adv-3000] rule 15 permit ip
[R1] interface GigabitEthernet0/0/1
[R1-GigabitEthernet0/0/1] traffic-filter inbound acl 3000
# Limiter l'accès SSH aux administrateurs
[R1] acl 2001
[R1-acl-basic-2001] rule permit source 192.168.99.0 0.0.0.255
[R1] user-interface vty 0 4
[R1-ui-vty0-4] acl 2001 inbound
display acl 3000          # compteurs de correspondances</pre>`},
{t:"Services", title:"NAT", html:`
<h3>Les types</h3><table><thead><tr><th>Type</th><th>Principe</th><th>Commande</th></tr></thead><tbody>
<tr><td>Statique</td><td>1 adresse privée ↔ 1 adresse publique</td><td><code>nat static global 202.1.1.10 inside 192.168.1.10</code></td></tr>
<tr><td>Dynamique (no-pat)</td><td>Groupe d'adresses publiques, sans ports</td><td><code>nat outbound 2000 address-group 1 no-pat</code></td></tr>
<tr><td>NAPT</td><td>Groupe d'adresses + ports, plusieurs vers une</td><td><code>nat outbound 2000 address-group 1</code></td></tr>
<tr><td>Easy IP</td><td>NAPT sur l'adresse de l'interface de sortie</td><td><code>nat outbound 2000</code></td></tr>
<tr><td>NAT Server</td><td>Publie un serveur interne</td><td><code>nat server protocol tcp global 202.1.1.10 www inside 192.168.1.10 www</code></td></tr></tbody></table>
<pre>[R1] acl 2000
[R1-acl-basic-2000] rule permit source 192.168.0.0 0.0.255.255
[R1] nat address-group 1 202.1.1.100 202.1.1.110
[R1] interface GigabitEthernet0/0/2                 # interface vers Internet
[R1-GigabitEthernet0/0/2] nat outbound 2000          # Easy IP
[R1-GigabitEthernet0/0/2] nat server protocol tcp global current-interface 8080 inside 192.168.1.10 80
[R1] ip route-static 0.0.0.0 0 202.1.1.1
display nat session all
display nat server</pre>
<h3>Pièges</h3><ul><li>Toutes les commandes NAT se placent sur l'interface de <b>sortie</b> vers Internet.</li><li>L'ACL de NAT désigne les adresses <b>internes</b> à traduire.</li><li>Sans route par défaut vers le fournisseur, la NAT ne sert à rien.</li></ul>`},
{t:"Services", title:"AAA, Telnet, SSH, SNMP et NTP", html:`
<ul><li><b>AAA</b> : authentification (qui êtes-vous), autorisation (ce que vous pouvez faire), traçabilité (ce que vous avez fait). Local, RADIUS (UDP 1812/1813) ou HWTACACS (TCP 49, sépare les trois fonctions).</li>
<li>Telnet envoie tout en clair : utilisez SSH (STelnet). Voir le cours VRP pour la configuration SSH complète.</li>
<li><b>SNMP</b> : la station interroge les agents (Get, Set sur UDP 161) ; les agents envoient des traps (UDP 162). v1 et v2c : communauté en clair. <b>v3</b> : authentification et chiffrement.</li>
<li><b>NTP</b> : UDP 123, la strate indique la distance à l'horloge de référence.</li></ul>
<pre>[R1] telnet server enable
[R1] user-interface vty 0 4
[R1-ui-vty0-4] authentication-mode password
[R1-ui-vty0-4] set authentication password cipher Huawei@123
[R1] ntp-service unicast-server 10.1.1.1
[R1] clock timezone UTC add 00:00:00
[R1] snmp-agent
[R1] snmp-agent sys-info version v3
[R1] lldp enable
display lldp neighbor brief</pre>`},
{t:"Services", title:"Qualité de service (notions)", html:`
<ul><li>Modèles : Best-Effort, IntServ (réservation, RSVP), <b>DiffServ</b> (marquage par paquet, le plus utilisé).</li>
<li>Marquage : 802.1p (3 bits dans l'étiquette VLAN), IP Precedence (3 bits), <b>DSCP</b> (6 bits, 64 valeurs). EF 46 pour la voix, AF pour les données importantes, CS6 pour les protocoles de routage, 0 (BE) par défaut.</li>
<li>Outils : classification et marquage, <b>limitation</b> (policing : rejette l'excédent), <b>mise en forme</b> (shaping : met l'excédent en file d'attente), files d'attente (PQ, WFQ, CBQ), prévention de congestion (WRED).</li></ul>`},

/* ===================== WLAN ===================== */
{t:"WLAN", title:"Wi-Fi : notions et architecture", html:`
<ul><li>Normes : 802.11b/g (2,4 GHz), 802.11a (5 GHz), 802.11n Wi-Fi 4 (2,4 et 5 GHz), 802.11ac Wi-Fi 5 (5 GHz), 802.11ax Wi-Fi 6 (OFDMA, MU-MIMO, 1024-QAM, 2,4 et 5 GHz ; Wi-Fi 6E ajoute 6 GHz), 802.11be Wi-Fi 7.</li>
<li>2,4 GHz : seuls les canaux 1, 6 et 11 ne se chevauchent pas. 5 GHz : beaucoup plus de canaux, moins d'interférences, portée plus courte.</li>
<li>Architecture <b>Fat AP</b> (borne autonome) ou <b>AC + Fit AP</b> (bornes gérées par un contrôleur). Le tunnel <b>CAPWAP</b> relie la borne à l'AC : UDP 5246 pour la gestion, UDP 5247 pour les données.</li>
<li>Découverte de l'AC : adresse statique, option DHCP 43, DNS, diffusion. Les bornes s'alimentent souvent en PoE.</li>
<li>Transfert des données : <b>direct</b> (la borne envoie les données sur le réseau local, choix par défaut) ou <b>tunnel</b> (les données remontent dans CAPWAP jusqu'à l'AC).</li>
<li>Sécurité : WEP cassé ; WPA2 (AES-CCMP) en PSK ou 802.1X (entreprise) ; WPA3 (SAE). Masquer le SSID ne protège pas.</li>
<li>VLAN de gestion (bornes ↔ AC) et VLAN de service (données des utilisateurs) sont distincts.</li></ul>`},
{t:"WLAN", title:"Configurer un AC et ses bornes", html:`
<p>Ordre des profils : domaine réglementaire → groupe de bornes → sécurité → SSID → VAP (qui réunit SSID, sécurité et VLAN de service) → application du VAP au groupe.</p>
<pre>[AC] vlan batch 100 101                       # 100 = gestion des bornes, 101 = service
[AC] dhcp enable
[AC] interface Vlanif100
[AC-Vlanif100] ip address 10.1.100.1 24
[AC-Vlanif100] dhcp select interface         # adresses pour les bornes
[AC] interface Vlanif101
[AC-Vlanif101] ip address 10.1.101.1 24
[AC-Vlanif101] dhcp select interface         # adresses pour les utilisateurs
[AC] capwap source interface vlanif 100
[AC] wlan
[AC-wlan-view] regulatory-domain-profile name DOMAINE
[AC-wlan-regulate-domain-DOMAINE] country-code SN
[AC-wlan-view] ap-group name GROUPE1
[AC-wlan-ap-group-GROUPE1] regulatory-domain-profile DOMAINE
[AC-wlan-view] ap auth-mode mac-auth
[AC-wlan-view] ap-id 0 ap-mac 00e0-fc12-3456
[AC-wlan-ap-0] ap-name AP-HALL
[AC-wlan-ap-0] ap-group GROUPE1
[AC-wlan-view] security-profile name SECU
[AC-wlan-sec-prof-SECU] security wpa2 psk pass-phrase Huawei@123 aes
[AC-wlan-view] ssid-profile name SSID1
[AC-wlan-ssid-prof-SSID1] ssid CAMPUS-ETUDIANTS
[AC-wlan-view] vap-profile name VAP1
[AC-wlan-vap-prof-VAP1] forward-mode tunnel
[AC-wlan-vap-prof-VAP1] service-vlan vlan-id 101
[AC-wlan-vap-prof-VAP1] ssid-profile SSID1
[AC-wlan-vap-prof-VAP1] security-profile SECU
[AC-wlan-view] ap-group name GROUPE1
[AC-wlan-ap-group-GROUPE1] vap-profile VAP1 wlan 1 radio all</pre>
<h3>Vérifier</h3><pre>display ap all                 # la borne doit être en état « nor » (normal)
display vap ssid CAMPUS-ETUDIANTS
display station all            # utilisateurs connectés</pre>
<h3>Pièges</h3><ul><li>Le commutateur entre l'AC et les bornes doit laisser passer le VLAN de gestion (et le VLAN de service en transfert direct) ; le port vers la borne a souvent le PVID 100.</li><li>Le code pays change les canaux autorisés.</li></ul>`},

/* ===================== IPv6 ===================== */
{t:"IPv6", title:"Adresses IPv6", html:`
<ul><li>128 bits en 8 groupes hexadécimaux. Écriture courte : on retire les zéros de tête de chaque groupe et on remplace <b>une seule</b> suite de groupes nuls par <code>::</code>.</li>
<li>Pas de diffusion : multicast et anycast. En-tête fixe de 40 octets ; Hop Limit remplace le TTL ; Next Header remplace Protocol ; options dans des en-têtes d'extension.</li></ul>
<table><thead><tr><th>Type</th><th>Préfixe</th></tr></thead><tbody>
<tr><td>Globale (unicast)</td><td>2000::/3</td></tr><tr><td>Lien local</td><td>FE80::/10 (automatique sur chaque interface)</td></tr>
<tr><td>Locale unique (privée)</td><td>FC00::/7</td></tr><tr><td>Multicast</td><td>FF00::/8 ; FF02::1 tous les nœuds, FF02::2 tous les routeurs, FF02::5 OSPFv3</td></tr>
<tr><td>Nœud sollicité</td><td>FF02::1:FF00:0/104 + 24 derniers bits</td></tr><tr><td>Bouclage / non spécifiée</td><td>::1 / ::</td></tr>
<tr><td>Documentation</td><td>2001:DB8::/32</td></tr></tbody></table>
<ul><li><b>EUI-64</b> : on coupe l'adresse MAC en deux, on insère FFFE au milieu, et on inverse le 7e bit (U/L).</li>
<li><b>NDP</b> (ICMPv6) remplace ARP : RS / RA (routeur), NS / NA (voisin), Redirect. <b>DAD</b> : un NS vérifie que l'adresse est libre.</li>
<li>Attribution : statique, <b>SLAAC</b> (préfixe annoncé par le RA), DHCPv6 avec état (drapeau M) ou sans état (drapeau O).</li></ul>`},
{t:"IPv6", title:"Configurer IPv6 et OSPFv3", html:`
<pre>[R1] ipv6
[R1] interface GigabitEthernet0/0/0
[R1-GigabitEthernet0/0/0] ipv6 enable
[R1-GigabitEthernet0/0/0] ipv6 address 2001:DB8:12::1 64
[R1-GigabitEthernet0/0/0] ipv6 address auto link-local
[R1-GigabitEthernet0/0/1] ipv6 address 2001:DB8:1::1 64
[R1-GigabitEthernet0/0/1] undo ipv6 nd ra halt          # annonce le préfixe aux hôtes (SLAAC)
[R1] ipv6 route-static 2001:DB8:3:: 64 2001:DB8:12::2
[R1] ipv6 route-static :: 0 2001:DB8:12::2              # route par défaut IPv6
# OSPFv3
[R1] ospfv3 1
[R1-ospfv3-1] router-id 1.1.1.1
[R1] interface GigabitEthernet0/0/0
[R1-GigabitEthernet0/0/0] ospfv3 1 area 0
display ipv6 interface brief
display ipv6 routing-table
display ospfv3 peer</pre>
<p>OSPFv3 s'active dans chaque interface (pas de commande <code>network</code>) et le Router ID reste une valeur IPv4 sur 32 bits.</p>`},

/* ===================== WAN & SECURITY ===================== */
{t:"WAN & Security", title:"PPP, PPPoE et tunnels", html:`
<ul><li><b>PPP</b> : LCP établit et teste le lien, puis authentification facultative (<b>PAP</b> : mot de passe en clair, en 2 échanges ; <b>CHAP</b> : défi et réponse hachée en MD5, en 3 échanges), puis NCP (IPCP pour IPv4).</li>
<li><b>PPPoE</b> : PPP sur Ethernet pour l'accès Internet (phases Discovery puis Session). MTU 1492.</li>
<li><b>GRE</b> : tunnel sans chiffrement. <b>IPsec</b> : authentification (AH) et chiffrement (ESP), souvent pour relier des sites.</li></ul>
<pre># CHAP côté serveur (authentificateur)
[R1] aaa
[R1-aaa] local-user client1 password cipher Huawei@123
[R1-aaa] local-user client1 service-type ppp
[R1] interface Serial1/0/0
[R1-Serial1/0/0] link-protocol ppp
[R1-Serial1/0/0] ppp authentication-mode chap
# côté client
[R2-Serial1/0/0] ppp chap user client1
[R2-Serial1/0/0] ppp chap password cipher Huawei@123</pre>`},
{t:"WAN & Security", title:"Pare-feu et sécurité", html:`
<ul><li>Pare-feu Huawei (USG) : les interfaces appartiennent à des <b>zones</b> : local 100, trust 85, dmz 50, untrust 5. Le trafic entre zones est refusé par défaut ; une <b>politique de sécurité</b> l'autorise.</li>
<li>Pare-feu à états : la table de sessions laisse passer automatiquement les réponses.</li>
<li>Menaces classiques : inondation MAC (→ sécurité de port), faux serveur DHCP (→ DHCP snooping), usurpation ARP (→ DAI), attaques DoS et DDoS, hameçonnage.</li>
<li>Cryptographie : symétrique (AES), asymétrique (RSA), hachage (SHA-2 ; MD5 n'est plus sûr).</li></ul>
<pre>[FW] firewall zone trust
[FW-zone-trust] add interface GigabitEthernet1/0/1
[FW] firewall zone untrust
[FW-zone-untrust] add interface GigabitEthernet1/0/2
[FW] security-policy
[FW-policy-security] rule name LAN_VERS_INTERNET
[FW-policy-security-rule-LAN_VERS_INTERNET] source-zone trust
[FW-policy-security-rule-LAN_VERS_INTERNET] destination-zone untrust
[FW-policy-security-rule-LAN_VERS_INTERNET] source-address 192.168.1.0 24
[FW-policy-security-rule-LAN_VERS_INTERNET] action permit</pre>`},

/* ===================== SDN & DCN ===================== */
{t:"SDN & DCN", title:"SDN, automatisation et centres de données", html:`
<ul><li><b>SDN</b> : le plan de contrôle (décision) est centralisé dans un contrôleur, le plan de transfert reste dans les équipements. Interfaces nord (applications ↔ contrôleur) et sud (contrôleur ↔ équipements : OpenFlow, NETCONF). Contrôleur Huawei : iMaster NCE.</li>
<li><b>NETCONF</b> (TCP 830 sur SSH) transporte des configurations en XML décrites par des modèles <b>YANG</b>. RESTCONF fait de même sur HTTPS. La télémétrie pousse les mesures en continu (plus réactif que SNMP).</li>
<li>Automatisation en Python : Paramiko (SSH), telnetlib (Telnet), ncclient (NETCONF). Exemple : se connecter, envoyer <code>display version</code>, enregistrer la sortie.</li>
<li><b>Centre de données</b> : architecture <b>spine-leaf</b> (chaque leaf relié à chaque spine, deux sauts au plus entre deux serveurs), VXLAN pour étendre le niveau 2 au-dessus d'un réseau IP.</li></ul>
<pre># Exemple Python avec Paramiko
import paramiko, time
c = paramiko.SSHClient()
c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
c.connect("192.168.1.1", username="admin", password="Huawei@123")
sh = c.invoke_shell()
sh.send("screen-length 0 temporary\\n")
sh.send("display version\\n")
time.sleep(2)
print(sh.recv(65535).decode())
c.close()</pre>`},

/* ===================== MANAGEMENT ===================== */
{t:"Management", title:"Gestion et dépannage", html:`
<h3>Méthode de dépannage</h3><ol><li>Couche 1 : <code>display interface brief</code> (état up / down, erreurs).</li><li>Couche 2 : <code>display vlan</code>, <code>display port vlan</code>, <code>display mac-address</code>, <code>display stp brief</code>.</li>
<li>Couche 3 : <code>display ip interface brief</code>, <code>display ip routing-table</code>, <code>ping</code>, <code>tracert</code>, <code>display arp</code>.</li><li>Protocoles : <code>display ospf peer brief</code>, <code>display vrrp brief</code>, <code>display ip pool</code>, <code>display nat session all</code>.</li>
<li>Journaux : <code>display logbuffer</code>, <code>display trapbuffer</code>.</li></ol>
<h3>Commandes utiles</h3><pre>display version
display device
display cpu-usage
display memory-usage
display elabel
screen-length 0 temporary        # affiche tout sans pagination
undo terminal monitor            # coupe les messages à l'écran
terminal debugging               # affiche le débogage
info-center loghost 10.1.1.20    # envoie les journaux à un serveur Syslog</pre>`}
];
