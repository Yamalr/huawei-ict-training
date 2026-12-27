/* Cours avancés (niveau HCIP / HCIE) : centres de données, sécurité, routage avancé. */
window.COURSES.push(
/* ===================== DCN ===================== */
{t:"DCN", title:"Architecture des centres de données", html:`
<h3>À retenir</h3><ul>
<li>L'architecture classique à trois niveaux (accès, agrégation, cœur) avec STP gaspille des liens et supporte mal le trafic est-ouest (entre serveurs), devenu majoritaire avec la virtualisation.</li>
<li><b>Spine-leaf</b> (réseau CLOS) : chaque leaf (commutateur d'accès des serveurs) est relié à chaque spine. Entre deux serveurs : leaf → spine → leaf, toujours le même nombre de sauts. Pas de STP dans la fabrique : du routage de niveau 3 avec <b>ECMP</b> sur tous les liens.</li>
<li>Pour grandir : ajouter des leafs (plus de ports serveurs) ou des spines (plus de bande passante). Nombre de liens = spines × leafs.</li>
<li><b>Taux de sursouscription</b> d'un leaf = bande passante vers les serveurs / bande passante vers les spines. Exemple : 48 × 10 Gbit/s vers les serveurs et 4 × 40 Gbit/s vers les spines : 480 / 160 = 3:1.</li>
<li>Rôles : leaf serveur, <b>border leaf</b> (sortie vers le WAN, les pare-feu), service leaf, spine. La fabrique a un <b>underlay</b> (réseau IP physique, OSPF ou EBGP) et un <b>overlay</b> (réseaux virtuels VXLAN contrôlés par BGP EVPN).</li>
<li>Commutateurs Huawei de centre de données : gamme <b>CloudEngine</b> (CE). Contrôleur SDN : <b>iMaster NCE-Fabric</b>.</li></ul>
<h3>Redondance des leafs</h3><ul>
<li><b>Empilement</b> (iStack pour les commutateurs fixes, CSS pour les châssis) : plusieurs commutateurs ne forment qu'un équipement logique, avec un seul plan de contrôle. Simple, mais une mise à jour touche tout l'empilement.</li>
<li><b>M-LAG</b> (agrégation multi-châssis) : deux commutateurs indépendants présentent au serveur une seule agrégation de liens. Chacun garde son propre plan de contrôle, ce qui permet de les mettre à jour l'un après l'autre. Éléments : groupe <b>DFS</b>, <b>peer-link</b> entre les deux, lien de <b>keepalive</b> pour détecter le double actif.</li></ul>
<pre>[CE1] dfs-group 1
[CE1-dfs-group-1] dual-active detection source ip 10.1.1.1 peer 10.1.1.2   # keepalive
[CE1-dfs-group-1] priority 150
[CE1] interface Eth-Trunk0
[CE1-Eth-Trunk0] mode lacp-static
[CE1-Eth-Trunk0] peer-link 1                            # lien entre les deux membres M-LAG
[CE1] interface Eth-Trunk10
[CE1-Eth-Trunk10] mode lacp-static
[CE1-Eth-Trunk10] dfs-group 1 m-lag 1                   # agrégation vers le serveur
[CE1] commit</pre>
<h3>Particularité des CloudEngine : la validation</h3><p>Les CloudEngine (VRP8) appliquent la configuration en <b>deux temps</b> : les commandes s'accumulent dans une configuration candidate, et rien ne s'applique avant <code>commit</code>. <code>display configuration candidate</code> montre ce qui attend ; <code>abort</code> annule.</p>`},
{t:"DCN", title:"VXLAN", html:`
<h3>Pourquoi VXLAN</h3><ul>
<li>Les VLAN sont limités à 4094 et à un domaine de niveau 2 étendu par STP. Les machines virtuelles doivent pouvoir migrer d'un serveur à l'autre en gardant leur adresse IP, donc dans le même segment de niveau 2, même à travers un réseau routé.</li>
<li><b>VXLAN</b> encapsule la trame Ethernet d'origine dans <b>UDP</b> (port de destination <b>4789</b>) sur IP. L'identifiant <b>VNI</b> fait <b>24 bits</b> : environ 16 millions de segments.</li>
<li>Surcoût : <b>50 octets</b> (Ethernet externe 14 + IP externe 20 + UDP 8 + en-tête VXLAN 8). Il faut augmenter la MTU de l'underlay, par exemple à 1550 ou plus (souvent 9000, jumbo frames).</li>
<li><b>VTEP</b> : équipement qui encapsule et désencapsule (ici, les leafs). Interface logique <b>NVE</b> (Network Virtualization Edge), avec une adresse source (souvent un bouclage).</li>
<li>Chez Huawei, un segment VXLAN est un <b>bridge domain (BD)</b> associé à un VNI. Les serveurs y entrent par des <b>sous-interfaces de service</b> (mode l2) qui associent un VLAN au BD.</li>
<li>Le port source UDP est calculé à partir du flux d'origine (hachage) : cela répartit la charge sur les chemins ECMP de l'underlay.</li>
<li>Trafic <b>BUM</b> (diffusion, monodiffusion inconnue, multicast) : réplication par le VTEP d'entrée vers chaque VTEP distant (<b>head-end replication</b>), ou multicast dans l'underlay.</li></ul>
<h3>VXLAN statique (liste de pairs à la main)</h3><pre>[Leaf1] bridge-domain 10
[Leaf1-bd10] vxlan vni 10010
[Leaf1] interface GE1/0/1.1 mode l2
[Leaf1-GE1/0/1.1] encapsulation dot1q vid 10
[Leaf1-GE1/0/1.1] bridge-domain 10
[Leaf1] interface Nve1
[Leaf1-Nve1] source 1.1.1.1
[Leaf1-Nve1] vni 10010 head-end peer-list 2.2.2.2
[Leaf1] commit
display vxlan tunnel
display vxlan vni
display bridge-domain</pre>
<p>Le mode statique ne passe pas à l'échelle : il faut déclarer chaque pair sur chaque VTEP, et les adresses MAC s'apprennent par inondation. D'où BGP EVPN.</p>`},
{t:"DCN", title:"BGP EVPN et passerelle distribuée", html:`
<h3>BGP EVPN, plan de contrôle de VXLAN</h3><ul>
<li>EVPN utilise BGP (famille d'adresses l2vpn evpn) pour annoncer les adresses MAC et IP des machines et découvrir automatiquement les VTEP. Moins d'inondation, mobilité des machines, multi-locataires.</li>
<li>Types de routes principaux : <b>type 2</b> (MAC/IP Advertisement : adresse MAC et IP d'une machine), <b>type 3</b> (Inclusive Multicast : découverte des VTEP et liste de réplication BUM), <b>type 5</b> (IP Prefix : préfixes IP, pour le routage entre segments et vers l'extérieur). Les types 1 et 4 servent au multi-attachement (Ethernet Segment).</li>
<li><b>RD</b> (Route Distinguisher) rend les routes uniques ; <b>RT</b> (Route Target) décide quelles routes chaque VTEP importe dans quel BD ou VRF.</li>
<li>Dans une fabrique, les spines servent souvent de <b>réflecteurs de routes</b> BGP EVPN pour éviter le maillage complet entre leafs.</li></ul>
<h3>Passerelle distribuée (anycast)</h3><ul>
<li>Chaque leaf porte la passerelle de chaque segment, avec la <b>même adresse IP et la même adresse MAC</b> sur tous les leafs (interface <b>Vbdif</b>). Une machine trouve sa passerelle sur son propre leaf, même après migration : le routage se fait au plus près.</li>
<li>Entre segments, le routage se fait par une VRF commune avec un VNI de niveau 3 (routage symétrique IRB).</li></ul>
<pre>[Leaf1] evpn-overlay enable
[Leaf1] bgp 100
[Leaf1-bgp] peer 3.3.3.3 as-number 100
[Leaf1-bgp] peer 3.3.3.3 connect-interface LoopBack0
[Leaf1-bgp] l2vpn-family evpn
[Leaf1-bgp-af-evpn] peer 3.3.3.3 enable
[Leaf1-bgp-af-evpn] peer 3.3.3.3 advertise irb
[Leaf1] bridge-domain 10
[Leaf1-bd10] vxlan vni 10010
[Leaf1-bd10] evpn
[Leaf1-bd10-evpn] route-distinguisher 10:1
[Leaf1-bd10-evpn] vpn-target 10:1 export-extcommunity
[Leaf1-bd10-evpn] vpn-target 10:1 import-extcommunity
[Leaf1] interface Nve1
[Leaf1-Nve1] source 1.1.1.1
[Leaf1-Nve1] vni 10010 head-end peer-list protocol bgp
[Leaf1] interface Vbdif10
[Leaf1-Vbdif10] ip address 192.168.10.1 24
[Leaf1-Vbdif10] mac-address 0000-5e00-0101
[Leaf1-Vbdif10] vxlan anycast-gateway enable
[Leaf1] commit
display bgp evpn peer
display bgp evpn all routing-table
display vxlan tunnel</pre>
<h3>Pièges</h3><ul><li>Oublier <code>commit</code> sur CloudEngine.</li><li>MTU de l'underlay trop petite : les paquets VXLAN sont perdus ou fragmentés.</li><li>RT d'import et d'export incohérents : les routes EVPN arrivent mais ne sont pas importées.</li></ul>`},
{t:"DCN", title:"Réseau sans perte, stockage et SDN", html:`
<ul><li>Le stockage et le calcul (IA, HPC) exigent un réseau <b>sans perte</b> : <b>RoCE</b> (RDMA sur Ethernet) s'appuie sur <b>PFC</b> (contrôle de flux par priorité, qui met en pause une seule classe de trafic) et <b>ECN</b> (marquage de congestion, qui fait ralentir l'émetteur). Huawei regroupe ces techniques sous le nom AI Fabric (iLossless).</li>
<li>Stockage en réseau : <b>FC SAN</b> (Fibre Channel, réseau dédié), <b>iSCSI</b> (SCSI sur TCP/IP), <b>NVMe over Fabrics</b> (sur RoCE ou FC). NAS = partage de fichiers (NFS, CIFS/SMB).</li>
<li><b>SDN de centre de données</b> : iMaster NCE-Fabric pilote la fabrique (création des réseaux logiques, VXLAN automatique, liaison avec les plateformes de cloud comme OpenStack), par des API nord (REST) et sud (NETCONF).</li>
<li><b>Virtualisation</b> : un hyperviseur héberge des machines virtuelles reliées à un commutateur virtuel ; la migration à chaud d'une machine exige que son segment de niveau 2 existe sur le serveur d'arrivée, d'où VXLAN.</li></ul>`},

/* ===================== SECURITY (HCIP) ===================== */
{t:"Security", title:"Pare-feu Huawei (USG) : zones, politiques, sessions", html:`
<h3>À retenir</h3><ul>
<li>Zones par défaut : <b>local</b> (100, le pare-feu lui-même), <b>trust</b> (85), <b>dmz</b> (50), <b>untrust</b> (5). On peut créer des zones (niveau de 1 à 100, unique). Une interface appartient à une seule zone.</li>
<li>Tout trafic entre zones est refusé par défaut. Une <b>politique de sécurité</b> décrit : zones source et destination, adresses, services, utilisateurs, horaire, action (permit ou deny), et éventuellement un profil de sécurité (antivirus, IPS, filtrage d'URL).</li>
<li>Pare-feu <b>à états</b> : le premier paquet est vérifié par la politique et crée une <b>session</b> ; les paquets suivants et les réponses passent par la table de sessions sans relire la politique. <code>display firewall session table</code>.</li>
<li><b>ASPF</b> : inspecte les protocoles à plusieurs canaux (FTP, SIP…) pour ouvrir automatiquement le canal de données négocié (server-map).</li>
<li>Chemin d'un paquet : vérifications de base, recherche de session ; si aucune session : routage, NAT de destination, politique de sécurité, NAT de source, création de session.</li></ul>
<pre>[FW] firewall zone trust
[FW-zone-trust] add interface GigabitEthernet1/0/1
[FW] firewall zone dmz
[FW-zone-dmz] add interface GigabitEthernet1/0/3
[FW] firewall zone untrust
[FW-zone-untrust] add interface GigabitEthernet1/0/2
[FW] security-policy
[FW-policy-security] rule name LAN_INTERNET
[FW-policy-security-rule-LAN_INTERNET] source-zone trust
[FW-policy-security-rule-LAN_INTERNET] destination-zone untrust
[FW-policy-security-rule-LAN_INTERNET] source-address 192.168.1.0 24
[FW-policy-security-rule-LAN_INTERNET] action permit
[FW-policy-security] rule name INTERNET_WEB
[FW-policy-security-rule-INTERNET_WEB] source-zone untrust
[FW-policy-security-rule-INTERNET_WEB] destination-zone dmz
[FW-policy-security-rule-INTERNET_WEB] destination-address 10.1.1.10 32
[FW-policy-security-rule-INTERNET_WEB] service http https
[FW-policy-security-rule-INTERNET_WEB] action permit
[FW] firewall interzone trust untrust
[FW-interzone-trust-untrust] detect ftp            # ASPF pour FTP</pre>
<h3>Pièges</h3><ul><li>Une interface sans zone ne fait passer aucun trafic.</li><li>Pour administrer le pare-feu ou faire un ping vers lui, il faut aussi autoriser le trafic vers la zone <b>local</b> (et le service sur l'interface : <code>service-manage ping permit</code>).</li></ul>`},
{t:"Security", title:"NAT sur pare-feu et server-map", html:`
<ul><li>Sur USG, la NAT se règle dans une <b>politique NAT</b> séparée de la politique de sécurité. La politique de sécurité utilise les adresses <b>d'avant</b> la NAT de source et <b>d'après</b> la NAT de destination.</li>
<li>NAT de source : <code>easy-ip</code> (adresse de l'interface de sortie) ou groupe d'adresses (<code>address-group</code>, avec ou sans ports).</li>
<li><b>NAT Server</b> (NAT de destination) : publie un serveur interne ; elle crée une entrée <b>server-map</b>.</li>
<li>Pensez aux <b>routes trou noir</b> vers les adresses publiques des groupes NAT pour éviter les boucles de routage.</li></ul>
<pre>[FW] nat-policy
[FW-policy-nat] rule name LAN_NAT
[FW-policy-nat-rule-LAN_NAT] source-zone trust
[FW-policy-nat-rule-LAN_NAT] destination-zone untrust
[FW-policy-nat-rule-LAN_NAT] source-address 192.168.1.0 24
[FW-policy-nat-rule-LAN_NAT] action source-nat easy-ip
[FW] nat server WEB protocol tcp global 202.1.1.10 80 inside 10.1.1.10 80
display nat-policy rule all
display firewall server-map</pre>`},
{t:"Security", title:"VPN : IPsec et SSL", html:`
<h3>IPsec</h3><ul>
<li>Protocoles : <b>AH</b> (protocole IP 51 : intégrité et authentification, sans chiffrement, incompatible avec la NAT) et <b>ESP</b> (protocole 50 : chiffrement, intégrité, authentification). Modes : <b>tunnel</b> (nouvel en-tête IP, entre passerelles) et <b>transport</b> (entre hôtes).</li>
<li><b>IKE</b> négocie les clés sur UDP 500 (UDP 4500 avec la traversée de NAT, NAT-T). IKEv1 phase 1 : mode principal (6 messages) ou agressif (3 messages), crée la SA IKE ; phase 2 : mode rapide, crée les SA IPsec. IKEv2 fait plus simple et plus rapide.</li>
<li>Paramètres à faire correspondre des deux côtés : chiffrement (AES), intégrité (SHA-2), groupe Diffie-Hellman, mode d'authentification (clé partagée ou certificats), flux protégés (ACL miroirs), durée de vie.</li></ul>
<pre>[R1] acl 3000
[R1-acl-adv-3000] rule permit ip source 192.168.1.0 0.0.0.255 destination 192.168.2.0 0.0.0.255
[R1] ipsec proposal P1
[R1-ipsec-proposal-P1] esp authentication-algorithm sha2-256
[R1-ipsec-proposal-P1] esp encryption-algorithm aes-256
[R1] ike proposal 10
[R1-ike-proposal-10] encryption-algorithm aes-256
[R1-ike-proposal-10] authentication-algorithm sha2-256
[R1-ike-proposal-10] dh group14
[R1] ike peer R2
[R1-ike-peer-R2] pre-shared-key cipher Huawei@123
[R1-ike-peer-R2] ike-proposal 10
[R1-ike-peer-R2] remote-address 202.2.2.2
[R1] ipsec policy MAP 10 isakmp
[R1-ipsec-policy-isakmp-MAP-10] security acl 3000
[R1-ipsec-policy-isakmp-MAP-10] ike-peer R2
[R1-ipsec-policy-isakmp-MAP-10] proposal P1
[R1] interface GigabitEthernet0/0/1
[R1-GigabitEthernet0/0/1] ipsec policy MAP
display ike sa
display ipsec sa</pre>
<p class="note">La syntaxe exacte varie un peu selon la version VRP (par exemple <code>ike peer R2 v2</code> sur certaines versions) : à l'examen, suivez la documentation fournie.</p>
<ul><li>Le trafic du VPN doit être <b>exclu de la NAT</b> (règle deny dans l'ACL de NAT pour 192.168.1.0 → 192.168.2.0), sinon il est traduit avant d'être chiffré.</li></ul>
<h3>SSL VPN</h3><ul><li>Accès distant par navigateur (HTTPS) : accès web (proxy), accès aux fichiers, transfert de ports, accès réseau (client léger qui donne une adresse virtuelle). Pratique pour les nomades, sans client IPsec.</li></ul>`},
{t:"Security", title:"Haute disponibilité et sécurité des contenus", html:`
<h3>Double pare-feu (HRP)</h3><ul>
<li>Deux pare-feu en <b>hot standby</b> : <b>VGMP</b> décide de l'état (actif ou en attente), <b>HRP</b> synchronise configuration et <b>sessions</b> sur un lien dédié (heartbeat), pour que la bascule ne coupe pas les connexions. Modes : actif/en attente, ou partage de charge.</li>
<li>Les interfaces utilisent souvent VRRP côté réseau, lié à l'état VGMP.</li></ul>
<pre>[FW1] hrp interface GigabitEthernet1/0/6 remote 10.10.10.2
[FW1] hrp enable
[FW1-GigabitEthernet1/0/1] vrrp vrid 1 virtual-ip 192.168.1.254 active
[FW2-GigabitEthernet1/0/1] vrrp vrid 1 virtual-ip 192.168.1.254 standby
display hrp state</pre>
<h3>Sécurité des contenus et menaces</h3><ul>
<li><b>IPS</b> (prévention d'intrusion, par signatures), <b>antivirus</b>, <b>filtrage d'URL</b>, filtrage de fichiers et de contenus, contrôle des applications (identification des applications plutôt que des ports).</li>
<li><b>Défense DDoS</b> : inondations SYN (cookies SYN, limitation), UDP, ICMP ; attaques par réflexion et amplification (DNS, NTP).</li>
<li><b>Authentification des utilisateurs</b> (Portal, RADIUS, AD) pour des politiques par utilisateur ; <b>gestion de la bande passante</b> par application ou par utilisateur.</li>
<li>Sécurité des terminaux et des accès : 802.1X, NAC, et gestion des journaux (SIEM).</li></ul>`},

/* ===================== ADVANCED ROUTING ===================== */
{t:"Advanced Routing", title:"IS-IS", html:`
<ul><li>Protocole à état de liens de l'OSI, qui transporte IP. Il fonctionne directement sur la couche 2 (pas d'en-tête IP), préférence Huawei <b>15</b>.</li>
<li>Niveaux : <b>Level-1</b> (dans une aire), <b>Level-2</b> (entre aires, l'équivalent du backbone), <b>Level-1-2</b> (routeur entre les deux, qui annonce une route par défaut aux L1 grâce au bit ATT). Les frontières d'aires passent <b>sur les liens</b>, pas dans les routeurs.</li>
<li>Adresse <b>NET</b> : aire.identifiant-système.00, par exemple <code>49.0001.0000.0000.0001.00</code> (identifiant système sur 6 octets, NSEL 00).</li>
<li>Sur réseau broadcast, un <b>DIS</b> est élu (priorité 64 par défaut, puis adresse MAC la plus haute) ; l'élection est <b>préemptive</b> et il n'y a pas de DIS de secours. Hello toutes les 10 s (3,3 s pour le DIS).</li>
<li>Métrique par défaut : 10 par interface (style narrow) ; le style wide permet des valeurs plus grandes et les extensions (TE, IPv6).</li></ul>
<pre>[R1] isis 1
[R1-isis-1] is-level level-2
[R1-isis-1] network-entity 49.0001.0000.0000.0001.00
[R1-isis-1] cost-style wide
[R1] interface GigabitEthernet0/0/0
[R1-GigabitEthernet0/0/0] isis enable 1
display isis peer
display isis lsdb
display isis route</pre>`},
{t:"Advanced Routing", title:"BGP approfondi", html:`
<h3>Attributs</h3><table><thead><tr><th>Catégorie</th><th>Attributs</th></tr></thead><tbody>
<tr><td>Reconnus obligatoires</td><td>ORIGIN, AS_PATH, NEXT_HOP</td></tr>
<tr><td>Reconnus facultatifs</td><td>LOCAL_PREF (100 par défaut, dans l'AS), ATOMIC_AGGREGATE</td></tr>
<tr><td>Optionnels transitifs</td><td>COMMUNITY, AGGREGATOR</td></tr>
<tr><td>Optionnels non transitifs</td><td>MED (vers un AS voisin, le plus petit gagne), ORIGINATOR_ID et CLUSTER_LIST (réflexion de routes)</td></tr></tbody></table>
<h3>Ordre de choix d'une route BGP (Huawei, simplifié)</h3><ol>
<li>Valeur préférée (PrefVal, locale à l'équipement) la plus haute</li><li>LOCAL_PREF le plus haut</li><li>Route créée localement</li><li>AS_PATH le plus court</li>
<li>ORIGIN : IGP, puis EGP, puis Incomplete</li><li>MED le plus petit</li><li>EBGP avant IBGP</li><li>Coût IGP vers le NEXT_HOP le plus petit</li><li>Puis CLUSTER_LIST la plus courte, Router ID le plus petit, adresse du voisin la plus petite.</li></ol>
<h3>Passage à l'échelle de l'IBGP</h3><ul>
<li>Règle : une route apprise d'un voisin IBGP n'est pas transmise à un autre voisin IBGP. Solutions : maillage complet, <b>réflecteur de routes</b> (RR, avec ses clients) ou confédérations.</li>
<li>L'IBGP ne change pas le NEXT_HOP appris en EBGP : utilisez <code>peer x next-hop-local</code> sur le routeur de bordure, ou annoncez le lien externe dans l'IGP.</li>
<li>Établissez l'IBGP entre bouclages : <code>peer 2.2.2.2 connect-interface LoopBack0</code>.</li></ul>
<pre>[R1] bgp 100
[R1-bgp] peer 2.2.2.2 as-number 100
[R1-bgp] peer 2.2.2.2 connect-interface LoopBack0
[R1-bgp] peer 2.2.2.2 next-hop-local
[R1-bgp] peer 2.2.2.2 reflect-client          # sur le réflecteur
[R1-bgp] peer 10.1.1.2 as-number 200
[R1-bgp] network 192.168.0.0 16
[R1] route-policy LP permit node 10
[R1-route-policy] apply local-preference 200
[R1-bgp] peer 10.1.1.2 route-policy LP import</pre>`},
{t:"Advanced Routing", title:"MPLS et VPN de niveau 3", html:`
<ul><li><b>MPLS</b> commute sur des <b>labels</b> au lieu de l'adresse IP. En-tête de 4 octets entre la couche 2 et IP : label (20 bits), EXP/TC (3 bits), S (1 bit, bas de pile), TTL (8 bits).</li>
<li>Rôles : <b>LER</b> (routeur d'entrée et de sortie, qui ajoute ou retire le label), <b>LSR</b> (routeur de transit, qui échange le label). Chemin : <b>LSP</b>.</li>
<li><b>LDP</b> distribue les labels : découverte par Hello sur UDP 646, session sur TCP 646. <b>PHP</b> : l'avant-dernier routeur retire le label (label implicit-null, valeur 3) pour alléger le routeur de sortie.</li>
<li><b>BGP/MPLS IP VPN (L3VPN)</b> : chez l'opérateur, les routeurs <b>PE</b> ont une <b>instance VPN</b> (VRF) par client ; les <b>P</b> ne connaissent que les labels ; les <b>CE</b> sont chez le client. <b>RD</b> rend uniques les préfixes des clients (adresses VPNv4) ; <b>RT</b> décide des imports et des exports. MP-BGP échange les routes VPNv4 entre PE. Deux labels : externe (le PE de sortie, par LDP) et interne (la VPN, par MP-BGP).</li></ul>
<pre>[PE1] mpls lsr-id 1.1.1.1
[PE1] mpls
[PE1] mpls ldp
[PE1] interface GigabitEthernet0/0/1
[PE1-GigabitEthernet0/0/1] mpls
[PE1-GigabitEthernet0/0/1] mpls ldp
[PE1] ip vpn-instance CLIENT_A
[PE1-vpn-instance-CLIENT_A] ipv4-family
[PE1-vpn-instance-CLIENT_A-af-ipv4] route-distinguisher 100:1
[PE1-vpn-instance-CLIENT_A-af-ipv4] vpn-target 100:1 both
[PE1] interface GigabitEthernet0/0/2
[PE1-GigabitEthernet0/0/2] ip binding vpn-instance CLIENT_A
[PE1-GigabitEthernet0/0/2] ip address 10.1.1.1 30
display mpls ldp session
display mpls lsp
display ip routing-table vpn-instance CLIENT_A</pre>
<p class="note"><code>ip binding vpn-instance</code> efface l'adresse IP de l'interface : configurez l'adresse après.</p>`},
{t:"Advanced Routing", title:"Multicast", html:`
<ul><li>Un flux envoyé une fois vers un groupe (224.0.0.0/4) et reçu par tous les abonnés. 224.0.0.0/24 : réservé au lien local (protocoles) ; 232.0.0.0/8 : SSM (source spécifique) ; 239.0.0.0/8 : usage privé.</li>
<li>Adresse MAC multicast : 01-00-5E suivi des 23 bits de poids faible de l'adresse IP (32 groupes IP par adresse MAC).</li>
<li><b>IGMP</b> (hôtes ↔ routeur) : v2 (report, leave), v3 (filtrage par source, nécessaire au SSM). Sur les commutateurs, l'<b>IGMP snooping</b> n'envoie le flux qu'aux ports abonnés.</li>
<li><b>PIM</b> (entre routeurs) : <b>PIM-DM</b> (inondation puis élagage, petits réseaux denses), <b>PIM-SM</b> (les abonnés rejoignent un point de rendez-vous <b>RP</b> : arbre partagé RPT, puis bascule vers l'arbre le plus court SPT), <b>PIM-SSM</b> (directement vers la source, sans RP). Contrôle RPF : un paquet multicast n'est accepté que s'il arrive par l'interface qui mène à la source.</li></ul>
<pre>[R1] multicast routing-enable
[R1-GigabitEthernet0/0/1] pim sm
[R1-GigabitEthernet0/0/1] igmp enable
[R1] pim
[R1-pim] static-rp 1.1.1.1
display pim neighbor
display igmp group
display multicast routing-table</pre>`}
);
