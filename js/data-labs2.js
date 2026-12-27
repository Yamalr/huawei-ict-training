/* TP avancés (niveau HCIP / HCIE) : centres de données, sécurité, routage d'opérateur. */
window.LABS.push(
{title:"Fabrique VXLAN avec BGP EVPN et passerelle distribuée", level:"Niveau 4 (DCN)", goal:"Deux leafs CloudEngine et un spine : les serveurs du VLAN 10 et du VLAN 20 sont dans des segments VXLAN, routés par une passerelle anycast sur chaque leaf.",
topo:`<pre>            [Spine 3.3.3.3, réflecteur BGP EVPN]
             /                          \\
   [Leaf1 1.1.1.1]                  [Leaf2 2.2.2.2]
   GE1/0/3 : Serveur A (VLAN 10)     GE1/0/3 : Serveur B (VLAN 10)
   GE1/0/4 : Serveur C (VLAN 20)</pre>
<table><thead><tr><th>Élément</th><th>Valeur</th></tr></thead><tbody>
<tr><td>Underlay</td><td>OSPF aire 0, liens 10.0.13.0/30 et 10.0.23.0/30, bouclages /32 annoncés</td></tr>
<tr><td>BD 10 / VNI 10010</td><td>192.168.10.0/24, passerelle 192.168.10.1, MAC 0000-5e00-0110</td></tr>
<tr><td>BD 20 / VNI 10020</td><td>192.168.20.0/24, passerelle 192.168.20.1, MAC 0000-5e00-0120</td></tr>
<tr><td>Locataire</td><td>VRF T1, VNI de niveau 3 5000</td></tr></tbody></table>`,
tasks:["Montez l'underlay OSPF et vérifiez que chaque bouclage joint les autres.","Montez l'IBGP EVPN AS 100 entre chaque leaf et le spine, qui sert de réflecteur.","Créez la VRF T1 avec son VNI 5000 sur les deux leafs.","Créez les BD 10 et 20 avec leurs VNI, leurs RD et leurs RT EVPN.","Raccordez les serveurs par des sous-interfaces de service (mode l2, VLAN 10 ou 20).","Configurez l'interface NVE avec la liste de pairs apprise par BGP.","Créez les interfaces Vbdif en passerelle anycast, et annoncez les routes IRB et de type 5.","Vérifiez : pairs EVPN, tunnels VXLAN, ping de A vers B (même segment) et de B vers C (routé)."],
solution:`<h3>Leaf1 (Leaf2 identique avec 2.2.2.2 et ses propres RD)</h3><pre>system-view
sysname Leaf1
evpn-overlay enable
interface LoopBack0
 ip address 1.1.1.1 32
ospf 1 router-id 1.1.1.1
 area 0
  network 1.1.1.1 0.0.0.0
  network 10.0.13.0 0.0.0.3
ip vpn-instance T1
 ipv4-family
  route-distinguisher 1.1.1.1:5000
  vpn-target 5000:1 export-extcommunity evpn
  vpn-target 5000:1 import-extcommunity evpn
 vxlan vni 5000
bridge-domain 10
 vxlan vni 10010
 evpn
  route-distinguisher 1.1.1.1:10
  vpn-target 10:1 export-extcommunity
  vpn-target 5000:1 export-extcommunity
  vpn-target 10:1 import-extcommunity
bridge-domain 20
 vxlan vni 10020
 evpn
  route-distinguisher 1.1.1.1:20
  vpn-target 20:1 export-extcommunity
  vpn-target 5000:1 export-extcommunity
  vpn-target 20:1 import-extcommunity
interface GE1/0/3.10 mode l2
 encapsulation dot1q vid 10
 bridge-domain 10
interface GE1/0/4.20 mode l2
 encapsulation dot1q vid 20
 bridge-domain 20
interface Nve1
 source 1.1.1.1
 vni 10010 head-end peer-list protocol bgp
 vni 10020 head-end peer-list protocol bgp
interface Vbdif10
 ip binding vpn-instance T1
 ip address 192.168.10.1 255.255.255.0
 mac-address 0000-5e00-0110
 vxlan anycast-gateway enable
 arp collect host enable
interface Vbdif20
 ip binding vpn-instance T1
 ip address 192.168.20.1 255.255.255.0
 mac-address 0000-5e00-0120
 vxlan anycast-gateway enable
 arp collect host enable
bgp 100
 peer 3.3.3.3 as-number 100
 peer 3.3.3.3 connect-interface LoopBack0
 ipv4-family vpn-instance T1
  import-route direct
  advertise l2vpn evpn
 l2vpn-family evpn
  peer 3.3.3.3 enable
  peer 3.3.3.3 advertise irb
commit</pre>
<h3>Spine (réflecteur)</h3><pre>system-view
sysname Spine
evpn-overlay enable
interface LoopBack0
 ip address 3.3.3.3 32
ospf 1 router-id 3.3.3.3
 area 0
  network 3.3.3.3 0.0.0.0
  network 10.0.13.0 0.0.0.3
  network 10.0.23.0 0.0.0.3
bgp 100
 peer 1.1.1.1 as-number 100
 peer 1.1.1.1 connect-interface LoopBack0
 peer 2.2.2.2 as-number 100
 peer 2.2.2.2 connect-interface LoopBack0
 l2vpn-family evpn
  undo policy vpn-target
  peer 1.1.1.1 enable
  peer 1.1.1.1 reflect-client
  peer 2.2.2.2 enable
  peer 2.2.2.2 reflect-client
commit</pre>
<p class="note">La syntaxe varie selon la version des CloudEngine : suivez la documentation fournie le jour de l'épreuve. Les principes (BD, VNI, NVE, RD/RT, Vbdif anycast, commit) restent les mêmes.</p>`,
verify:`<pre>display bgp evpn peer                  # état Established
display bgp evpn all routing-table     # routes de type 2, 3 et 5
display vxlan tunnel                   # un tunnel vers chaque leaf distant
display vxlan vni                      # VNI à l'état Up
display ip routing-table vpn-instance T1</pre>`,
traps:`<ul><li>Oublier <code>commit</code> : rien n'est appliqué.</li><li>Sur le spine, sans <code>undo policy vpn-target</code>, le réflecteur rejette les routes EVPN dont il n'importe aucun RT.</li><li>MTU de l'underlay trop petite : le ping simple passe, les gros paquets échouent.</li><li>Même adresse MAC de passerelle sur tous les leafs, sinon les machines qui migrent gardent une entrée ARP fausse.</li></ul>`},

{title:"Serveur raccordé en M-LAG", level:"Niveau 3 (DCN)", goal:"Un serveur relié à deux leafs par une agrégation LACP qui survit à la panne d'un leaf.",
topo:`<pre>[LeafA] 10GE1/0/1-2 ═══ peer-link (Eth-Trunk0) ═══ 10GE1/0/1-2 [LeafB]
[LeafA] MEth0/0/0 10.1.1.1/24 ── keepalive ── 10.1.1.2/24 MEth0/0/0 [LeafB]
[LeafA] 10GE1/0/3 ──┐                       ┌── 10GE1/0/3 [LeafB]
                    └── Serveur (bond LACP) ┘   VLAN 100</pre>`,
tasks:["Configurez le lien de keepalive entre les deux leafs.","Créez le groupe DFS 1 ; LeafA doit être prioritaire.","Créez le peer-link Eth-Trunk0.","Créez l'Eth-Trunk10 vers le serveur, lié au DFS en m-lag 1, et autorisez le VLAN 100.","Vérifiez l'état M-LAG, puis coupez LeafA et vérifiez que le serveur reste joignable."],
solution:`<h3>LeafA (LeafB identique avec les adresses inversées et une priorité plus faible)</h3><pre>system-view
sysname LeafA
vlan batch 100
interface MEth0/0/0
 ip address 10.1.1.1 24
dfs-group 1
 dual-active detection source ip 10.1.1.1 peer 10.1.1.2
 priority 150
interface Eth-Trunk0
 trunkport 10GE1/0/1 to 1/0/2
 mode lacp-static
 peer-link 1
interface Eth-Trunk10
 port link-type trunk
 port trunk allow-pass vlan 100
 mode lacp-static
 trunkport 10GE1/0/3
 dfs-group 1 m-lag 1
commit</pre>
<p class="note">Sur certaines versions, la commande du keepalive s'écrit <code>source ip 10.1.1.1 peer 10.1.1.2</code> dans la vue dfs-group.</p>`,
verify:`<pre>display dfs-group 1 m-lag      # rôle (master / backup) et état du peer-link
display eth-trunk 10           # membres actifs
display dfs-group 1 node 1 m-lag brief</pre>`,
traps:`<ul><li>Le serveur doit être configuré en LACP (bond mode 4) : en mode statique il ne détecte pas la panne d'un côté.</li><li>Le keepalive ne doit pas passer par le peer-link, sinon une panne du peer-link crée un double actif.</li><li>Même numéro <code>m-lag</code> des deux côtés pour la même agrégation.</li></ul>`},

{title:"Pare-feu USG : zones, politiques, NAT et serveur publié", level:"Niveau 3 (Security)", goal:"Le réseau interne sort sur Internet en Easy IP, le serveur web de la DMZ est publié, et l'administration n'est permise que depuis le réseau interne.",
topo:`<pre>LAN 192.168.1.0/24 ── GE1/0/1 [FW] GE1/0/2 ── 202.1.1.1/24 ── Internet (passerelle 202.1.1.254)
                               GE1/0/3
                                 │ DMZ 10.1.1.0/24
                           Serveur web 10.1.1.10 (publié en 202.1.1.10)</pre>`,
tasks:["Adressez les interfaces : 192.168.1.1/24, 202.1.1.1/24, 10.1.1.1/24, et ajoutez la route par défaut.","Placez les interfaces dans les zones trust, untrust et dmz.","Autorisez le LAN vers Internet.","Autorisez Internet vers le serveur web en HTTP et HTTPS seulement.","Traduisez le LAN en Easy IP vers Internet.","Publiez le serveur en 202.1.1.10 et ajoutez la route trou noir correspondante.","Autorisez le ping de GE1/0/1 depuis le LAN, et refusez-le depuis Internet.","Vérifiez les sessions et la server-map."],
solution:`<pre>system-view
sysname FW
interface GigabitEthernet1/0/1
 ip address 192.168.1.1 24
 service-manage ping permit
interface GigabitEthernet1/0/2
 ip address 202.1.1.1 24
interface GigabitEthernet1/0/3
 ip address 10.1.1.1 24
firewall zone trust
 add interface GigabitEthernet1/0/1
firewall zone untrust
 add interface GigabitEthernet1/0/2
firewall zone dmz
 add interface GigabitEthernet1/0/3
ip route-static 0.0.0.0 0 202.1.1.254
ip route-static 202.1.1.10 32 NULL0
security-policy
 rule name LAN_INTERNET
  source-zone trust
  destination-zone untrust
  source-address 192.168.1.0 24
  action permit
 rule name INTERNET_WEB
  source-zone untrust
  destination-zone dmz
  destination-address 10.1.1.10 32
  service http
  service https
  action permit
 rule name LAN_FW
  source-zone trust
  destination-zone local
  action permit
nat-policy
 rule name LAN_NAT
  source-zone trust
  destination-zone untrust
  source-address 192.168.1.0 24
  action source-nat easy-ip
nat server WEB protocol tcp global 202.1.1.10 www inside 10.1.1.10 www
nat server WEBS protocol tcp global 202.1.1.10 443 inside 10.1.1.10 443</pre>`,
verify:`<pre>display firewall session table        # sessions du LAN traduites vers 202.1.1.1
display firewall server-map           # entrées NAT Server
display security-policy rule all      # compteurs de correspondance
display nat-policy rule all</pre>`,
traps:`<ul><li>La politique INTERNET_WEB vise l'adresse <b>privée</b> 10.1.1.10 : la NAT de destination est faite avant la politique.</li><li>Sans <code>service-manage ping permit</code> sur l'interface, le ping vers le pare-feu échoue même si la politique vers local l'autorise.</li><li>Une interface sans zone ne transmet rien.</li></ul>`},

{title:"VPN IPsec entre deux sites, avec accès Internet", level:"Niveau 3 (Security)", goal:"Le trafic entre 192.168.1.0/24 et 192.168.2.0/24 passe chiffré entre R1 et R2, tandis que le reste sort sur Internet en NAT.",
topo:`<pre>192.168.1.0/24 ── [R1] GE0/0/1 202.1.1.1/30 ── [ISP] ── 202.2.2.1/30 GE0/0/1 [R2] ── 192.168.2.0/24</pre>`,
tasks:["Ajoutez une route par défaut sur chaque routeur vers le fournisseur.","Définissez les flux protégés (ACL miroirs).","Créez la proposition IPsec (ESP, AES-256, SHA2-256) et la proposition IKE (AES-256, SHA2-256, DH 14).","Créez le pair IKE avec clé partagée et adresse distante.","Créez la politique IPsec et appliquez-la sur l'interface de sortie.","Configurez la NAT Easy IP en excluant le trafic du VPN.","Vérifiez les SA IKE et IPsec après un ping entre les deux LAN."],
solution:`<h3>R1 (R2 en miroir)</h3><pre>system-view
sysname R1
ip route-static 0.0.0.0 0 202.1.1.2
acl number 3000
 rule 5 permit ip source 192.168.1.0 0.0.0.255 destination 192.168.2.0 0.0.0.255
acl number 3001
 rule 5 deny ip source 192.168.1.0 0.0.0.255 destination 192.168.2.0 0.0.0.255
 rule 10 permit ip source 192.168.1.0 0.0.0.255
ipsec proposal P1
 esp authentication-algorithm sha2-256
 esp encryption-algorithm aes-256
ike proposal 10
 encryption-algorithm aes-256
 authentication-algorithm sha2-256
 dh group14
ike peer R2
 pre-shared-key cipher Lab@VPN2027
 ike-proposal 10
 remote-address 202.2.2.1
ipsec policy MAP 10 isakmp
 security acl 3000
 ike-peer R2
 proposal P1
interface GigabitEthernet0/0/1
 ip address 202.1.1.1 30
 nat outbound 3001
 ipsec policy MAP</pre>`,
verify:`<pre>ping -a 192.168.1.1 192.168.2.1     # le premier ping déclenche la négociation
display ike sa
display ipsec sa
display ipsec statistics esp</pre>`,
traps:`<ul><li>Sans la règle deny dans l'ACL 3001, le trafic est traduit avant d'être comparé à l'ACL 3000 et ne passe pas dans le tunnel.</li><li>Les ACL des deux côtés doivent être exactement en miroir.</li><li>Un ping sans <code>-a</code> part de l'adresse publique et ne correspond pas aux flux protégés.</li></ul>`},

{title:"IS-IS et BGP avec réflecteur de routes", level:"Niveau 3 (routage avancé)", goal:"Trois routeurs de l'AS 100 en IS-IS, un IBGP par réflecteur, une sortie EBGP vers l'AS 200, et une préférence de sortie réglée par LOCAL_PREF.",
topo:`<pre>[R1 1.1.1.1] ── [R2 2.2.2.2, RR] ── [R3 3.3.3.3] ── EBGP ── [R4 AS 200, 4.4.4.4]
  AS 100, IS-IS niveau 2, aire 49.0001        10.0.34.0/30
  R4 annonce 172.16.0.0/16</pre>`,
tasks:["Configurez IS-IS niveau 2 sur R1, R2, R3 (NET 49.0001.0000.0000.000X.00, style wide) et annoncez les bouclages.","Montez l'IBGP depuis les bouclages : R1 et R3 clients du réflecteur R2.","Montez l'EBGP R3 – R4 sur les adresses directes.","Faites en sorte que R1 puisse utiliser la route 172.16.0.0/16 (saut suivant joignable).","Sur R3, donnez une LOCAL_PREF de 200 aux routes reçues de R4.","Vérifiez la table BGP de R1 et le ping de R1 vers 172.16.0.1."],
solution:`<h3>R2 (réflecteur)</h3><pre>system-view
sysname R2
isis 1
 is-level level-2
 cost-style wide
 network-entity 49.0001.0000.0000.0002.00
interface LoopBack0
 ip address 2.2.2.2 32
 isis enable 1
interface GigabitEthernet0/0/0
 isis enable 1
interface GigabitEthernet0/0/1
 isis enable 1
bgp 100
 router-id 2.2.2.2
 peer 1.1.1.1 as-number 100
 peer 1.1.1.1 connect-interface LoopBack0
 peer 3.3.3.3 as-number 100
 peer 3.3.3.3 connect-interface LoopBack0
 ipv4-family unicast
  peer 1.1.1.1 reflect-client
  peer 3.3.3.3 reflect-client</pre>
<h3>R3 (bordure)</h3><pre>route-policy LP200 permit node 10
 apply local-preference 200
bgp 100
 router-id 3.3.3.3
 peer 2.2.2.2 as-number 100
 peer 2.2.2.2 connect-interface LoopBack0
 peer 10.0.34.2 as-number 200
 ipv4-family unicast
  peer 2.2.2.2 next-hop-local
  peer 10.0.34.2 route-policy LP200 import</pre>
<h3>R4</h3><pre>ip route-static 172.16.0.0 16 NULL0
bgp 200
 peer 10.0.34.1 as-number 100
 network 172.16.0.0 16</pre>`,
verify:`<pre>display isis peer
display isis route
display bgp peer                         # Established
display bgp routing-table 172.16.0.0     # sur R1 : NextHop 3.3.3.3, LocPrf 200
ping -a 1.1.1.1 172.16.0.1</pre>`,
traps:`<ul><li>Sans <code>next-hop-local</code>, R1 voit le saut suivant 10.0.34.2, inconnu de son IGP : la route n'est pas valide.</li><li>R4 doit savoir revenir vers 1.1.1.1 : annoncez les bouclages de l'AS 100 dans BGP, ou faites le ping depuis une adresse connue de R4.</li><li><code>network</code> en BGP n'annonce qu'un préfixe présent dans la table de routage (d'où la route vers NULL0).</li></ul>`},

{title:"VPN MPLS de niveau 3 pour deux sites d'un client", level:"Niveau 4 (routage d'opérateur)", goal:"Un opérateur relie deux sites du client A par un VPN MPLS : PE1 – P – PE2, LDP dans le cœur, MP-BGP entre les PE, EBGP avec les CE.",
topo:`<pre>CE1 (AS 65001) ── [PE1 1.1.1.1] ── [P 2.2.2.2] ── [PE2 3.3.3.3] ── CE2 (AS 65002)
192.168.1.0/24    10.1.1.0/30      OSPF + LDP, AS 100    10.2.2.0/30    192.168.2.0/24</pre>`,
tasks:["Montez OSPF dans le cœur (PE1, P, PE2) avec les bouclages.","Activez MPLS et LDP sur le cœur ; vérifiez les sessions LDP.","Créez l'instance VPN A sur chaque PE (RD 100:1 et 100:2, RT 100:1) et liez l'interface vers le CE.","Montez l'IBGP VPNv4 entre PE1 et PE2.","Montez l'EBGP PE–CE dans l'instance VPN et annoncez les LAN des CE.","Vérifiez la table de l'instance VPN et le ping entre les LAN."],
solution:`<h3>PE1</h3><pre>system-view
sysname PE1
interface LoopBack0
 ip address 1.1.1.1 32
mpls lsr-id 1.1.1.1
mpls
mpls ldp
interface GigabitEthernet0/0/1
 ip address 10.0.12.1 30
 mpls
 mpls ldp
ospf 1 router-id 1.1.1.1
 area 0
  network 1.1.1.1 0.0.0.0
  network 10.0.12.0 0.0.0.3
ip vpn-instance A
 ipv4-family
  route-distinguisher 100:1
  vpn-target 100:1 export-extcommunity
  vpn-target 100:1 import-extcommunity
interface GigabitEthernet0/0/2
 ip binding vpn-instance A
 ip address 10.1.1.1 30
bgp 100
 peer 3.3.3.3 as-number 100
 peer 3.3.3.3 connect-interface LoopBack0
 ipv4-family vpnv4
  peer 3.3.3.3 enable
 ipv4-family vpn-instance A
  peer 10.1.1.2 as-number 65001</pre>
<h3>P</h3><pre>mpls lsr-id 2.2.2.2
mpls
mpls ldp
interface GigabitEthernet0/0/1
 mpls
 mpls ldp
interface GigabitEthernet0/0/2
 mpls
 mpls ldp
# + OSPF sur les liens et le bouclage ; pas de BGP sur le P</pre>
<h3>CE1</h3><pre>bgp 65001
 peer 10.1.1.1 as-number 100
 network 192.168.1.0 24</pre>`,
verify:`<pre>display mpls ldp session                     # Operational
display mpls lsp                             # LSP vers 3.3.3.3/32
display bgp vpnv4 all peer
display bgp vpnv4 all routing-table
display ip routing-table vpn-instance A      # 192.168.2.0/24 appris de 3.3.3.3
ping -vpn-instance A -a 10.1.1.1 192.168.2.1</pre>`,
traps:`<ul><li><code>ip binding vpn-instance</code> efface l'adresse de l'interface : remettez-la après.</li><li>Les bouclages doivent être en /32, sinon le LSP vers le PE ne s'établit pas correctement.</li><li>Si les deux CE avaient le même numéro d'AS, BGP rejetterait les routes (boucle d'AS) : il faudrait <code>peer x substitute-as</code> sur les PE.</li><li>Le P n'a aucune route des clients : c'est normal.</li></ul>`}
);
