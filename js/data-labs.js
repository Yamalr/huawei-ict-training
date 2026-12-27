/* Travaux pratiques corrigés, dans l'esprit de l'épreuve régionale (configuration complète d'un réseau). */
window.LABS = [
{title:"VLAN, routage entre VLAN et DHCP", level:"Niveau 1", goal:"Deux services séparés en VLAN, qui communiquent par un commutateur de niveau 3 et reçoivent leurs adresses par DHCP.",
topo:`<pre>PC1 (VLAN 10) ── GE0/0/1 [SW2 accès] GE0/0/24 ══ trunk ══ GE0/0/24 [SW1 niveau 3]
PC2 (VLAN 20) ── GE0/0/2 [SW2 accès]</pre>
<table><thead><tr><th>Élément</th><th>Valeur</th></tr></thead><tbody>
<tr><td>VLAN 10 « Admin »</td><td>192.168.10.0/24, passerelle 192.168.10.254 (Vlanif10 de SW1)</td></tr>
<tr><td>VLAN 20 « Etudiants »</td><td>192.168.20.0/24, passerelle 192.168.20.254 (Vlanif20 de SW1)</td></tr>
<tr><td>DNS à distribuer</td><td>8.8.8.8</td></tr></tbody></table>`,
tasks:["Nommez les commutateurs SW1 et SW2.","Créez les VLAN 10 et 20 sur les deux commutateurs.","Sur SW2, placez GE0/0/1 dans le VLAN 10 et GE0/0/2 dans le VLAN 20 en mode access, et déclarez-les ports de bordure.","Reliez SW2 et SW1 par un trunk qui n'autorise que les VLAN 10 et 20.","Sur SW1, créez les interfaces Vlanif avec les passerelles.","Sur SW1, distribuez les adresses par DHCP avec un pool par interface, en excluant les adresses .250 à .254.","Vérifiez que PC1 et PC2 obtiennent une adresse et se joignent par ping."],
solution:`<h3>SW2</h3><pre>system-view
sysname SW2
vlan batch 10 20
interface GigabitEthernet0/0/1
 port link-type access
 port default vlan 10
 stp edged-port enable
interface GigabitEthernet0/0/2
 port link-type access
 port default vlan 20
 stp edged-port enable
interface GigabitEthernet0/0/24
 port link-type trunk
 port trunk allow-pass vlan 10 20
 undo port trunk allow-pass vlan 1</pre>
<h3>SW1</h3><pre>system-view
sysname SW1
vlan batch 10 20
dhcp enable
interface GigabitEthernet0/0/24
 port link-type trunk
 port trunk allow-pass vlan 10 20
interface Vlanif10
 ip address 192.168.10.254 24
 dhcp select interface
 dhcp server dns-list 8.8.8.8
 dhcp server excluded-ip-address 192.168.10.250 192.168.10.253
interface Vlanif20
 ip address 192.168.20.254 24
 dhcp select interface
 dhcp server dns-list 8.8.8.8
 dhcp server excluded-ip-address 192.168.20.250 192.168.20.253
return
save</pre>`,
verify:`<pre>display vlan
display port vlan
display ip interface brief
display ip pool interface Vlanif10 used
# Sur PC1 : ipconfig, puis ping 192.168.20.x</pre>`,
traps:`<ul><li>La passerelle .254 est hors de la plage exclue : elle n'est pas distribuée car c'est l'adresse de l'interface elle-même.</li><li>Si le trunk n'autorise pas le VLAN, la Vlanif de SW1 reste « down ».</li></ul>`},

{title:"Redondance de niveau 2 : Eth-Trunk et MSTP", level:"Niveau 2", goal:"Deux commutateurs de cœur reliés par un Eth-Trunk LACP, et une répartition de charge des VLAN par instances MSTP.",
topo:`<pre>        [SW1 cœur] ══ Eth-Trunk 1 (GE0/0/1-2) ══ [SW2 cœur]
             \\ GE0/0/3                     GE0/0/3 /
              \\                                    /
               ──── GE0/0/1 [SW3 accès] GE0/0/2 ───</pre>
<table><thead><tr><th>Exigence</th><th>Valeur</th></tr></thead><tbody>
<tr><td>VLAN</td><td>10, 20, 30, 40</td></tr><tr><td>Région MSTP</td><td>nom RG1, révision 1</td></tr>
<tr><td>Instance 1 (VLAN 10, 20)</td><td>racine principale SW1, secondaire SW2</td></tr>
<tr><td>Instance 2 (VLAN 30, 40)</td><td>racine principale SW2, secondaire SW1</td></tr></tbody></table>`,
tasks:["Créez les VLAN 10 à 40 sur les trois commutateurs.","Entre SW1 et SW2, créez l'Eth-Trunk 1 en mode LACP avec GE0/0/1 et GE0/0/2, en trunk pour tous ces VLAN. SW1 doit être le côté qui décide (priorité système 100).","Mettez en trunk les liens vers SW3 avec les VLAN 10 à 40.","Configurez la même région MSTP sur les trois commutateurs.","Faites de SW1 la racine de l'instance 1 et de SW2 celle de l'instance 2, avec secours croisé.","Vérifiez qu'un port de SW3 est bloqué dans chaque instance, et pas le même."],
solution:`<h3>SW1 (SW2 symétrique, avec les rôles de racine inversés)</h3><pre>system-view
sysname SW1
vlan batch 10 20 30 40
lacp priority 100
interface Eth-Trunk1
 mode lacp
 trunkport GigabitEthernet 0/0/1 to 0/0/2
 port link-type trunk
 port trunk allow-pass vlan 10 20 30 40
interface GigabitEthernet0/0/3
 port link-type trunk
 port trunk allow-pass vlan 10 20 30 40
stp mode mstp
stp region-configuration
 region-name RG1
 revision-level 1
 instance 1 vlan 10 20
 instance 2 vlan 30 40
 active region-configuration
quit
stp instance 1 root primary
stp instance 2 root secondary</pre>
<h3>SW2 (différences)</h3><pre>stp instance 1 root secondary
stp instance 2 root primary
# pas de "lacp priority 100" : SW2 garde 32768</pre>
<h3>SW3</h3><pre>system-view
sysname SW3
vlan batch 10 20 30 40
interface GigabitEthernet0/0/1
 port link-type trunk
 port trunk allow-pass vlan 10 20 30 40
interface GigabitEthernet0/0/2
 port link-type trunk
 port trunk allow-pass vlan 10 20 30 40
stp mode mstp
stp region-configuration
 region-name RG1
 revision-level 1
 instance 1 vlan 10 20
 instance 2 vlan 30 40
 active region-configuration</pre>`,
verify:`<pre>display eth-trunk 1
display stp region-configuration
display stp instance 1 brief
display stp instance 2 brief</pre>
<p>Sur SW3 : dans l'instance 1, le port vers SW1 est racine et celui vers SW2 alternate ; c'est l'inverse dans l'instance 2.</p>`,
traps:`<ul><li>Une région différente sur un seul commutateur (nom, révision ou table) le fait sortir de la région : la répartition ne marche plus.</li><li>Les ports membres d'un Eth-Trunk ne doivent avoir aucune configuration propre avant d'être ajoutés.</li></ul>`},

{title:"OSPF multi-aires avec authentification", level:"Niveau 2", goal:"Trois routeurs, deux aires, une route par défaut annoncée par le routeur de bordure et une authentification MD5.",
topo:`<pre>LAN1 ── R1 ──(aire 1)── R2 (ABR) ──(aire 0)── R3 ── Internet (202.1.1.1)</pre>
<table><thead><tr><th>Lien</th><th>Adresses</th></tr></thead><tbody>
<tr><td>R1 GE0/0/0 – R2 GE0/0/0</td><td>10.1.12.1/24 – 10.1.12.2/24 (aire 1)</td></tr>
<tr><td>R2 GE0/0/1 – R3 GE0/0/1</td><td>10.1.23.2/24 – 10.1.23.3/24 (aire 0)</td></tr>
<tr><td>LAN1 sur R1 GE0/0/1</td><td>192.168.1.254/24</td></tr>
<tr><td>Bouclages</td><td>R1 1.1.1.1/32, R2 2.2.2.2/32, R3 3.3.3.3/32 (Router ID)</td></tr>
<tr><td>R3 GE0/0/2 vers Internet</td><td>202.1.1.2/30, passerelle 202.1.1.1</td></tr></tbody></table>`,
tasks:["Adressez toutes les interfaces et les bouclages.","Activez OSPF 1 avec le bouclage comme Router ID ; annoncez chaque réseau dans la bonne aire.","Empêchez l'envoi de Hello vers LAN1.","Passez les liens entre routeurs en type P2P pour éviter l'élection du DR.","Activez une authentification MD5 (clé 1, mot de passe Huawei@123) sur l'aire 0.","Faites de l'aire 1 une aire totally stub.","Sur R3, ajoutez une route par défaut vers Internet et annoncez-la dans OSPF.","Vérifiez que R1 ne voit que des routes intra-aire et une route par défaut."],
solution:`<h3>R1</h3><pre>sysname R1
interface LoopBack0
 ip address 1.1.1.1 32
interface GigabitEthernet0/0/0
 ip address 10.1.12.1 24
 ospf network-type p2p
interface GigabitEthernet0/0/1
 ip address 192.168.1.254 24
ospf 1 router-id 1.1.1.1
 silent-interface GigabitEthernet0/0/1
 area 1
  network 10.1.12.0 0.0.0.255
  network 192.168.1.0 0.0.0.255
  network 1.1.1.1 0.0.0.0
  stub</pre>
<h3>R2 (ABR)</h3><pre>sysname R2
interface LoopBack0
 ip address 2.2.2.2 32
interface GigabitEthernet0/0/0
 ip address 10.1.12.2 24
 ospf network-type p2p
interface GigabitEthernet0/0/1
 ip address 10.1.23.2 24
 ospf network-type p2p
ospf 1 router-id 2.2.2.2
 area 0
  authentication-mode md5 1 cipher Huawei@123
  network 10.1.23.0 0.0.0.255
  network 2.2.2.2 0.0.0.0
 area 1
  network 10.1.12.0 0.0.0.255
  stub no-summary</pre>
<h3>R3</h3><pre>sysname R3
interface LoopBack0
 ip address 3.3.3.3 32
interface GigabitEthernet0/0/1
 ip address 10.1.23.3 24
 ospf network-type p2p
interface GigabitEthernet0/0/2
 ip address 202.1.1.2 30
ip route-static 0.0.0.0 0 202.1.1.1
ospf 1 router-id 3.3.3.3
 default-route-advertise
 area 0
  authentication-mode md5 1 cipher Huawei@123
  network 10.1.23.0 0.0.0.255
  network 3.3.3.3 0.0.0.0</pre>`,
verify:`<pre>display ospf peer brief            # voisins en Full
display ospf lsdb
display ip routing-table protocol ospf
# Sur R1 : une route 0.0.0.0/0 apprise de R2 (aire totally stub), aucune route de l'aire 0
ping -a 192.168.1.254 3.3.3.3</pre>`,
traps:`<ul><li><code>stub</code> doit être configuré sur <b>tous</b> les routeurs de l'aire 1, sinon les voisins ne montent pas ; <code>no-summary</code> seulement sur l'ABR.</li><li><code>default-route-advertise</code> sans <code>always</code> n'annonce la route que si R3 a lui-même une route par défaut.</li><li>L'authentification doit être identique des deux côtés.</li></ul>`},

{title:"Passerelle redondante : VRRP avec suivi de lien", level:"Niveau 2", goal:"Deux commutateurs de niveau 3 partagent la passerelle du VLAN 10 ; la bascule se fait si le lien montant du Master tombe.",
topo:`<pre>            Internet / cœur
           /                \\
   GE0/0/2 [SW1]══trunk══[SW2] GE0/0/2
           \\                /
            ── [SW3 accès] ── PC (VLAN 10)</pre>
<table><thead><tr><th>Élément</th><th>SW1</th><th>SW2</th></tr></thead><tbody>
<tr><td>Vlanif10</td><td>192.168.10.1/24</td><td>192.168.10.2/24</td></tr>
<tr><td>Adresse virtuelle VRRP 10</td><td colspan="2">192.168.10.254</td></tr>
<tr><td>Priorité</td><td>120 (Master)</td><td>100 (Backup)</td></tr></tbody></table>`,
tasks:["Créez le VLAN 10 et les trunks entre les trois commutateurs.","Configurez les Vlanif10.","Créez le groupe VRRP 10 avec l'adresse virtuelle 192.168.10.254.","Faites de SW1 le Master avec la priorité 120 et un délai de préemption de 20 secondes.","Sur SW1, faites baisser la priorité de 30 si GE0/0/2 tombe.","Testez la bascule en coupant GE0/0/2 de SW1."],
solution:`<h3>SW1</h3><pre>vlan batch 10
interface Vlanif10
 ip address 192.168.10.1 24
 vrrp vrid 10 virtual-ip 192.168.10.254
 vrrp vrid 10 priority 120
 vrrp vrid 10 preempt-mode timer delay 20
 vrrp vrid 10 track interface GigabitEthernet0/0/2 reduced 30</pre>
<h3>SW2</h3><pre>vlan batch 10
interface Vlanif10
 ip address 192.168.10.2 24
 vrrp vrid 10 virtual-ip 192.168.10.254</pre>
<p>Les PC utilisent 192.168.10.254 comme passerelle. Si GE0/0/2 de SW1 tombe, sa priorité passe à 90 : SW2 (100) devient Master. Au retour du lien, SW1 reprend la main après 20 s.</p>`,
verify:`<pre>display vrrp brief
display vrrp interface Vlanif10
interface GigabitEthernet0/0/2
 shutdown          # test, puis undo shutdown</pre>`,
traps:`<ul><li>Il faut que la priorité réduite (120 − 30 = 90) passe <b>sous</b> celle du Backup (100), sinon aucune bascule.</li><li>En combinant avec MSTP, faites coïncider le Master VRRP et la racine de l'instance du même VLAN, pour éviter un trajet inutile.</li></ul>`},

{title:"Accès Internet : Easy IP, NAT Server et ACL", level:"Niveau 2", goal:"Le réseau interne sort sur Internet avec l'adresse publique du routeur ; un serveur web interne est publié ; l'accès SSH au routeur est limité aux administrateurs.",
topo:`<pre>LAN 192.168.1.0/24 ── GE0/0/1 [R1] GE0/0/2 ── FAI 202.1.1.1
   Serveur web 192.168.1.10           202.1.1.2/30</pre>`,
tasks:["Adressez R1 : 192.168.1.254/24 côté LAN, 202.1.1.2/30 côté FAI, route par défaut vers 202.1.1.1.","Autorisez le réseau 192.168.1.0/24 à sortir avec Easy IP.","Publiez le serveur web 192.168.1.10:80 sur le port 80 de l'adresse publique de R1.","Interdisez au réseau interne de joindre le serveur web en Telnet (TCP 23), en laissant le reste.","Autorisez SSH vers R1 seulement depuis 192.168.1.100."],
solution:`<pre>sysname R1
interface GigabitEthernet0/0/1
 ip address 192.168.1.254 24
interface GigabitEthernet0/0/2
 ip address 202.1.1.2 30
ip route-static 0.0.0.0 0 202.1.1.1
acl 2000
 rule 5 permit source 192.168.1.0 0.0.0.255
interface GigabitEthernet0/0/2
 nat outbound 2000
 nat server protocol tcp global current-interface www inside 192.168.1.10 www
acl 3000
 rule 5 deny tcp source 192.168.1.0 0.0.0.255 destination 192.168.1.10 0 destination-port eq telnet
 rule 10 permit ip
# Le filtrage entre hôtes d'un même réseau se fait sur le commutateur ;
# ici on protège le serveur s'il est derrière une autre interface de R1.
acl 2001
 rule 5 permit source 192.168.1.100 0
aaa
 local-user admin password irreversible-cipher Huawei@123
 local-user admin service-type ssh
 local-user admin privilege level 15
stelnet server enable
rsa local-key-pair create
user-interface vty 0 4
 authentication-mode aaa
 protocol inbound ssh
 acl 2001 inbound
ssh user admin authentication-type password
ssh user admin service-type stelnet</pre>`,
verify:`<pre>display nat outbound
display nat server
display nat session all
display acl all</pre>`,
traps:`<ul><li>Un filtre appliqué sur l'interface du routeur ne voit pas le trafic entre deux hôtes du même réseau : il faut placer le serveur dans un autre réseau (DMZ) ou filtrer sur le commutateur.</li><li>Sans <code>rule 10 permit ip</code>, la seule règle deny suffit pourtant : avec traffic-filter, le reste passe par défaut. La règle explicite rend l'intention claire.</li></ul>`},

{title:"Wi-Fi d'entreprise : AC et bornes Fit", level:"Niveau 3", goal:"Un AC gère deux bornes et diffuse un réseau WPA2 dans le VLAN de service 101, en transfert tunnel.",
topo:`<pre>[AC] GE0/0/1 ══ trunk ══ [SW1] ── GE0/0/2 AP1
                               └── GE0/0/3 AP2</pre>
<table><thead><tr><th>Élément</th><th>Valeur</th></tr></thead><tbody>
<tr><td>VLAN de gestion des bornes</td><td>100 : 10.1.100.0/24, AC 10.1.100.1, DHCP sur l'AC</td></tr>
<tr><td>VLAN de service</td><td>101 : 10.1.101.0/24, AC 10.1.101.1, DHCP sur l'AC</td></tr>
<tr><td>SSID / clé</td><td>CAMPUS / Huawei@123, WPA2-PSK AES</td></tr></tbody></table>`,
tasks:["Sur SW1, ports vers les bornes avec le PVID 100 (en trunk, VLAN 100 autorisé) ; trunk vers l'AC avec les VLAN 100 et 101.","Sur l'AC, créez les Vlanif 100 et 101 avec DHCP par interface.","Déclarez l'interface source CAPWAP.","Créez le domaine réglementaire, le groupe de bornes et ajoutez les bornes par leur adresse MAC.","Créez les profils de sécurité, de SSID et de VAP (tunnel, VLAN 101) et appliquez le VAP au groupe.","Vérifiez que les bornes sont en état normal et qu'un téléphone se connecte."],
solution:`<h3>SW1</h3><pre>vlan batch 100 101
interface GigabitEthernet0/0/1
 port link-type trunk
 port trunk allow-pass vlan 100 101
interface GigabitEthernet0/0/2
 port link-type trunk
 port trunk pvid vlan 100
 port trunk allow-pass vlan 100
interface GigabitEthernet0/0/3
 port link-type trunk
 port trunk pvid vlan 100
 port trunk allow-pass vlan 100</pre>
<h3>AC</h3><pre>vlan batch 100 101
dhcp enable
interface GigabitEthernet0/0/1
 port link-type trunk
 port trunk allow-pass vlan 100 101
interface Vlanif100
 ip address 10.1.100.1 24
 dhcp select interface
interface Vlanif101
 ip address 10.1.101.1 24
 dhcp select interface
capwap source interface vlanif 100
wlan
 regulatory-domain-profile name DOM
  country-code SN
 ap-group name G1
  regulatory-domain-profile DOM
 ap auth-mode mac-auth
 ap-id 0 ap-mac 00e0-fc11-1111
  ap-name AP1
  ap-group G1
 ap-id 1 ap-mac 00e0-fc22-2222
  ap-name AP2
  ap-group G1
 security-profile name SEC
  security wpa2 psk pass-phrase Huawei@123 aes
 ssid-profile name SSID
  ssid CAMPUS
 vap-profile name VAP
  forward-mode tunnel
  service-vlan vlan-id 101
  ssid-profile SSID
  security-profile SEC
 ap-group name G1
  vap-profile VAP wlan 1 radio all</pre>`,
verify:`<pre>display ap all
display vap ssid CAMPUS
display station all</pre>`,
traps:`<ul><li>En transfert tunnel, le VLAN 101 n'a pas besoin de passer jusqu'aux bornes ; en transfert direct, si.</li><li>Remplacez les adresses MAC par celles de vos bornes (<code>display ap unauthorized record</code> les montre).</li></ul>`},

{title:"IPv6 : SLAAC et OSPFv3", level:"Niveau 2", goal:"Deux réseaux IPv6 reliés par deux routeurs en OSPFv3 ; les PC s'adressent seuls par SLAAC.",
topo:`<pre>PC1 ── GE0/0/1 [R1] GE0/0/0 ── GE0/0/0 [R2] GE0/0/1 ── PC2</pre>
<table><thead><tr><th>Lien</th><th>Préfixe</th></tr></thead><tbody>
<tr><td>LAN de R1</td><td>2001:DB8:1::/64, R1 = ::1</td></tr><tr><td>R1 – R2</td><td>2001:DB8:12::/64, R1 ::1, R2 ::2</td></tr>
<tr><td>LAN de R2</td><td>2001:DB8:2::/64, R2 = ::1</td></tr></tbody></table>`,
tasks:["Activez IPv6 globalement et sur chaque interface.","Adressez les interfaces.","Autorisez l'envoi des RA sur les interfaces LAN pour le SLAAC.","Activez OSPFv3 1 (Router ID 1.1.1.1 et 2.2.2.2) dans l'aire 0 sur toutes les interfaces.","Vérifiez que PC1 obtient une adresse 2001:DB8:1::/64 et joint PC2."],
solution:`<h3>R1 (R2 symétrique)</h3><pre>ipv6
ospfv3 1
 router-id 1.1.1.1
interface GigabitEthernet0/0/0
 ipv6 enable
 ipv6 address 2001:DB8:12::1 64
 ospfv3 1 area 0
interface GigabitEthernet0/0/1
 ipv6 enable
 ipv6 address 2001:DB8:1::1 64
 undo ipv6 nd ra halt
 ospfv3 1 area 0</pre>`,
verify:`<pre>display ipv6 interface brief
display ospfv3 peer
display ipv6 routing-table
ping ipv6 2001:DB8:2::1</pre>`,
traps:`<ul><li>Sans <code>undo ipv6 nd ra halt</code>, les PC n'obtiennent que leur adresse de lien local.</li><li>Sous VRP, le ping IPv6 s'écrit <code>ping ipv6</code>.</li></ul>`},

{title:"Synthèse : réseau de campus complet", level:"Niveau 3 · épreuve blanche de 4 h", goal:"Un campus avec VLAN, MSTP, VRRP, DHCP relayé, OSPF, NAT et sécurité, comme à l'épreuve régionale.",
topo:`<pre>                         FAI 202.1.1.1
                              │
                        GE0/0/2 [R1 bordure] GE0/0/0 ── serveur DHCP/DNS 10.1.1.10 (sur R1 GE0/0/1)
                              │ 10.1.13.0/24 (OSPF aire 0)
              ┌───────────────┴───────────────┐
         [SW1 cœur L3] ════ Eth-Trunk 1 ════ [SW2 cœur L3]
              └──── [SW3 accès] ── [SW4 accès] ────┘
                 VLAN 10 Admin, 20 Etudiants, 30 Invités</pre>
<table><thead><tr><th>Élément</th><th>Exigence</th></tr></thead><tbody>
<tr><td>VLAN 10 / 20 / 30</td><td>192.168.10.0/24, 192.168.20.0/24, 192.168.30.0/24 ; SW1 .1, SW2 .2, passerelle virtuelle .254</td></tr>
<tr><td>MSTP</td><td>Instance 1 (VLAN 10, 20) racine SW1 ; instance 2 (VLAN 30) racine SW2</td></tr>
<tr><td>VRRP</td><td>Master SW1 pour VLAN 10 et 20, SW2 pour VLAN 30</td></tr>
<tr><td>DHCP</td><td>Serveur 10.1.1.10 ; relais sur les Vlanif des deux cœurs</td></tr>
<tr><td>Routage</td><td>OSPF aire 0 entre R1, SW1 et SW2 ; R1 annonce la route par défaut</td></tr>
<tr><td>Internet</td><td>Easy IP sur R1 pour 192.168.0.0/16</td></tr>
<tr><td>Sécurité</td><td>Les Invités (VLAN 30) ne joignent pas 192.168.10.0/24 ; SSH seulement vers les équipements ; protection BPDU sur les accès</td></tr></tbody></table>`,
tasks:["Dessinez l'adressage complet (liens d'interconnexion en /24 ou /30, bouclages) avant de commencer.","Accès : VLAN, ports access de bordure, protection BPDU, trunks montants.","Cœur : Eth-Trunk LACP, MSTP (région identique partout), racines croisées.","Vlanif et VRRP alignés sur les racines MSTP, avec suivi du lien vers R1.","Relais DHCP sur les Vlanif vers 10.1.1.10 ; vérifiez que le serveur a une route de retour.","OSPF : liens d'interconnexion et réseaux des VLAN (interfaces Vlanif silencieuses), route par défaut annoncée par R1.","NAT Easy IP sur R1 avec une ACL couvrant 192.168.0.0/16.","ACL avancée sur les cœurs : le VLAN 30 ne joint pas le VLAN 10, appliquée en entrée sur Vlanif30.","SSH sur tous les équipements ; enregistrez partout."],
solution:`<h3>Extrait SW1 (cœur)</h3><pre>vlan batch 10 20 30
stp mode mstp
stp region-configuration
 region-name CAMPUS
 revision-level 1
 instance 1 vlan 10 20
 instance 2 vlan 30
 active region-configuration
stp instance 1 root primary
stp instance 2 root secondary
interface Eth-Trunk1
 mode lacp
 trunkport GigabitEthernet 0/0/1 to 0/0/2
 port link-type trunk
 port trunk allow-pass vlan 10 20 30
dhcp enable
interface Vlanif10
 ip address 192.168.10.1 24
 vrrp vrid 10 virtual-ip 192.168.10.254
 vrrp vrid 10 priority 120
 vrrp vrid 10 track interface Vlanif100 reduced 30
 dhcp select relay
 dhcp relay server-ip 10.1.1.10
interface Vlanif30
 ip address 192.168.30.1 24
 vrrp vrid 30 virtual-ip 192.168.30.254
 dhcp select relay
 dhcp relay server-ip 10.1.1.10
 traffic-filter inbound acl 3030
acl 3030
 rule 5 deny ip source 192.168.30.0 0.0.0.255 destination 192.168.10.0 0.0.0.255
 rule 10 permit ip
ospf 1 router-id 11.11.11.11
 silent-interface Vlanif10
 silent-interface Vlanif20
 silent-interface Vlanif30
 area 0
  network 192.168.0.0 0.0.255.255
  network 10.1.13.0 0.0.0.255</pre>
<p class="note">Vlanif100 désigne ici l'interface d'interconnexion vers R1 (VLAN 100, 10.1.13.0/24). Adaptez les noms d'interfaces à votre topologie. SW2 est symétrique, avec les priorités VRRP et les racines MSTP inversées pour le VLAN 30.</p>
<h3>Extrait R1 (bordure)</h3><pre>ip route-static 0.0.0.0 0 202.1.1.1
ospf 1 router-id 1.1.1.1
 default-route-advertise
 area 0
  network 10.1.13.0 0.0.0.255
  network 10.1.1.0 0.0.0.255
acl 2000
 rule 5 permit source 192.168.0.0 0.0.255.255
interface GigabitEthernet0/0/2
 ip address 202.1.1.2 30
 nat outbound 2000</pre>
<h3>Extrait SW3 (accès)</h3><pre>vlan batch 10 20 30
stp mode mstp
stp region-configuration
 region-name CAMPUS
 revision-level 1
 instance 1 vlan 10 20
 instance 2 vlan 30
 active region-configuration
stp bpdu-protection
port-group group-member GigabitEthernet0/0/3 to GigabitEthernet0/0/10
 port link-type access
 port default vlan 20
 stp edged-port enable</pre>`,
verify:`<pre>display stp instance 1 brief ; display stp instance 2 brief
display vrrp brief
display ospf peer brief ; display ip routing-table
display ip pool                        # sur le serveur DHCP
display nat session all                # sur R1
# Tests : un PC Invité ne joint pas 192.168.10.x mais joint Internet</pre>`,
traps:`<ul><li>Le serveur DHCP doit connaître la route vers 192.168.0.0/16 (apprise par OSPF) pour répondre aux relais.</li><li>Masters VRRP et racines MSTP doivent coïncider par VLAN.</li><li>Gardez du temps pour la vérification finale et l'enregistrement : un équipement non enregistré perd tout au redémarrage.</li></ul>`}
];
