/* Banque de questions rédigées (anglais) avec explications (français). */
window.QUESTIONS = [
{
"t": "Fundamentals",
"q": "At which OSI layer does a router make forwarding decisions based on IP addresses?",
"o": [
"Data link layer",
"Network layer",
"Transport layer",
"Session layer"
],
"a": [
1
],
"e": "Le routage se fait à la couche 3 (réseau), à partir de l'adresse IP de destination."
},
{
"t": "Fundamentals",
"q": "What is the PDU called at the transport layer when TCP is used?",
"o": [
"Frame",
"Packet",
"Segment",
"Bit"
],
"a": [
2
],
"e": "Couche 4 : segment (TCP) ; couche 3 : paquet ; couche 2 : trame ; couche 1 : bits."
},
{
"t": "Fundamentals",
"q": "Which application protocols use TCP? (Choose all that apply)",
"o": [
"HTTP",
"SSH",
"Telnet",
"TFTP"
],
"a": [
0,
1,
2
],
"e": "HTTP (80), SSH (22) et Telnet (23) utilisent TCP. TFTP utilise UDP 69."
},
{
"t": "Fundamentals",
"q": "What is the correct order of the TCP three-way handshake?",
"o": [
"SYN, ACK, SYN+ACK",
"SYN, SYN+ACK, ACK",
"ACK, SYN, SYN+ACK",
"SYN+ACK, SYN, ACK"
],
"a": [
1
],
"e": "Le client envoie SYN, le serveur répond SYN+ACK, le client confirme par ACK."
},
{
"t": "Fundamentals",
"q": "Which port does SSH use by default?",
"o": [
"TCP 21",
"TCP 22",
"TCP 23",
"UDP 22"
],
"a": [
1
],
"e": "SSH = TCP 22. FTP = 20/21, Telnet = 23."
},
{
"t": "Fundamentals",
"q": "What value in the Protocol field of an IPv4 header identifies OSPF?",
"o": [
"6",
"17",
"89",
"112"
],
"a": [
2
],
"e": "OSPF = 89. TCP = 6, UDP = 17, VRRP = 112, ICMP = 1."
},
{
"t": "Fundamentals",
"q": "True or false: UDP guarantees delivery through acknowledgements and retransmission.",
"o": [
"True",
"False"
],
"a": [
1
],
"e": "Faux : UDP est sans connexion et sans accusé de réception. La fiabilité est le rôle de TCP."
},
{
"t": "Fundamentals",
"q": "Which Type value in an Ethernet II frame indicates an ARP packet?",
"o": [
"0x0800",
"0x0806",
"0x86DD",
"0x8100"
],
"a": [
1
],
"e": "0x0806 = ARP, 0x0800 = IPv4, 0x86DD = IPv6, 0x8100 = étiquette 802.1Q."
},
{
"t": "Fundamentals",
"q": "How long is a MAC address?",
"o": [
"32 bits",
"48 bits",
"64 bits",
"128 bits"
],
"a": [
1
],
"e": "48 bits, soit 6 octets ; les 24 premiers bits forment l'OUI du constructeur."
},
{
"t": "Fundamentals",
"q": "Which destination MAC address is used for an Ethernet broadcast?",
"o": [
"00-00-00-00-00-00",
"01-00-5E-00-00-01",
"FF-FF-FF-FF-FF-FF",
"FF-FF-FF-00-00-00"
],
"a": [
2
],
"e": "Diffusion Ethernet : tous les bits à 1, FF-FF-FF-FF-FF-FF."
},
{
"t": "Fundamentals",
"q": "How is an ARP Request sent on the local network?",
"o": [
"Unicast",
"Broadcast",
"Multicast",
"Anycast"
],
"a": [
1
],
"e": "La requête ARP est diffusée à tous ; la réponse ARP est envoyée en unicast."
},
{
"t": "Fundamentals",
"q": "What are the uses of gratuitous ARP? (Choose all that apply)",
"o": [
"Detecting IP address conflicts",
"Updating other devices' ARP tables after a MAC change",
"Obtaining an IP address from a DHCP server",
"Resolving domain names"
],
"a": [
0,
1
],
"e": "L'ARP gratuit annonce sa propre IP : il révèle les conflits d'adresse et met à jour les tables ARP voisines."
},
{
"t": "Fundamentals",
"q": "What does a switch do with a unicast frame whose destination MAC is not in its MAC table?",
"o": [
"Drops it",
"Floods it out of all ports in the same VLAN except the receiving port",
"Sends it back to the source",
"Sends it only to the default gateway"
],
"a": [
1
],
"e": "Destination inconnue : inondation dans le VLAN, sauf sur le port d'arrivée."
},
{
"t": "Fundamentals",
"q": "What is the default aging time of dynamic MAC address entries on Huawei switches?",
"o": [
"60 s",
"180 s",
"300 s",
"3600 s"
],
"a": [
2
],
"e": "300 secondes par défaut."
},
{
"t": "Fundamentals",
"q": "Which protocol does the ping command use?",
"o": [
"ARP",
"ICMP",
"UDP",
"IGMP"
],
"a": [
1
],
"e": "ping envoie des ICMP Echo Request (type 8) et attend des Echo Reply (type 0)."
},
{
"t": "Fundamentals",
"q": "Which IPv4 header field does tracert rely on to discover each hop?",
"o": [
"Flags",
"TTL",
"Identification",
"ToS"
],
"a": [
1
],
"e": "tracert envoie des paquets avec un TTL croissant : chaque routeur qui met le TTL à 0 répond en ICMP."
},
{
"t": "Fundamentals",
"q": "What is the minimum size of an Ethernet frame?",
"o": [
"46 bytes",
"64 bytes",
"128 bytes",
"1500 bytes"
],
"a": [
1
],
"e": "64 octets au minimum (46 octets de données au minimum) ; 1518 octets au maximum sans étiquette."
},
{
"t": "Fundamentals",
"q": "At which layer does a hub operate?",
"o": [
"Physical layer",
"Data link layer",
"Network layer",
"Transport layer"
],
"a": [
0
],
"e": "Le concentrateur répète les signaux : couche 1, un seul domaine de collision."
},
{
"t": "Fundamentals",
"q": "True or false: the application layer of the TCP/IP model covers OSI layers 5, 6 and 7.",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai : session, présentation et application sont regroupées."
},
{
"t": "Fundamentals",
"q": "Which device separates broadcast domains?",
"o": [
"Hub",
"Layer 2 switch without VLANs",
"Router",
"Repeater"
],
"a": [
2
],
"e": "Chaque interface de routeur est un domaine de diffusion distinct. Les VLAN le font aussi sur un commutateur."
},
{
"t": "IPv4",
"q": "How many usable host addresses are there in a /26 subnet?",
"o": [
"30",
"62",
"64",
"126"
],
"a": [
1
],
"e": "2^6 = 64 adresses, moins le réseau et la diffusion : 62."
},
{
"t": "IPv4",
"q": "What is the network address of host 192.168.10.77/27?",
"o": [
"192.168.10.0",
"192.168.10.64",
"192.168.10.72",
"192.168.10.96"
],
"a": [
1
],
"e": "Pas de 32 : 64 à 95. Réseau 192.168.10.64."
},
{
"t": "IPv4",
"q": "What is the broadcast address of 10.1.1.130/25?",
"o": [
"10.1.1.127",
"10.1.1.128",
"10.1.1.255",
"10.1.255.255"
],
"a": [
2
],
"e": "/25 : 128 à 255. Diffusion 10.1.1.255."
},
{
"t": "IPv4",
"q": "Which addresses are private (RFC 1918)? (Choose all that apply)",
"o": [
"10.5.5.5",
"172.20.1.1",
"192.168.0.1",
"172.32.0.1"
],
"a": [
0,
1,
2
],
"e": "10.0.0.0/8, 172.16.0.0/12 (172.16 à 172.31) et 192.168.0.0/16. 172.32 est public."
},
{
"t": "IPv4",
"q": "Which prefix length corresponds to the mask 255.255.255.240?",
"o": [
"/26",
"/27",
"/28",
"/29"
],
"a": [
2
],
"e": "240 = 11110000 : 24 + 4 = /28."
},
{
"t": "IPv4",
"q": "Which range is reserved for loopback?",
"o": [
"127.0.0.0/8",
"169.254.0.0/16",
"224.0.0.0/4",
"0.0.0.0/8"
],
"a": [
0
],
"e": "127.0.0.0/8, le plus souvent 127.0.0.1."
},
{
"t": "IPv4",
"q": "To which classful class does the address 191.20.5.1 belong?",
"o": [
"Class A",
"Class B",
"Class C",
"Class D"
],
"a": [
1
],
"e": "Classe B : premier octet de 128 à 191."
},
{
"t": "IPv4",
"q": "Which is the smallest subnet that can hold 50 hosts?",
"o": [
"/25",
"/26",
"/27",
"/28"
],
"a": [
1
],
"e": "/27 = 30 hôtes, trop petit ; /26 = 62 hôtes."
},
{
"t": "IPv4",
"q": "How many /27 subnets can be created from one /24 network?",
"o": [
"4",
"6",
"8",
"16"
],
"a": [
2
],
"e": "3 bits empruntés : 2^3 = 8 sous-réseaux de 32 adresses."
},
{
"t": "IPv4",
"q": "Which range does a Windows host use when DHCP fails (APIPA)?",
"o": [
"10.0.0.0/8",
"127.0.0.0/8",
"169.254.0.0/16",
"192.168.0.0/16"
],
"a": [
2
],
"e": "169.254.0.0/16, adresses de lien local."
},
{
"t": "IPv4",
"q": "Which address can be assigned to a host in 172.16.0.0/22?",
"o": [
"172.16.0.0",
"172.16.2.255",
"172.16.3.255",
"172.16.4.1"
],
"a": [
1
],
"e": "/22 couvre 172.16.0.0 à 172.16.3.255. .0.0 est le réseau, .3.255 la diffusion, .4.1 est hors plage ; 172.16.2.255 est un hôte valide."
},
{
"t": "IPv4",
"q": "What wildcard mask matches the subnet mask 255.255.255.0?",
"o": [
"0.0.0.255",
"255.0.0.0",
"0.255.255.255",
"255.255.255.0"
],
"a": [
0
],
"e": "Masque générique = 255.255.255.255 moins le masque : 0.0.0.255."
},
{
"t": "IPv4",
"q": "Which route summarizes 192.168.0.0/24 to 192.168.3.0/24?",
"o": [
"192.168.0.0/21",
"192.168.0.0/22",
"192.168.0.0/23",
"192.168.0.0/24"
],
"a": [
1
],
"e": "4 réseaux contigus = 2 bits : 192.168.0.0/22."
},
{
"t": "IPv4",
"q": "What is the class D (multicast) range?",
"o": [
"192.0.0.0 to 223.255.255.255",
"224.0.0.0 to 239.255.255.255",
"240.0.0.0 to 255.255.255.255",
"128.0.0.0 to 191.255.255.255"
],
"a": [
1
],
"e": "Classe D = multicast, 224.0.0.0/4."
},
{
"t": "IPv4",
"q": "True or false: 255.255.255.255 is a limited broadcast address that routers do not forward.",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai : la diffusion limitée reste dans le réseau local."
},
{
"t": "IPv4",
"q": "Are 192.168.1.10/28 and 192.168.1.20/28 in the same subnet?",
"o": [
"Yes, both are in 192.168.1.0/28",
"No, .10 is in 192.168.1.0/28 and .20 is in 192.168.1.16/28",
"Yes, both are in 192.168.1.16/28",
"It depends on the default gateway"
],
"a": [
1
],
"e": "Pas de 16 : 0 à 15, puis 16 à 31. Les deux hôtes sont dans des sous-réseaux différents."
},
{
"t": "IPv4",
"q": "What is the purpose of the TTL field in the IPv4 header?",
"o": [
"To set the packet priority",
"To prevent packets from looping forever",
"To identify fragments",
"To give the header length"
],
"a": [
1
],
"e": "Chaque routeur décrémente le TTL ; à 0 le paquet est détruit."
},
{
"t": "IPv4",
"q": "Which IPv4 header field identifies the upper-layer protocol?",
"o": [
"Type of Service",
"Protocol",
"Identification",
"Fragment Offset"
],
"a": [
1
],
"e": "Le champ Protocol (1 ICMP, 6 TCP, 17 UDP, 89 OSPF…)."
},
{
"t": "IPv4",
"q": "What is the role of the default gateway configured on a host?",
"o": [
"To translate domain names",
"To forward traffic destined for other networks",
"To assign IP addresses",
"To filter broadcast frames"
],
"a": [
1
],
"e": "La passerelle reçoit tout ce qui sort du sous-réseau local."
},
{
"t": "IPv4",
"q": "How many bits are in an IPv4 address?",
"o": [
"16",
"32",
"48",
"128"
],
"a": [
1
],
"e": "32 bits, écrits en quatre octets décimaux."
},
{
"t": "VRP",
"q": "Which command enters the system view on a Huawei device?",
"o": [
"configure terminal",
"system-view",
"enable",
"sys-config"
],
"a": [
1
],
"e": "system-view (abrégé sys). C'est l'équivalent de configure terminal chez Cisco."
},
{
"t": "VRP",
"q": "Which prompt shows that you are in the system view?",
"o": [
"<Huawei>",
"[Huawei]",
"Huawei#",
"Huawei(config)#"
],
"a": [
1
],
"e": "<Huawei> = vue utilisateur, [Huawei] = vue système, [Huawei-GigabitEthernet0/0/1] = vue interface."
},
{
"t": "VRP",
"q": "Which command saves the current configuration so it is used at the next startup?",
"o": [
"write memory",
"save",
"commit",
"copy running-config"
],
"a": [
1
],
"e": "save, à taper dans la vue utilisateur."
},
{
"t": "VRP",
"q": "Which command displays the running configuration?",
"o": [
"display saved-configuration",
"display current-configuration",
"show running-config",
"display startup"
],
"a": [
1
],
"e": "display current-configuration ; display saved-configuration montre la configuration enregistrée."
},
{
"t": "VRP",
"q": "Which keyword removes or reverses a configuration on a Huawei device?",
"o": [
"no",
"delete",
"undo",
"clear"
],
"a": [
2
],
"e": "undo, l'équivalent de no chez Cisco. Exemple : undo shutdown."
},
{
"t": "VRP",
"q": "Which command changes the device name?",
"o": [
"hostname",
"sysname",
"device-name",
"set name"
],
"a": [
1
],
"e": "sysname dans la vue système, par exemple sysname R1."
},
{
"t": "VRP",
"q": "Which command returns directly to the user view from any view?",
"o": [
"quit",
"return",
"exit all",
"end"
],
"a": [
1
],
"e": "return (ou Ctrl+Z). quit ne remonte que d'un niveau."
},
{
"t": "VRP",
"q": "Which command shows the configuration of the current view only?",
"o": [
"display this",
"display current",
"show this",
"display config"
],
"a": [
0
],
"e": "display this, très utile pour vérifier une interface."
},
{
"t": "VRP",
"q": "Which command clears the configuration saved for the next startup?",
"o": [
"erase startup-config",
"reset saved-configuration",
"undo save",
"delete config"
],
"a": [
1
],
"e": "reset saved-configuration, puis reboot sans enregistrer pour repartir de zéro."
},
{
"t": "VRP",
"q": "Which command gives a brief summary of interfaces and their IP addresses?",
"o": [
"display interface brief",
"display ip interface brief",
"show ip int brief",
"display ip brief"
],
"a": [
1
],
"e": "display ip interface brief (display interface brief montre l'état sans les adresses IP)."
},
{
"t": "VRP",
"q": "In the VTY user interface, which command makes logins use the AAA local users?",
"o": [
"login local",
"authentication-mode aaa",
"aaa enable",
"user-auth aaa"
],
"a": [
1
],
"e": "user-interface vty 0 4, puis authentication-mode aaa."
},
{
"t": "VRP",
"q": "Which command enables the SSH server on a Huawei device?",
"o": [
"ip ssh enable",
"ssh server start",
"stelnet server enable",
"ssh enable"
],
"a": [
2
],
"e": "stelnet server enable (STelnet = Telnet sécurisé = SSH)."
},
{
"t": "VRP",
"q": "Which command shows the configuration file to be used at the next startup?",
"o": [
"display startup",
"display boot",
"display next-config",
"display version"
],
"a": [
0
],
"e": "display startup indique les fichiers utilisés au prochain démarrage."
},
{
"t": "VRP",
"q": "True or false: VRP accepts abbreviated commands when they are unambiguous, for example dis cu.",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai : dis cu = display current-configuration. La touche Tab complète la commande."
},
{
"t": "VRP",
"q": "What is the Huawei equivalent of the Cisco show command?",
"o": [
"view",
"display",
"list",
"print"
],
"a": [
1
],
"e": "display. Par exemple display vlan, display ip routing-table."
},
{
"t": "Switching",
"q": "What is the range of usable VLAN IDs?",
"o": [
"0 to 4095",
"1 to 4094",
"1 to 1005",
"2 to 4096"
],
"a": [
1
],
"e": "Le champ VID fait 12 bits (0 à 4095) ; 0 et 4095 sont réservés."
},
{
"t": "Switching",
"q": "How long is the 802.1Q tag inserted into an Ethernet frame?",
"o": [
"2 bytes",
"4 bytes",
"6 bytes",
"8 bytes"
],
"a": [
1
],
"e": "4 octets : TPID 0x8100 sur 2 octets, puis priorité (3 bits), CFI (1 bit), VID (12 bits)."
},
{
"t": "Switching",
"q": "How many bits does the VLAN ID (VID) field contain?",
"o": [
"8",
"10",
"12",
"16"
],
"a": [
2
],
"e": "12 bits, d'où 4096 valeurs."
},
{
"t": "Switching",
"q": "Which command creates VLAN 10 and VLAN 20 at once?",
"o": [
"vlan 10,20",
"vlan batch 10 20",
"create vlan 10 20",
"vlan range 10 20"
],
"a": [
1
],
"e": "vlan batch 10 20 ; vlan batch 10 to 20 crée une plage."
},
{
"t": "Switching",
"q": "Which commands make GE0/0/1 an access port in VLAN 10? (Choose all that apply)",
"o": [
"port link-type access",
"port default vlan 10",
"port trunk allow-pass vlan 10",
"switchport access vlan 10"
],
"a": [
0,
1
],
"e": "Vue interface : port link-type access, puis port default vlan 10."
},
{
"t": "Switching",
"q": "Which command allows VLANs 10 and 20 on a trunk port?",
"o": [
"port trunk allow-pass vlan 10 20",
"switchport trunk allowed vlan 10,20",
"port trunk permit vlan 10 20",
"port vlan 10 20 tagged"
],
"a": [
0
],
"e": "port link-type trunk, puis port trunk allow-pass vlan 10 20."
},
{
"t": "Switching",
"q": "Which Huawei port type can send frames of several VLANs untagged?",
"o": [
"Access",
"Trunk",
"Hybrid",
"QinQ"
],
"a": [
2
],
"e": "Le port hybrid choisit pour chaque VLAN s'il est étiqueté (tagged) ou non (untagged)."
},
{
"t": "Switching",
"q": "Which commands are valid on a hybrid port? (Choose all that apply)",
"o": [
"port hybrid tagged vlan 10",
"port hybrid untagged vlan 20",
"port hybrid pvid vlan 20",
"port access vlan 20"
],
"a": [
0,
1,
2
],
"e": "Le port hybrid utilise tagged, untagged et pvid."
},
{
"t": "Switching",
"q": "Which VLAN do all ports belong to by default?",
"o": [
"VLAN 0",
"VLAN 1",
"VLAN 10",
"No VLAN"
],
"a": [
1
],
"e": "VLAN 1 par défaut, avec un PVID de 1."
},
{
"t": "Switching",
"q": "What does an access port do with an untagged frame it receives?",
"o": [
"Drops it",
"Adds the tag of its PVID",
"Forwards it untagged to all VLANs",
"Sends it to the CPU"
],
"a": [
1
],
"e": "La trame reçoit l'étiquette du VLAN par défaut (PVID) du port."
},
{
"t": "Switching",
"q": "True or false: a trunk port removes the tag when it sends a frame whose VLAN ID equals the port PVID (if that VLAN is allowed).",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai : le VLAN du PVID sort sans étiquette (VLAN natif)."
},
{
"t": "Switching",
"q": "Which interface provides inter-VLAN routing on a Huawei Layer 3 switch?",
"o": [
"Loopback",
"Vlanif",
"Tunnel",
"NULL0"
],
"a": [
1
],
"e": "interface Vlanif 10, puis ip address 192.168.10.1 24."
},
{
"t": "Switching",
"q": "On a router sub-interface (router on a stick), which command associates the sub-interface with VLAN 10?",
"o": [
"encapsulation dot1q 10",
"dot1q termination vid 10",
"vlan-type dot1q 10",
"port default vlan 10"
],
"a": [
1
],
"e": "dot1q termination vid 10, sans oublier arp broadcast enable."
},
{
"t": "Switching",
"q": "How is the STP root bridge elected?",
"o": [
"Highest bridge ID",
"Lowest bridge ID",
"Highest MAC address",
"Most ports"
],
"a": [
1
],
"e": "Le plus petit identifiant de pont (priorité, puis adresse MAC) l'emporte."
},
{
"t": "Switching",
"q": "What is the default bridge priority in STP?",
"o": [
"0",
"4096",
"32768",
"65535"
],
"a": [
2
],
"e": "32768."
},
{
"t": "Switching",
"q": "The bridge priority must be a multiple of which value?",
"o": [
"256",
"1024",
"4096",
"8192"
],
"a": [
2
],
"e": "Multiples de 4096 (0, 4096, 8192…)."
},
{
"t": "Switching",
"q": "What are the default STP timers?",
"o": [
"Hello 1 s, Forward Delay 10 s, Max Age 15 s",
"Hello 2 s, Forward Delay 15 s, Max Age 20 s",
"Hello 5 s, Forward Delay 30 s, Max Age 40 s",
"Hello 10 s, Forward Delay 40 s, Max Age 60 s"
],
"a": [
1
],
"e": "Hello 2 s, Forward Delay 15 s, Max Age 20 s."
},
{
"t": "Switching",
"q": "What are the RSTP port states?",
"o": [
"Blocking, Listening, Learning, Forwarding",
"Discarding, Learning, Forwarding",
"Disabled, Blocking, Forwarding",
"Down, Init, Full"
],
"a": [
1
],
"e": "RSTP regroupe disabled, blocking et listening en un seul état : discarding."
},
{
"t": "Switching",
"q": "What is the default spanning tree mode on Huawei switches?",
"o": [
"STP",
"RSTP",
"MSTP",
"PVST+"
],
"a": [
2
],
"e": "MSTP par défaut. On change avec stp mode stp ou stp mode rstp."
},
{
"t": "Switching",
"q": "Which command makes the switch the primary root bridge?",
"o": [
"stp priority 0 root",
"stp root primary",
"spanning-tree root",
"stp bridge root"
],
"a": [
1
],
"e": "stp root primary met la priorité à 0 ; stp root secondary la met à 4096."
},
{
"t": "Switching",
"q": "A port connects only to a PC. Which command lets it skip the STP waiting states?",
"o": [
"stp edged-port enable",
"spanning-tree portfast",
"stp fast enable",
"stp disable"
],
"a": [
0
],
"e": "stp edged-port enable (port de bordure, équivalent de portfast)."
},
{
"t": "Switching",
"q": "What does BPDU protection do?",
"o": [
"Filters all BPDUs on trunks",
"Shuts down an edge port that receives a BPDU",
"Makes the switch the root bridge",
"Encrypts BPDUs"
],
"a": [
1
],
"e": "stp bpdu-protection : un port de bordure qui reçoit un BPDU est désactivé, ce qui protège la topologie."
},
{
"t": "Switching",
"q": "In RSTP, which port role is a backup of the root port?",
"o": [
"Designated port",
"Alternate port",
"Backup port",
"Edge port"
],
"a": [
1
],
"e": "Le port alternate remplace le port racine ; le port backup remplace un port désigné."
},
{
"t": "Switching",
"q": "Which Eth-Trunk working modes exist on Huawei devices? (Choose all that apply)",
"o": [
"Manual load balancing",
"LACP",
"PAgP",
"Round robin"
],
"a": [
0,
1
],
"e": "Mode manuel ou LACP (mode lacp, mode lacp-static sur les versions anciennes). PAgP est propriétaire Cisco."
},
{
"t": "Switching",
"q": "What are the benefits of link aggregation? (Choose all that apply)",
"o": [
"Higher bandwidth",
"Link redundancy",
"Load balancing",
"Smaller broadcast domains"
],
"a": [
0,
1,
2
],
"e": "L'agrégation additionne les débits, survit à la perte d'un lien et répartit le trafic."
},
{
"t": "Routing",
"q": "What is the default preference of direct routes on Huawei devices?",
"o": [
"0",
"1",
"10",
"60"
],
"a": [
0
],
"e": "Direct 0, OSPF 10, IS-IS 15, statique 60, RIP 100, OSPF ASE 150, BGP 255."
},
{
"t": "Routing",
"q": "What is the default preference of a static route on Huawei devices?",
"o": [
"1",
"10",
"60",
"100"
],
"a": [
2
],
"e": "60 chez Huawei (1 chez Cisco)."
},
{
"t": "Routing",
"q": "What is the default preference of OSPF internal routes on Huawei devices?",
"o": [
"10",
"60",
"110",
"150"
],
"a": [
0
],
"e": "10 pour les routes internes OSPF, 150 pour les routes externes (ASE)."
},
{
"t": "Routing",
"q": "What is the default preference of RIP on Huawei devices?",
"o": [
"60",
"100",
"120",
"150"
],
"a": [
1
],
"e": "100 chez Huawei (120 chez Cisco)."
},
{
"t": "Routing",
"q": "Two protocols offer a route to the same destination. Which one is installed in the routing table?",
"o": [
"The route with the lowest cost",
"The route with the lowest preference value",
"The route learned first",
"The route with the highest preference value"
],
"a": [
1
],
"e": "Entre protocoles, la plus petite préférence gagne ; à l'intérieur d'un protocole, le plus petit coût."
},
{
"t": "Routing",
"q": "The table contains 10.0.0.0/8, 10.1.0.0/16 and 10.1.1.0/24. Which route is used for 10.1.1.5?",
"o": [
"10.0.0.0/8",
"10.1.0.0/16",
"10.1.1.0/24",
"The default route"
],
"a": [
2
],
"e": "Règle de la correspondance la plus longue : /24."
},
{
"t": "Routing",
"q": "Which command configures a default route to next hop 192.168.1.1?",
"o": [
"ip route 0.0.0.0 0.0.0.0 192.168.1.1",
"ip route-static 0.0.0.0 0 192.168.1.1",
"route default 192.168.1.1",
"ip default-gateway 192.168.1.1"
],
"a": [
1
],
"e": "ip route-static 0.0.0.0 0 192.168.1.1 (le masque peut s'écrire 0 ou 0.0.0.0)."
},
{
"t": "Routing",
"q": "How do you configure a floating static route used only as a backup?",
"o": [
"Give it a higher preference value than the main route",
"Give it a lower preference value than the main route",
"Give it a lower cost",
"Use the backup keyword"
],
"a": [
0
],
"e": "Exemple : ip route-static 10.0.0.0 8 10.2.2.2 preference 70 (la route principale reste à 60)."
},
{
"t": "Routing",
"q": "Which command displays the IPv4 routing table?",
"o": [
"show ip route",
"display ip routing-table",
"display route",
"display routing"
],
"a": [
1
],
"e": "display ip routing-table."
},
{
"t": "Routing",
"q": "What type of routing protocol is OSPF?",
"o": [
"Distance vector",
"Link state",
"Path vector",
"Hybrid"
],
"a": [
1
],
"e": "OSPF est à état de liens : chaque routeur calcule l'arbre des plus courts chemins (algorithme SPF)."
},
{
"t": "Routing",
"q": "To which multicast address are OSPF packets sent to all OSPF routers?",
"o": [
"224.0.0.5",
"224.0.0.6",
"224.0.0.9",
"224.0.0.18"
],
"a": [
0
],
"e": "224.0.0.5 = tous les routeurs OSPF ; 224.0.0.6 = DR et BDR."
},
{
"t": "Routing",
"q": "Which multicast address is used to reach the OSPF DR and BDR?",
"o": [
"224.0.0.5",
"224.0.0.6",
"224.0.0.10",
"224.0.0.2"
],
"a": [
1
],
"e": "224.0.0.6."
},
{
"t": "Routing",
"q": "What are the default OSPF Hello and Dead intervals on a broadcast network?",
"o": [
"5 s and 20 s",
"10 s and 40 s",
"30 s and 120 s",
"2 s and 15 s"
],
"a": [
1
],
"e": "Hello 10 s, Dead 40 s (quatre fois le Hello). Ils doivent être identiques entre voisins."
},
{
"t": "Routing",
"q": "Which OSPF area is the backbone area?",
"o": [
"Area 0",
"Area 1",
"Area 255",
"Any area"
],
"a": [
0
],
"e": "L'aire 0 ; toutes les autres aires doivent s'y raccorder."
},
{
"t": "Routing",
"q": "In which OSPF neighbor state are the link state databases fully synchronized?",
"o": [
"2-Way",
"ExStart",
"Loading",
"Full"
],
"a": [
3
],
"e": "Down, Init, 2-Way, ExStart, Exchange, Loading, Full."
},
{
"t": "Routing",
"q": "What does an OSPF interface DR priority of 0 mean?",
"o": [
"The router is always the DR",
"The router can never become DR or BDR",
"The interface is disabled",
"The router is the BDR"
],
"a": [
1
],
"e": "La priorité par défaut est 1 ; 0 exclut le routeur de l'élection."
},
{
"t": "Routing",
"q": "True or false: the OSPF DR election is preemptive.",
"o": [
"True",
"False"
],
"a": [
1
],
"e": "Faux : un DR élu le reste, même si un routeur plus prioritaire arrive ensuite."
},
{
"t": "Routing",
"q": "With the default reference bandwidth (100 Mbit/s), what is the OSPF cost of a 1 Gbit/s interface?",
"o": [
"1",
"10",
"100",
"1000"
],
"a": [
0
],
"e": "Coût = 100 Mbit/s divisé par le débit, avec un minimum de 1. On augmente la référence avec bandwidth-reference."
},
{
"t": "Routing",
"q": "Which packets are OSPF packet types? (Choose all that apply)",
"o": [
"Hello",
"DD (Database Description)",
"LSR",
"LSAck",
"Keepalive"
],
"a": [
0,
1,
2,
3
],
"e": "Les cinq types sont Hello, DD, LSR, LSU et LSAck. Keepalive appartient à BGP."
},
{
"t": "Routing",
"q": "Under ospf 1 area 0, which command advertises the network 10.1.1.0/24?",
"o": [
"network 10.1.1.0 255.255.255.0",
"network 10.1.1.0 0.0.0.255",
"network 10.1.1.0/24",
"advertise 10.1.1.0 24"
],
"a": [
1
],
"e": "La commande network utilise un masque générique : network 10.1.1.0 0.0.0.255."
},
{
"t": "Routing",
"q": "Which command sets the OSPF router ID to 1.1.1.1 when starting process 1?",
"o": [
"router-id 1.1.1.1 ospf 1",
"ospf 1 router-id 1.1.1.1",
"ospf router-id 1.1.1.1 process 1",
"set ospf id 1.1.1.1"
],
"a": [
1
],
"e": "ospf 1 router-id 1.1.1.1. On fixe toujours le Router ID à la main."
},
{
"t": "Routing",
"q": "What is the default VRRP priority?",
"o": [
"0",
"100",
"200",
"255"
],
"a": [
1
],
"e": "100. Les valeurs configurables vont de 1 à 254 ; 255 est réservé au propriétaire de l'adresse IP."
},
{
"t": "Routing",
"q": "What is the format of the VRRP virtual MAC address for IPv4?",
"o": [
"0000-5E00-01xx",
"0000-0C07-ACxx",
"01-00-5E-xx-xx-xx",
"FFFF-FFFF-FFxx"
],
"a": [
0
],
"e": "0000-5E00-01 suivi du numéro de groupe VRID en hexadécimal."
},
{
"t": "Routing",
"q": "How is the VRRP Master elected?",
"o": [
"Lowest priority",
"Highest priority, then highest interface IP address",
"Lowest IP address",
"First router to boot"
],
"a": [
1
],
"e": "Priorité la plus haute ; à égalité, l'adresse IP la plus haute."
},
{
"t": "Routing",
"q": "True or false: preemption is enabled by default in Huawei VRRP.",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai : un routeur plus prioritaire reprend le rôle de Master (délai de préemption par défaut : 0)."
},
{
"t": "Services",
"q": "What is the order of DHCP messages when a client obtains an address?",
"o": [
"Request, Offer, Discover, ACK",
"Discover, Offer, Request, ACK",
"Discover, Request, Offer, ACK",
"Offer, Discover, ACK, Request"
],
"a": [
1
],
"e": "DORA : Discover, Offer, Request, ACK."
},
{
"t": "Services",
"q": "Which ports do DHCP server and client use?",
"o": [
"Server UDP 67, client UDP 68",
"Server TCP 67, client TCP 68",
"Server UDP 68, client UDP 67",
"Server UDP 53, client UDP 54"
],
"a": [
0
],
"e": "Serveur UDP 67, client UDP 68."
},
{
"t": "Services",
"q": "Which interface command makes an interface allocate addresses from a global address pool?",
"o": [
"dhcp select interface",
"dhcp select global",
"dhcp server enable",
"ip pool apply"
],
"a": [
1
],
"e": "Sans oublier dhcp enable en vue système et ip pool NOM (network, gateway-list, dns-list)."
},
{
"t": "Services",
"q": "What is the purpose of a DHCP relay?",
"o": [
"To assign static addresses",
"To forward DHCP messages between clients and a server in another subnet",
"To translate private addresses",
"To encrypt DHCP traffic"
],
"a": [
1
],
"e": "Le relais transmet les diffusions DHCP en unicast vers un serveur situé dans un autre réseau."
},
{
"t": "Services",
"q": "What number range do Huawei basic ACLs use?",
"o": [
"1 to 99",
"2000 to 2999",
"3000 to 3999",
"4000 to 4999"
],
"a": [
1
],
"e": "Basique 2000-2999 (source IP), avancée 3000-3999, couche 2 4000-4999."
},
{
"t": "Services",
"q": "What can an advanced ACL (3000 to 3999) match? (Choose all that apply)",
"o": [
"Source IP address",
"Destination IP address",
"Protocol type",
"Source and destination ports",
"Source MAC address"
],
"a": [
0,
1,
2,
3
],
"e": "Les adresses MAC relèvent des ACL de couche 2 (4000-4999)."
},
{
"t": "Services",
"q": "How are ACL rules matched?",
"o": [
"The most specific rule wins",
"In ascending rule ID order; the first matching rule applies",
"All rules are combined",
"In descending rule ID order"
],
"a": [
1
],
"e": "Dès qu'une règle correspond, la recherche s'arrête. Attention à l'ordre des règles."
},
{
"t": "Services",
"q": "What is the default step between ACL rule IDs?",
"o": [
"1",
"5",
"10",
"100"
],
"a": [
1
],
"e": "Pas de 5 (rule 5, 10, 15…), ce qui laisse de la place pour insérer des règles."
},
{
"t": "Services",
"q": "Which interface command filters incoming packets with ACL 3000?",
"o": [
"ip access-group 3000 in",
"traffic-filter inbound acl 3000",
"acl 3000 inbound",
"packet-filter 3000 in"
],
"a": [
1
],
"e": "traffic-filter inbound acl 3000 (ou outbound pour la sortie)."
},
{
"t": "Services",
"q": "In an ACL rule, what does the wildcard 0.0.0.0 mean?",
"o": [
"Any address",
"An exact match of the address",
"The whole subnet",
"The address is ignored"
],
"a": [
1
],
"e": "0 = bit à vérifier ; 0.0.0.0 = une seule adresse. Pour « n'importe quelle adresse », on écrit any."
},
{
"t": "Services",
"q": "Which NAT type uses the IP address of the outbound interface for many internal hosts?",
"o": [
"Static NAT",
"Easy IP",
"NAT Server",
"Dynamic NAT without ports"
],
"a": [
1
],
"e": "Easy IP : la NAPT sur l'adresse de l'interface de sortie, idéale avec une adresse publique dynamique."
},
{
"t": "Services",
"q": "What does NAPT translate?",
"o": [
"Only IP addresses, one to one",
"IP addresses and port numbers, many to one",
"Only MAC addresses",
"Only port numbers"
],
"a": [
1
],
"e": "Plusieurs hôtes partagent une adresse publique, distingués par le numéro de port."
},
{
"t": "Services",
"q": "Which NAT feature publishes an internal web server to the Internet?",
"o": [
"Easy IP",
"NAT Server",
"Dynamic NAT",
"NAT ALG"
],
"a": [
1
],
"e": "nat server protocol tcp global X www inside 192.168.1.10 www."
},
{
"t": "Services",
"q": "Which command configures Easy IP with ACL 2000 on the outbound interface?",
"o": [
"nat outbound 2000",
"nat inside source list 2000 interface",
"nat easy-ip 2000",
"nat static 2000"
],
"a": [
0
],
"e": "nat outbound 2000 dans la vue de l'interface de sortie ; avec address-group, on obtient la NAPT sur un groupe d'adresses."
},
{
"t": "Services",
"q": "What does AAA stand for?",
"o": [
"Access, Authorization, Audit",
"Authentication, Authorization, Accounting",
"Authentication, Access, Accounting",
"Administration, Authentication, Audit"
],
"a": [
1
],
"e": "Authentification (qui), autorisation (ce qu'il peut faire), traçabilité (ce qu'il a fait)."
},
{
"t": "Services",
"q": "Which AAA protocol uses TCP port 49?",
"o": [
"RADIUS",
"HWTACACS",
"LDAP",
"Kerberos"
],
"a": [
1
],
"e": "HWTACACS = TCP 49. RADIUS = UDP 1812/1813."
},
{
"t": "Services",
"q": "Which command allows local user admin to log in with SSH?",
"o": [
"local-user admin service-type ssh",
"username admin ssh",
"user admin protocol ssh",
"local-user admin login ssh"
],
"a": [
0
],
"e": "Dans la vue aaa : local-user admin service-type ssh (et terminal, telnet…)."
},
{
"t": "Services",
"q": "Why is Telnet considered insecure?",
"o": [
"It uses UDP",
"It sends data, including passwords, in plain text",
"It has no port number",
"It cannot authenticate users"
],
"a": [
1
],
"e": "Tout passe en clair : préférez SSH (STelnet)."
},
{
"t": "Services",
"q": "Which ports does SNMP use?",
"o": [
"UDP 161 for requests and UDP 162 for traps",
"TCP 161 and TCP 162",
"UDP 69 and UDP 70",
"TCP 22 and TCP 23"
],
"a": [
0
],
"e": "L'agent écoute sur UDP 161 ; les alertes (traps) partent vers UDP 162."
},
{
"t": "Services",
"q": "Which SNMP version supports both authentication and encryption?",
"o": [
"SNMPv1",
"SNMPv2c",
"SNMPv3",
"All versions"
],
"a": [
2
],
"e": "SNMPv3. Les versions 1 et 2c se contentent d'une chaîne de communauté en clair."
},
{
"t": "WLAN",
"q": "Which protocol is used between Fit APs and the AC?",
"o": [
"LWAPP only",
"CAPWAP",
"SNMP",
"RADIUS"
],
"a": [
1
],
"e": "CAPWAP gère la commande et le transport des données entre bornes et contrôleur."
},
{
"t": "WLAN",
"q": "Which ports does CAPWAP use?",
"o": [
"UDP 5246 for control and UDP 5247 for data",
"TCP 5246 and TCP 5247",
"UDP 1812 and UDP 1813",
"UDP 161 and UDP 162"
],
"a": [
0
],
"e": "UDP 5246 (commande) et UDP 5247 (données)."
},
{
"t": "WLAN",
"q": "Which 2.4 GHz channels do not overlap (20 MHz channels)?",
"o": [
"1, 5, 9",
"1, 6, 11",
"2, 7, 12",
"3, 8, 13"
],
"a": [
1
],
"e": "1, 6 et 11."
},
{
"t": "WLAN",
"q": "Which IEEE standard is Wi-Fi 6?",
"o": [
"802.11n",
"802.11ac",
"802.11ax",
"802.11be"
],
"a": [
2
],
"e": "Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be."
},
{
"t": "WLAN",
"q": "In which frequency band does 802.11ac (Wi-Fi 5) operate?",
"o": [
"2.4 GHz only",
"5 GHz",
"900 MHz",
"60 GHz only"
],
"a": [
1
],
"e": "802.11ac fonctionne en 5 GHz uniquement."
},
{
"t": "WLAN",
"q": "What is the difference between a Fat AP and a Fit AP?",
"o": [
"A Fat AP is managed by an AC, a Fit AP works alone",
"A Fit AP is managed centrally by an AC, a Fat AP is configured independently",
"They are the same",
"A Fit AP does not need power"
],
"a": [
1
],
"e": "La borne Fit dépend du contrôleur (AC) ; la borne Fat est autonome, pour les petits réseaux."
},
{
"t": "WLAN",
"q": "In which forwarding mode is user data encapsulated in CAPWAP and sent through the AC?",
"o": [
"Direct forwarding",
"Tunnel forwarding",
"Local bridging",
"Mesh forwarding"
],
"a": [
1
],
"e": "Tunnel : les données passent par l'AC. Direct : les données vont directement sur le réseau filaire."
},
{
"t": "WLAN",
"q": "Which WLAN profile references the SSID profile and the security profile?",
"o": [
"Regulatory domain profile",
"VAP profile",
"AP group",
"Radio profile"
],
"a": [
1
],
"e": "Le profil VAP regroupe le profil SSID et le profil de sécurité, et on l'applique à un groupe de bornes (AP group)."
},
{
"t": "WLAN",
"q": "What does the regulatory domain profile define?",
"o": [
"The SSID name",
"The country code and the allowed channels and power",
"The WPA2 password",
"The AP management VLAN"
],
"a": [
1
],
"e": "Le code pays fixe les canaux et la puissance autorisés par la réglementation."
},
{
"t": "WLAN",
"q": "True or false: the SSID is the name that identifies a wireless network.",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai."
},
{
"t": "IPv6",
"q": "How long is an IPv6 address?",
"o": [
"32 bits",
"64 bits",
"128 bits",
"256 bits"
],
"a": [
2
],
"e": "128 bits, écrits en 8 groupes de 4 chiffres hexadécimaux."
},
{
"t": "IPv6",
"q": "Which prefix identifies IPv6 link-local addresses?",
"o": [
"FC00::/7",
"FE80::/10",
"FF00::/8",
"2000::/3"
],
"a": [
1
],
"e": "FE80::/10, créée automatiquement sur chaque interface IPv6."
},
{
"t": "IPv6",
"q": "Which range contains IPv6 global unicast addresses?",
"o": [
"2000::/3",
"FE80::/10",
"FF00::/8",
"::/128"
],
"a": [
0
],
"e": "2000::/3 (de 2000:: à 3FFF::)."
},
{
"t": "IPv6",
"q": "What replaces broadcast in IPv6?",
"o": [
"Anycast",
"Multicast",
"Unicast flooding",
"Nothing, broadcast still exists"
],
"a": [
1
],
"e": "IPv6 n'a pas de diffusion : il utilise le multicast (FF02::1 pour tous les nœuds)."
},
{
"t": "IPv6",
"q": "Which mechanism replaces ARP in IPv6?",
"o": [
"RARP",
"NDP (Neighbor Discovery Protocol)",
"DHCPv6",
"ICMPv4"
],
"a": [
1
],
"e": "NDP s'appuie sur ICMPv6 : Neighbor Solicitation et Neighbor Advertisement."
},
{
"t": "IPv6",
"q": "What is the shortest correct form of 2001:0DB8:0000:0000:0008:0800:200C:417A?",
"o": [
"2001:DB8::8:800:200C:417A",
"2001:DB8:0:0:8:8:200C:417A",
"2001:DB8::8::200C:417A",
"2001:DB8:8:800:200C:417A"
],
"a": [
0
],
"e": "On retire les zéros de tête et on remplace une seule suite de groupes nuls par ::."
},
{
"t": "IPv6",
"q": "How does EUI-64 build an interface ID from a MAC address?",
"o": [
"It adds FFFF at the end",
"It inserts FFFE in the middle and inverts the 7th bit",
"It repeats the MAC twice",
"It hashes the MAC"
],
"a": [
1
],
"e": "Il insère FFFE au milieu des 48 bits et inverse le bit U/L, le 7e bit."
},
{
"t": "IPv6",
"q": "What do hosts use Router Advertisement (RA) messages for?",
"o": [
"To resolve MAC addresses",
"To learn the prefix and the default router for SLAAC",
"To encrypt traffic",
"To register DNS names"
],
"a": [
1
],
"e": "Le RA donne le préfixe et la passerelle ; l'hôte forme seul son adresse (SLAAC)."
},
{
"t": "IPv6",
"q": "Which command enables IPv6 globally on a Huawei device in the system view?",
"o": [
"ipv6 unicast-routing",
"ipv6",
"ipv6 enable all",
"enable ipv6"
],
"a": [
1
],
"e": "ipv6 en vue système, puis ipv6 enable dans chaque interface."
},
{
"t": "IPv6",
"q": "What is the IPv6 loopback address?",
"o": [
"::",
"::1",
"FE80::1",
"127::1"
],
"a": [
1
],
"e": "::1 ; :: est l'adresse non spécifiée."
},
{
"t": "SDN & DCN",
"q": "What is the main idea of SDN?",
"o": [
"Faster cables",
"Separating the control plane from the forwarding plane with a centralized controller",
"Replacing IP with MPLS",
"Using only wireless links"
],
"a": [
1
],
"e": "Le contrôleur décide, les équipements transmettent ; on programme le réseau par des API."
},
{
"t": "SDN & DCN",
"q": "Which data modeling language does NETCONF use?",
"o": [
"XML Schema only",
"YANG",
"JSON-LD",
"SQL"
],
"a": [
1
],
"e": "YANG décrit les modèles ; NETCONF transporte les données en XML."
},
{
"t": "SDN & DCN",
"q": "What is the default port of NETCONF over SSH?",
"o": [
"TCP 22",
"TCP 830",
"UDP 161",
"TCP 443"
],
"a": [
1
],
"e": "TCP 830."
},
{
"t": "SDN & DCN",
"q": "What characterizes a spine-leaf data center architecture?",
"o": [
"Every leaf connects to every spine, giving predictable latency",
"Spines connect only to other spines",
"Leaves are connected in a ring",
"There is only one spine"
],
"a": [
0
],
"e": "Deux sauts au plus entre deux serveurs, et l'on ajoute des spines pour la capacité."
},
{
"t": "SDN & DCN",
"q": "Which Python library is commonly used to automate SSH sessions with network devices?",
"o": [
"NumPy",
"Paramiko",
"Pandas",
"Matplotlib"
],
"a": [
1
],
"e": "Paramiko (SSH) ; telnetlib pour Telnet, ncclient pour NETCONF."
},
{
"t": "WAN & Security",
"q": "In PPP, which protocol establishes, configures and tests the data link?",
"o": [
"NCP",
"LCP",
"IPCP",
"CHAP"
],
"a": [
1
],
"e": "LCP gère le lien ; NCP (IPCP pour IPv4) négocie ensuite la couche réseau."
},
{
"t": "WAN & Security",
"q": "Which PPP authentication protocols exist? (Choose all that apply)",
"o": [
"PAP",
"CHAP",
"EAP-TLS only",
"OSPF"
],
"a": [
0,
1
],
"e": "PAP (mot de passe en clair) et CHAP (défi et réponse hachée)."
},
{
"t": "WAN & Security",
"q": "True or false: PAP sends the password in plain text.",
"o": [
"True",
"False"
],
"a": [
0
],
"e": "Vrai : c'est pourquoi on lui préfère CHAP."
},
{
"t": "WAN & Security",
"q": "Why is CHAP more secure than PAP?",
"o": [
"It encrypts all user data",
"The password is never sent; a hash of a challenge is sent instead",
"It uses TCP",
"It needs no password"
],
"a": [
1
],
"e": "Le serveur envoie un défi ; le client renvoie un hachage MD5 du défi et du mot de passe."
},
{
"t": "WAN & Security",
"q": "What is PPPoE mainly used for?",
"o": [
"Routing between areas",
"PPP sessions over Ethernet, for example broadband access",
"Wireless roaming",
"Encrypting VPNs"
],
"a": [
1
],
"e": "PPPoE transporte PPP sur Ethernet (phases Discovery puis Session), avec authentification."
},
{
"t": "WAN & Security",
"q": "What MTU is typically used on a PPPoE link?",
"o": [
"1400",
"1492",
"1500",
"9000"
],
"a": [
1
],
"e": "1492 : l'en-tête PPPoE et PPP prend 8 octets sur les 1500."
},
{
"t": "WAN & Security",
"q": "On a Huawei firewall, which default security zone has the highest security level?",
"o": [
"trust",
"untrust",
"dmz",
"local"
],
"a": [
3
],
"e": "local 100, trust 85, dmz 50, untrust 5."
},
{
"t": "WAN & Security",
"q": "What is the default action for traffic between security zones on a Huawei firewall when no policy matches?",
"o": [
"Permit",
"Deny",
"Permit and log",
"Redirect"
],
"a": [
1
],
"e": "Le trafic entre zones est refusé tant qu'une politique de sécurité ne l'autorise pas."
},
{
"t": "WAN & Security",
"q": "What does a stateful firewall use to allow return traffic automatically?",
"o": [
"The MAC table",
"A session table",
"The routing table",
"The ARP table"
],
"a": [
1
],
"e": "La table de sessions mémorise les connexions ouvertes ; les réponses sont autorisées sans règle supplémentaire."
},
{
"t": "WAN & Security",
"q": "Which feature limits the number of MAC addresses learned on a port to stop MAC flooding?",
"o": [
"Port security",
"Port mirroring",
"LLDP",
"VRRP"
],
"a": [
0
],
"e": "port-security enable, puis port-security max-mac-num."
},
{
"t": "WAN & Security",
"q": "What is the purpose of DHCP snooping?",
"o": [
"To speed up DHCP",
"To block rogue DHCP servers by trusting only selected ports",
"To assign IPv6 addresses",
"To encrypt DHCP"
],
"a": [
1
],
"e": "Seuls les ports déclarés « dhcp snooping trusted » peuvent faire passer des réponses DHCP."
},
{
"t": "WAN & Security",
"q": "Which feature protects against ARP spoofing by using the DHCP snooping binding table?",
"o": [
"Dynamic ARP Inspection (DAI)",
"Port isolation",
"STP root protection",
"NAT"
],
"a": [
0
],
"e": "DAI compare chaque ARP à la table des baux DHCP et rejette les faux."
},
{
"t": "WAN & Security",
"q": "What replaces the PSK handshake in WPA3-Personal?",
"o": [
"TKIP",
"SAE",
"WEP",
"LEAP"
],
"a": [
1
],
"e": "SAE (Simultaneous Authentication of Equals) résiste aux attaques par dictionnaire hors ligne."
},
{
"t": "WAN & Security",
"q": "What are the three roles in 802.1X authentication?",
"o": [
"Client, router, firewall",
"Supplicant, authenticator, authentication server",
"User, AP, AC",
"Host, switch, DHCP server"
],
"a": [
1
],
"e": "Le client (supplicant), le commutateur ou la borne (authenticator), le serveur RADIUS."
},
{
"t": "WAN & Security",
"q": "Which port does HTTPS use by default?",
"o": [
"TCP 80",
"TCP 443",
"TCP 8080",
"UDP 443 only"
],
"a": [
1
],
"e": "TCP 443."
},
{
"t": "WAN & Security",
"q": "Which algorithm is asymmetric?",
"o": [
"AES",
"3DES",
"RSA",
"MD5"
],
"a": [
2
],
"e": "RSA utilise une paire de clés publique et privée. AES et 3DES sont symétriques ; MD5 est un hachage."
},
{
"t": "WAN & Security",
"q": "Which VPN technology protects IP packets with authentication and encryption?",
"o": [
"GRE",
"IPsec",
"PPPoE",
"VLAN"
],
"a": [
1
],
"e": "IPsec (AH et ESP). GRE crée un tunnel sans chiffrement."
},
{
"t": "WAN & Security",
"q": "True or false: GRE encrypts the traffic it carries.",
"o": [
"True",
"False"
],
"a": [
1
],
"e": "Faux : GRE encapsule seulement. On le combine souvent avec IPsec."
},
{
"t": "WAN & Security",
"q": "What makes a DDoS attack different from a DoS attack?",
"o": [
"It targets only DNS",
"It comes from many sources at the same time",
"It uses only UDP",
"It cannot be detected"
],
"a": [
1
],
"e": "Le déni de service distribué vient de nombreuses machines, souvent un réseau de machines infectées."
},
{
"t": "WAN & Security",
"q": "Which hash algorithm family is recommended over MD5 today?",
"o": [
"SHA-2",
"DES",
"RC4",
"CRC16"
],
"a": [
0
],
"e": "SHA-256 et suivants. MD5 n'est plus considéré comme sûr."
},
{
"t": "Management",
"q": "Which protocol and port does NTP use?",
"o": [
"TCP 123",
"UDP 123",
"UDP 161",
"TCP 514"
],
"a": [
1
],
"e": "NTP synchronise les horloges sur UDP 123 ; le stratum indique la distance à l'horloge de référence."
},
{
"t": "Management",
"q": "What is LLDP used for?",
"o": [
"Assigning IP addresses",
"Discovering directly connected neighbor devices, from any vendor",
"Routing between VLANs",
"Encrypting management traffic"
],
"a": [
1
],
"e": "LLDP (IEEE 802.1AB) annonce le nom, le port et les capacités. Sur Huawei : lldp enable."
},
{
"t": "Management",
"q": "Which port does Syslog use by default?",
"o": [
"UDP 514",
"TCP 22",
"UDP 69",
"TCP 179"
],
"a": [
0
],
"e": "UDP 514. Sur Huawei, la journalisation se configure avec les commandes info-center."
},
{
"t": "Management",
"q": "Which command shows the VRP software version and the device uptime?",
"o": [
"display version",
"display device",
"display clock",
"display license"
],
"a": [
0
],
"e": "display version."
},
{
"t": "Management",
"q": "Which command lists the files in the device storage?",
"o": [
"ls",
"dir",
"display files",
"show flash"
],
"a": [
1
],
"e": "dir dans la vue utilisateur (flash:/)."
},
{
"t": "Management",
"q": "Which command sets the system software used at the next startup?",
"o": [
"startup system-software",
"boot system",
"set image",
"upgrade next"
],
"a": [
0
],
"e": "startup system-software NOM.cc ; startup saved-configuration choisit le fichier de configuration."
},
{
"t": "Management",
"q": "Which protocol transfers files with no authentication over UDP 69?",
"o": [
"FTP",
"SFTP",
"TFTP",
"SCP"
],
"a": [
2
],
"e": "TFTP : simple, sans authentification, à réserver aux réseaux de confiance."
},
{
"t": "Management",
"q": "What is the default baud rate of the console port?",
"o": [
"4800",
"9600",
"19200",
"115200"
],
"a": [
1
],
"e": "9600 bit/s, 8 bits de données, pas de parité, 1 bit d'arrêt."
},
{
"t": "Management",
"q": "What is the default name of the saved configuration file on many Huawei devices?",
"o": [
"startup-config",
"vrpcfg.zip",
"config.txt",
"running.cfg"
],
"a": [
1
],
"e": "vrpcfg.zip par défaut ; on le vérifie avec display startup."
},
{
"t": "Management",
"q": "Which command shows the logs stored in the log buffer?",
"o": [
"display logbuffer",
"display logging",
"show log",
"display trapbuffer only"
],
"a": [
0
],
"e": "display logbuffer (display trapbuffer montre les alarmes)."
},
{
"t": "Management",
"q": "Which command enables the Telnet server on a Huawei device?",
"o": [
"telnet enable",
"telnet server enable",
"ip telnet",
"service telnet"
],
"a": [
1
],
"e": "telnet server enable (à éviter au profit de SSH en production)."
},
{
"t": "Management",
"q": "Which Huawei ping option sets the number of echo requests to send?",
"o": [
"-n",
"-c",
"-r",
"-t"
],
"a": [
1
],
"e": "ping -c 10 192.168.1.1 envoie 10 requêtes."
},
{
"t": "Management",
"q": "What is the default MTU of an Ethernet interface?",
"o": [
"1280",
"1492",
"1500",
"9216"
],
"a": [
2
],
"e": "1500 octets de charge utile."
},
{
"t": "Management",
"q": "Which SNMP message type is sent by an agent without being asked?",
"o": [
"Get",
"Set",
"Trap",
"GetNext"
],
"a": [
2
],
"e": "Le trap est une alerte spontanée de l'agent vers la station de supervision."
},
{
"t": "Management",
"q": "Which command enables the FTP server on a Huawei device?",
"o": [
"ftp server enable",
"ftp enable",
"service ftp",
"ip ftp server"
],
"a": [
0
],
"e": "ftp server enable."
},
{
"t": "Switching",
"q": "In MSTP, what do instances (MSTIs) allow?",
"o": [
"Mapping groups of VLANs to separate spanning trees",
"Encrypting BPDUs",
"Routing between VLANs",
"Aggregating links"
],
"a": [
0
],
"e": "Chaque instance a sa propre topologie, ce qui répartit la charge entre liens redondants."
},
{
"t": "Switching",
"q": "How is the STP root port chosen on a non-root switch?",
"o": [
"Highest root path cost",
"Lowest root path cost, then lowest sender bridge ID, then lowest sender port ID",
"Highest port number",
"Random"
],
"a": [
1
],
"e": "D'abord le plus petit coût vers la racine, puis les identifiants de pont et de port de l'émetteur."
},
{
"t": "Switching",
"q": "How many designated ports are there on each network segment in STP?",
"o": [
"None",
"One",
"Two",
"One per VLAN on access ports"
],
"a": [
1
],
"e": "Un seul port désigné par segment : celui qui offre le meilleur chemin vers la racine."
},
{
"t": "Switching",
"q": "What problems does a Layer 2 loop cause? (Choose all that apply)",
"o": [
"Broadcast storms",
"Unstable MAC address tables",
"Duplicate frames",
"Faster convergence"
],
"a": [
0,
1,
2
],
"e": "C'est ce que STP empêche en bloquant les ports redondants."
},
{
"t": "Switching",
"q": "What does root protection do on a designated port?",
"o": [
"Prevents a device behind that port from becoming the root bridge",
"Disables STP",
"Shuts down the port when a PC connects",
"Encrypts BPDUs"
],
"a": [
0
],
"e": "stp root-protection : si un BPDU supérieur arrive, le port passe en blocage."
},
{
"t": "Switching",
"q": "Which VLAN assignment methods exist on Huawei switches? (Choose all that apply)",
"o": [
"Port-based",
"MAC address-based",
"IP subnet-based",
"Protocol-based"
],
"a": [
0,
1,
2,
3
],
"e": "Le plus courant reste le VLAN par port."
},
{
"t": "Switching",
"q": "Which feature isolates ports of the same VLAN from each other at Layer 2?",
"o": [
"Port isolation",
"Port mirroring",
"Eth-Trunk",
"VLANIF"
],
"a": [
0
],
"e": "port-isolate enable : les ports isolés ne communiquent pas entre eux mais atteignent la passerelle."
},
{
"t": "Switching",
"q": "What is the main purpose of VLAN aggregation (super VLAN)?",
"o": [
"To save IP addresses",
"To increase bandwidth",
"To remove STP",
"To encrypt traffic"
],
"a": [
0
],
"e": "Plusieurs sous-VLAN partagent un même sous-réseau et une même passerelle."
},
{
"t": "Switching",
"q": "What do stacking technologies such as iStack and CSS do?",
"o": [
"Virtualize several switches into one logical device",
"Create wireless links",
"Translate addresses",
"Compress frames"
],
"a": [
0
],
"e": "Une seule configuration, une seule adresse de gestion, et des liens agrégés entre membres."
},
{
"t": "Switching",
"q": "Which MAC address table entry types exist? (Choose all that apply)",
"o": [
"Dynamic",
"Static",
"Blackhole",
"Floating"
],
"a": [
0,
1,
2
],
"e": "Les entrées blackhole rejettent les trames de ou vers une adresse MAC donnée."
},
{
"t": "Switching",
"q": "In LACP mode, what decides which member links are active when there are more than the maximum?",
"o": [
"Cable length",
"System priority and port priority (smaller is better)",
"Port speed only",
"Alphabetical order"
],
"a": [
1
],
"e": "La priorité système désigne le côté qui décide ; la priorité des ports choisit les liens actifs."
},
{
"t": "Switching",
"q": "How does an Eth-Trunk usually balance traffic?",
"o": [
"Per packet, round robin",
"Per flow, by hashing MAC or IP addresses",
"Only on the first link",
"Randomly"
],
"a": [
1
],
"e": "Le partage par flux évite les paquets déséquencés."
},
{
"t": "Switching",
"q": "Which STP feature keeps a root or alternate port from moving to forwarding when BPDUs stop arriving because of a link fault?",
"o": [
"Loop protection",
"BPDU protection",
"Edge port",
"Port security"
],
"a": [
0
],
"e": "stp loop-protection."
},
{
"t": "Switching",
"q": "Which BPDU type tells the root about a topology change in classic STP?",
"o": [
"Configuration BPDU",
"TCN BPDU",
"Hello BPDU",
"LSA"
],
"a": [
1
],
"e": "Le BPDU TCN remonte vers la racine, qui demande ensuite de vider les tables MAC plus vite."
},
{
"t": "Routing",
"q": "What is the destination of a default route?",
"o": [
"127.0.0.0/8",
"0.0.0.0/0",
"255.255.255.255/32",
"224.0.0.0/4"
],
"a": [
1
],
"e": "0.0.0.0/0 correspond à toutes les destinations, avec la plus faible priorité de correspondance."
},
{
"t": "Routing",
"q": "What happens when several routes to the same destination have the same preference and the same cost?",
"o": [
"Only the first is used",
"Traffic is load-balanced (ECMP)",
"All are deleted",
"The router reboots"
],
"a": [
1
],
"e": "Le partage de charge à coût égal utilise toutes ces routes."
},
{
"t": "Routing",
"q": "Which metric does RIP use?",
"o": [
"Bandwidth",
"Delay",
"Hop count",
"Cost"
],
"a": [
2
],
"e": "Le nombre de sauts ; 16 signifie destination inaccessible (maximum 15)."
},
{
"t": "Routing",
"q": "To which multicast address does RIPv2 send its updates?",
"o": [
"224.0.0.5",
"224.0.0.9",
"224.0.0.10",
"255.255.255.255"
],
"a": [
1
],
"e": "224.0.0.9 ; RIPv1 utilise la diffusion."
},
{
"t": "Routing",
"q": "What is the default RIP update interval?",
"o": [
"10 s",
"30 s",
"60 s",
"180 s"
],
"a": [
1
],
"e": "30 secondes."
},
{
"t": "Routing",
"q": "Which OSPF LSA type is generated by the DR on a broadcast network?",
"o": [
"Type 1",
"Type 2",
"Type 3",
"Type 5"
],
"a": [
1
],
"e": "Type 1 : routeur ; type 2 : réseau (DR) ; type 3 : résumé (ABR) ; type 5 : externe (ASBR)."
},
{
"t": "Routing",
"q": "Which OSPF LSA type carries external routes imported by an ASBR?",
"o": [
"Type 1",
"Type 2",
"Type 3",
"Type 5"
],
"a": [
3
],
"e": "Type 5, diffusé dans tout le domaine sauf les aires stub."
},
{
"t": "Routing",
"q": "What is an OSPF ABR?",
"o": [
"A router that imports external routes",
"A router that connects area 0 to other areas",
"A router with only one interface",
"The DR of area 0"
],
"a": [
1
],
"e": "L'ABR relie l'aire 0 aux autres aires ; l'ASBR importe des routes externes."
},
{
"t": "Routing",
"q": "Which parameters must match for two routers to become OSPF neighbors? (Choose all that apply)",
"o": [
"Area ID",
"Hello and Dead intervals",
"Authentication settings",
"Router ID"
],
"a": [
0,
1,
2
],
"e": "Le Router ID, au contraire, doit être différent sur chaque routeur."
},
{
"t": "Routing",
"q": "In which OSPF neighbor state does the DR election take place?",
"o": [
"Init",
"2-Way",
"ExStart",
"Full"
],
"a": [
1
],
"e": "Après l'état 2-Way, chaque routeur voit les autres et l'élection peut avoir lieu."
},
{
"t": "Routing",
"q": "Which algorithm does OSPF use to compute routes?",
"o": [
"Bellman-Ford",
"Dijkstra (SPF)",
"DUAL",
"Path vector"
],
"a": [
1
],
"e": "L'algorithme de Dijkstra calcule l'arbre des plus courts chemins."
},
{
"t": "Routing",
"q": "Which OSPF network types exist? (Choose all that apply)",
"o": [
"Broadcast",
"P2P",
"NBMA",
"P2MP"
],
"a": [
0,
1,
2,
3
],
"e": "Ethernet est de type broadcast par défaut ; PPP est de type P2P."
},
{
"t": "Routing",
"q": "Is a DR elected on an OSPF point-to-point network?",
"o": [
"Yes, always",
"No",
"Only in area 0",
"Only with priority 255"
],
"a": [
1
],
"e": "Non : sur P2P les deux voisins passent directement à Full."
},
{
"t": "Routing",
"q": "Which statement about BGP is correct?",
"o": [
"It is an IGP that uses UDP 520",
"It is a path vector EGP that uses TCP 179",
"It is a link state protocol",
"It uses multicast 224.0.0.5"
],
"a": [
1
],
"e": "BGP relie les systèmes autonomes et s'appuie sur TCP 179."
},
{
"t": "Routing",
"q": "What does a static route to NULL0 do?",
"o": [
"Sends traffic to the default gateway",
"Silently discards matching traffic",
"Loops traffic back",
"Encrypts traffic"
],
"a": [
1
],
"e": "Route « trou noir » : utile pour éviter les boucles avec les routes agrégées."
},
{
"t": "Routing",
"q": "What does the silent-interface command do in OSPF?",
"o": [
"Disables the interface",
"Stops sending and receiving OSPF packets on the interface while still advertising its network",
"Changes the cost to 0",
"Removes the area"
],
"a": [
1
],
"e": "Idéal sur les interfaces côté utilisateurs : le réseau est annoncé sans y chercher de voisins."
},
{
"t": "Routing",
"q": "What is the default VRRP advertisement interval?",
"o": [
"1 s",
"3 s",
"10 s",
"30 s"
],
"a": [
0
],
"e": "Le Master envoie une annonce par seconde."
},
{
"t": "Routing",
"q": "What is route recursion for a static route?",
"o": [
"Using another route to reach a next hop that is not directly connected",
"Deleting a route automatically",
"Advertising a route to OSPF",
"Summarizing routes"
],
"a": [
0
],
"e": "Le routeur cherche dans sa table comment atteindre le saut suivant indirect."
},
{
"t": "Routing",
"q": "Which OSPF authentication is more secure?",
"o": [
"Simple (plain text) authentication",
"Cryptographic authentication such as MD5 or HMAC-SHA256",
"No authentication",
"Authentication by Router ID"
],
"a": [
1
],
"e": "Le mot de passe simple passe en clair dans les paquets."
},
{
"t": "Routing",
"q": "Which command shows only the OSPF routes in the routing table?",
"o": [
"display ip routing-table protocol ospf",
"display ospf routes only",
"display route ospf",
"show ip route ospf"
],
"a": [
0
],
"e": "display ip routing-table protocol ospf."
},
{
"t": "Services",
"q": "When does a DHCP client first try to renew its lease (T1)?",
"o": [
"At 25% of the lease",
"At 50% of the lease",
"At 87.5% of the lease",
"At 100% of the lease"
],
"a": [
1
],
"e": "T1 = 50 % (renouvellement auprès du même serveur) ; T2 = 87,5 % (diffusion à tout serveur)."
},
{
"t": "Services",
"q": "Which DHCP option is often used to tell Fit APs the address of the AC?",
"o": [
"Option 3",
"Option 6",
"Option 43",
"Option 82"
],
"a": [
2
],
"e": "L'option 43 ; l'option 3 donne la passerelle et l'option 6 les serveurs DNS."
},
{
"t": "Services",
"q": "Why is NAT ALG needed for protocols such as FTP?",
"o": [
"They carry IP addresses or ports inside the payload",
"They use UDP",
"They are encrypted",
"They use IPv6 only"
],
"a": [
0
],
"e": "L'ALG corrige aussi les adresses écrites dans les données de l'application."
},
{
"t": "Services",
"q": "Which keyword makes dynamic NAT translate addresses only, without ports?",
"o": [
"no-pat",
"easy-ip",
"static",
"port-only"
],
"a": [
0
],
"e": "nat outbound 2000 address-group 1 no-pat."
},
{
"t": "Services",
"q": "Which port does DNS mainly use for queries?",
"o": [
"UDP 53",
"TCP 25",
"UDP 67",
"TCP 110"
],
"a": [
0
],
"e": "UDP 53 pour les requêtes ; TCP 53 pour les grosses réponses et les transferts de zone."
},
{
"t": "Services",
"q": "What does an ACL time range allow?",
"o": [
"Rules that are active only at set times",
"Faster matching",
"Logging only",
"Encryption at night"
],
"a": [
0
],
"e": "time-range, puis rule … time-range NOM."
},
{
"t": "Services",
"q": "How many bits is the DSCP field used by DiffServ QoS?",
"o": [
"3",
"6",
"8",
"12"
],
"a": [
1
],
"e": "6 bits, soit 64 valeurs ; EF (46) est réservé à la voix."
},
{
"t": "Services",
"q": "What is the difference between traffic policing and traffic shaping?",
"o": [
"Policing drops or marks excess traffic; shaping buffers it",
"They are the same",
"Shaping drops traffic; policing buffers it",
"Policing works only on Wi-Fi"
],
"a": [
0
],
"e": "La mise en forme lisse le débit au prix d'un délai ; la limitation coupe net."
},
{
"t": "Services",
"q": "Which NAT type maps one private address to one public address permanently?",
"o": [
"Static NAT",
"Easy IP",
"NAPT",
"NAT Server only"
],
"a": [
0
],
"e": "nat static global X inside Y."
},
{
"t": "Services",
"q": "Which DSCP value is usually given to voice traffic?",
"o": [
"0 (BE)",
"26 (AF31)",
"46 (EF)",
"48 (CS6)"
],
"a": [
2
],
"e": "EF, 46, pour un faible délai et une faible gigue."
},
{
"t": "WLAN",
"q": "Which encryption does WPA2 use?",
"o": [
"WEP",
"TKIP only",
"AES-CCMP",
"DES"
],
"a": [
2
],
"e": "AES-CCMP. WEP est cassé et ne doit plus être utilisé."
},
{
"t": "WLAN",
"q": "In which bands can 802.11n (Wi-Fi 4) operate?",
"o": [
"2.4 GHz only",
"5 GHz only",
"Both 2.4 GHz and 5 GHz",
"60 GHz"
],
"a": [
2
],
"e": "802.11n fonctionne dans les deux bandes."
},
{
"t": "WLAN",
"q": "How can a Fit AP discover the AC? (Choose all that apply)",
"o": [
"Static AC address",
"DHCP Option 43",
"DNS",
"Broadcast on the local network"
],
"a": [
0,
1,
2,
3
],
"e": "Ces quatre méthodes existent ; l'option 43 est la plus utilisée quand l'AC est dans un autre réseau."
},
{
"t": "WLAN",
"q": "What is Wi-Fi roaming?",
"o": [
"Changing the SSID",
"A client moving from one AP to another while keeping its connection",
"Switching from Wi-Fi to 4G",
"Reducing transmit power"
],
"a": [
1
],
"e": "Le client garde son adresse IP et ses sessions en changeant de borne."
},
{
"t": "WLAN",
"q": "Which frames advertise an SSID?",
"o": [
"Beacon frames",
"ACK frames",
"RTS frames",
"Data frames"
],
"a": [
0
],
"e": "Les balises (beacons) sont émises régulièrement par la borne ; un SSID masqué n'y figure pas."
},
{
"t": "WLAN",
"q": "Which technologies are features of Wi-Fi 6? (Choose all that apply)",
"o": [
"OFDMA",
"MU-MIMO",
"1024-QAM",
"WEP"
],
"a": [
0,
1,
2
],
"e": "Elles améliorent l'efficacité quand beaucoup d'appareils sont connectés."
},
{
"t": "WLAN",
"q": "How are APs usually powered through their network cable?",
"o": [
"PoE (802.3af/at)",
"USB",
"Solar panels",
"Fiber"
],
"a": [
0
],
"e": "Un commutateur PoE alimente la borne par le câble Ethernet."
},
{
"t": "WLAN",
"q": "What does channel bonding (40 MHz) do?",
"o": [
"Combines two 20 MHz channels to increase throughput",
"Reduces interference to zero",
"Encrypts frames",
"Extends range"
],
"a": [
0
],
"e": "Plus de débit, mais moins de canaux libres, surtout en 2,4 GHz."
},
{
"t": "WLAN",
"q": "True or false: hiding the SSID is a strong security measure.",
"o": [
"True",
"False"
],
"a": [
1
],
"e": "Faux : le SSID reste visible dans d'autres trames. La sécurité vient du chiffrement (WPA2, WPA3)."
},
{
"t": "WLAN",
"q": "Why is WEP no longer used?",
"o": [
"It is too slow",
"Its encryption can be broken in minutes",
"It works only in 5 GHz",
"It needs an AC"
],
"a": [
1
],
"e": "WEP est cassé depuis longtemps ; utilisez WPA2 ou WPA3."
},
{
"t": "IPv6",
"q": "How does an IPv6 host check that its address is unique?",
"o": [
"Gratuitous ARP",
"Duplicate Address Detection (DAD) with Neighbor Solicitation",
"DHCP Decline only",
"ICMP Echo"
],
"a": [
1
],
"e": "Le DAD envoie un NS vers l'adresse multicast du nœud sollicité ; sans réponse, l'adresse est libre."
},
{
"t": "IPv6",
"q": "Which prefix is used for solicited-node multicast addresses?",
"o": [
"FF02::1:FF00:0/104",
"FF02::2/128",
"FE80::/64",
"FF05::/16"
],
"a": [
0
],
"e": "FF02::1:FF suivi des 24 derniers bits de l'adresse."
},
{
"t": "IPv6",
"q": "Which IPv6 multicast address reaches all routers on a link?",
"o": [
"FF02::1",
"FF02::2",
"FF02::5",
"FF02::9"
],
"a": [
1
],
"e": "FF02::1 = tous les nœuds ; FF02::2 = tous les routeurs."
},
{
"t": "IPv6",
"q": "Which prefix is used for IPv6 unique local addresses?",
"o": [
"FC00::/7",
"FE80::/10",
"2001:DB8::/32",
"::FFFF:0:0/96"
],
"a": [
0
],
"e": "FC00::/7 (en pratique FD00::/8), l'équivalent des adresses privées."
},
{
"t": "IPv6",
"q": "Which RA flag tells hosts to get their address from a DHCPv6 server (stateful)?",
"o": [
"A flag",
"M flag",
"O flag",
"L flag"
],
"a": [
1
],
"e": "M (Managed) : adresse par DHCPv6. O (Other) : autres paramètres par DHCPv6."
},
{
"t": "IPv6",
"q": "How long is the IPv6 basic header?",
"o": [
"20 bytes",
"32 bytes",
"40 bytes",
"60 bytes"
],
"a": [
2
],
"e": "40 octets fixes ; les options passent dans des en-têtes d'extension."
},
{
"t": "IPv6",
"q": "Which IPv6 header field replaces the IPv4 TTL?",
"o": [
"Flow Label",
"Hop Limit",
"Traffic Class",
"Next Header"
],
"a": [
1
],
"e": "Hop Limit."
},
{
"t": "IPv6",
"q": "Which OSPF version supports IPv6?",
"o": [
"OSPFv1",
"OSPFv2",
"OSPFv3",
"OSPFv6"
],
"a": [
2
],
"e": "OSPFv3."
},
{
"t": "IPv6",
"q": "Which command adds an IPv6 static route on a Huawei device?",
"o": [
"ipv6 route-static 2001:DB8:2:: 64 2001:DB8:1::2",
"ip route-static ipv6 2001:DB8:2::/64",
"route ipv6 2001:DB8:2::/64",
"ipv6 route 2001:DB8:2::/64"
],
"a": [
0
],
"e": "ipv6 route-static préfixe longueur saut-suivant."
},
{
"t": "IPv6",
"q": "Which IPv6 header field identifies the next header (for example TCP or an extension header)?",
"o": [
"Next Header",
"Payload Length",
"Flow Label",
"Version"
],
"a": [
0
],
"e": "Next Header joue le rôle du champ Protocol d'IPv4."
},
{
"t": "Fundamentals",
"q": "What is a collision domain on a switch?",
"o": [
"The whole switch",
"Each switch port",
"Each VLAN",
"The whole LAN"
],
"a": [
1
],
"e": "Chaque port de commutateur forme son propre domaine de collision."
},
{
"t": "Fundamentals",
"q": "Which access method is used on half-duplex Ethernet?",
"o": [
"CSMA/CA",
"CSMA/CD",
"Token passing",
"TDMA"
],
"a": [
1
],
"e": "CSMA/CD ; le Wi-Fi utilise CSMA/CA."
},
{
"t": "Fundamentals",
"q": "What is the maximum length of a twisted-pair Ethernet segment?",
"o": [
"50 m",
"100 m",
"185 m",
"500 m"
],
"a": [
1
],
"e": "100 mètres pour la paire torsadée (catégorie 5e, 6…)."
},
{
"t": "Fundamentals",
"q": "Which fiber type is used for longer distances?",
"o": [
"Multimode",
"Single-mode",
"Coaxial",
"Twisted pair"
],
"a": [
1
],
"e": "La fibre monomode porte sur des dizaines de kilomètres."
},
{
"t": "Fundamentals",
"q": "What does TCP use for flow control?",
"o": [
"The TTL",
"The window size",
"The checksum only",
"The urgent pointer"
],
"a": [
1
],
"e": "Le récepteur annonce combien d'octets il peut encore recevoir."
},
{
"t": "Fundamentals",
"q": "Which flag starts the closing of a TCP connection?",
"o": [
"SYN",
"RST",
"FIN",
"PSH"
],
"a": [
2
],
"e": "La fermeture normale se fait en quatre échanges avec FIN et ACK ; RST coupe brutalement."
},
{
"t": "Fundamentals",
"q": "What is the range of well-known ports?",
"o": [
"0 to 1023",
"1024 to 49151",
"49152 to 65535",
"0 to 65535"
],
"a": [
0
],
"e": "0 à 1023 ; 1024 à 49151 sont les ports enregistrés."
},
{
"t": "Fundamentals",
"q": "What does DNS do?",
"o": [
"Assigns IP addresses",
"Resolves names to IP addresses",
"Routes packets",
"Encrypts web traffic"
],
"a": [
1
],
"e": "Par exemple, www.huawei.com est traduit en adresse IP."
},
{
"t": "Fundamentals",
"q": "What is encapsulation?",
"o": [
"Removing headers at the receiver",
"Adding a header (and trailer) at each layer when sending",
"Encrypting data",
"Compressing data"
],
"a": [
1
],
"e": "L'émetteur encapsule de la couche 7 à la couche 1 ; le récepteur désencapsule."
},
{
"t": "Fundamentals",
"q": "What can a duplex mismatch between two connected ports cause?",
"o": [
"Late collisions and poor performance",
"Faster links",
"A new VLAN",
"STP root changes"
],
"a": [
0
],
"e": "Un côté en half-duplex et l'autre en full-duplex provoque collisions tardives et erreurs."
},
{
"t": "Troubleshooting",
"q": "PC1 (VLAN 10) cannot ping its gateway 192.168.10.254 on a Huawei Layer 3 switch. On the access switch the uplink is: port link-type trunk / port trunk allow-pass vlan 20. What is the fault?",
"o": [
"VLAN 10 is not allowed on the trunk",
"The gateway must be .1",
"The access port must be hybrid",
"STP is blocking all ports"
],
"a": [
0
],
"e": "Le trunk ne laisse passer que le VLAN 20 : ajoutez port trunk allow-pass vlan 10."
},
{
"t": "Troubleshooting",
"q": "Interface Vlanif20 stays in the down state on SW1 although it has an IP address. What is the most likely cause?",
"o": [
"No active port belongs to VLAN 20 on SW1",
"The IP address is private",
"OSPF is not configured",
"DHCP is disabled"
],
"a": [
0
],
"e": "Une Vlanif ne monte que si au moins un port actif (access ou trunk autorisant le VLAN) appartient au VLAN."
},
{
"t": "Troubleshooting",
"q": "A router sub-interface has dot1q termination vid 10 and the correct IP address, but PCs in VLAN 10 cannot reach it. Which command is probably missing?",
"o": [
"arp broadcast enable",
"undo shutdown on the PC",
"stp edged-port enable",
"ip routing"
],
"a": [
0
],
"e": "Sans arp broadcast enable, la sous-interface ne répond pas aux requêtes ARP diffusées."
},
{
"t": "Troubleshooting",
"q": "R1 can ping R2's interface 10.1.12.2, but PC1 behind R1 cannot ping PC2 behind R2. R1 has a static route to PC2's network. What is the most likely missing piece?",
"o": [
"A return route on R2 toward PC1's network",
"A route on R1 toward 10.1.12.0/24",
"An ACL permitting ICMP",
"A VLAN on R1"
],
"a": [
0
],
"e": "Le trafic doit être routé dans les deux sens : R2 doit savoir joindre le réseau de PC1."
},
{
"t": "Troubleshooting",
"q": "display ospf peer brief shows the neighbor in the 2-Way state on an Ethernet segment with four routers. Both are DROther. What does this mean?",
"o": [
"It is normal: DROthers stay in 2-Way with each other",
"Authentication is wrong",
"The areas are different",
"The MTU is wrong"
],
"a": [
0
],
"e": "Sur un réseau broadcast, deux DROther restent en 2-Way ; ils sont Full avec le DR et le BDR."
},
{
"t": "Troubleshooting",
"q": "Two routers never see each other in display ospf peer. R1 has ospf timer hello 10 and R2 has ospf timer hello 5 on the link. What is the fix?",
"o": [
"Set the same Hello (and Dead) interval on both sides",
"Change the Router IDs",
"Use area 1",
"Restart the routers"
],
"a": [
0
],
"e": "Les intervalles Hello et Dead doivent être identiques pour former un voisinage."
},
{
"t": "Troubleshooting",
"q": "After changing the OSPF Router ID with ospf 1 router-id 9.9.9.9, display ospf brief still shows the old Router ID. Why?",
"o": [
"The new Router ID takes effect only after reset ospf process",
"The command is wrong",
"Router IDs cannot be changed",
"OSPF must be disabled first with undo ospf"
],
"a": [
0
],
"e": "Il faut reset ospf process (ou redémarrer) pour appliquer le nouveau Router ID."
},
{
"t": "Troubleshooting",
"q": "Internal users cannot browse the Internet. R1 has nat outbound 2000 on GE0/0/2 (Internet side) and ACL 2000 permits 192.168.0.0 0.0.255.255. display ip routing-table shows no 0.0.0.0/0 route. What is the fault?",
"o": [
"The default route toward the ISP is missing",
"Easy IP needs an address group",
"The ACL must be advanced",
"NAT must be on the LAN interface"
],
"a": [
0
],
"e": "Sans route par défaut, les paquets vers Internet ne sortent pas : ip route-static 0.0.0.0 0 <passerelle du FAI>."
},
{
"t": "Troubleshooting",
"q": "nat outbound 2000 is configured on the LAN interface GE0/0/1 instead of the Internet interface GE0/0/2. What happens?",
"o": [
"Internet traffic is not translated, so users cannot reach the Internet",
"Everything works",
"Only DNS fails",
"The router reboots"
],
"a": [
0
],
"e": "La NAT sortante se place sur l'interface de sortie vers Internet."
},
{
"t": "Troubleshooting",
"q": "PCs in VLAN 30 get no address. The DHCP server 10.1.1.10 is in another network. Vlanif30 has dhcp select relay and dhcp relay server-ip 10.1.1.10. The server has no route to 192.168.30.0/24. What is the fault?",
"o": [
"The server cannot send its replies back to the relay",
"The relay needs dhcp select global",
"PCs need a static IP",
"DHCP uses TCP"
],
"a": [
0
],
"e": "Le serveur répond à l'adresse du relais (la Vlanif30) : il lui faut une route de retour vers 192.168.30.0/24."
},
{
"t": "Troubleshooting",
"q": "DHCP clients on a switch get addresses from a wrong network. A user has connected a home router to the LAN. Which feature prevents this?",
"o": [
"DHCP snooping with a trusted uplink port",
"Port mirroring",
"LLDP",
"Eth-Trunk"
],
"a": [
0
],
"e": "Avec DHCP snooping, seules les réponses DHCP reçues sur les ports trusted sont acceptées."
},
{
"t": "Troubleshooting",
"q": "An Ethernet loop has been created between two access switches and the network is saturated. display stp shows STP disabled globally. What should be done first?",
"o": [
"Enable STP (or RSTP/MSTP) on the switches",
"Add more VLANs",
"Disable all trunks",
"Increase MAC aging time"
],
"a": [
0
],
"e": "Sans spanning tree, une boucle provoque une tempête de diffusion. Activez STP (stp enable, puis le mode voulu)."
},
{
"t": "Troubleshooting",
"q": "An edge port configured with stp edged-port enable went into the error-down state after a user plugged in a small switch. Which feature caused this?",
"o": [
"BPDU protection",
"Root protection",
"Loop protection",
"Port isolation"
],
"a": [
0
],
"e": "La protection BPDU coupe un port de bordure qui reçoit un BPDU. Il faut ensuite le réactiver (shutdown / undo shutdown ou récupération automatique)."
},
{
"t": "Troubleshooting",
"q": "MSTP is configured on three switches, but traffic for VLAN 30 does not follow instance 2. One switch shows region name rg1, the others RG1. What is the problem?",
"o": [
"The region names differ (case-sensitive), so the switches are in different regions",
"The revision level must be 0",
"Instance 2 cannot carry VLAN 30",
"MSTP needs a router"
],
"a": [
0
],
"e": "Nom de région, niveau de révision et table VLAN-instance doivent être identiques ; le nom tient compte des majuscules."
},
{
"t": "Troubleshooting",
"q": "After configuring the MSTP region, display stp region-configuration still shows no instances. Which command was forgotten?",
"o": [
"active region-configuration",
"stp enable",
"save",
"stp instance 1 root primary"
],
"a": [
0
],
"e": "La configuration de région ne s'applique qu'après active region-configuration."
},
{
"t": "Troubleshooting",
"q": "VRRP: both SW1 and SW2 show the Master state for group 10. What is a likely cause?",
"o": [
"The VRRP advertisements do not reach the other switch (VLAN not carried between them)",
"Both have priority 100",
"Preemption is enabled",
"The virtual IP is .254"
],
"a": [
0
],
"e": "Si les annonces VRRP ne passent pas (VLAN absent du lien entre les deux), chacun se croit seul et devient Master."
},
{
"t": "Troubleshooting",
"q": "VRRP group 10: SW1 has priority 120 and tracks its uplink with reduced 10; SW2 has priority 115 and vrrp vrid 10 preempt-mode disable. SW1's uplink fails. Which switch is Master?",
"o": [
"SW1 stays Master, because SW2 cannot preempt",
"SW2 becomes Master immediately",
"Both become Master",
"Neither: the group goes down"
],
"a": [
0
],
"e": "La priorité de SW1 tombe à 110, sous celle de SW2 (115), mais SW2 a la préemption désactivée : il ne prend pas la main tant que SW1 reste en vie. La préemption est active par défaut ; ici elle a été désactivée."
},
{
"t": "Troubleshooting",
"q": "An Eth-Trunk in LACP mode stays down. On SW1 it is mode lacp, on SW2 mode manual. What is the fault?",
"o": [
"The working modes differ on the two ends",
"The members are in VLAN 1",
"LACP needs 4 links",
"The trunk needs an IP address"
],
"a": [
0
],
"e": "Les deux extrémités doivent utiliser le même mode (LACP des deux côtés)."
},
{
"t": "Troubleshooting",
"q": "A port cannot be added to Eth-Trunk 1: the switch reports a configuration conflict. What should you do?",
"o": [
"Remove the existing configuration (VLAN, port type…) from the member port first",
"Reboot the switch",
"Use a different VLAN",
"Enable STP on the port"
],
"a": [
0
],
"e": "Un port membre ne doit garder aucune configuration propre avant d'être ajouté."
},
{
"t": "Troubleshooting",
"q": "An advanced ACL 3000 with only rule 5 deny ip source 192.168.30.0 0.0.0.255 destination 192.168.10.0 0.0.0.255 is applied with traffic-filter inbound on Vlanif30. VLAN 30 users can still reach the Internet. Is this expected?",
"o": [
"Yes: with traffic-filter, packets that match no rule are permitted",
"No: the implicit rule denies everything",
"No: ACL 3000 cannot be used on a Vlanif",
"Yes, because ICMP is never filtered"
],
"a": [
0
],
"e": "Avec traffic-filter, ce qui ne correspond à aucune règle passe. Seul le trafic vers 192.168.10.0/24 est bloqué."
},
{
"t": "Troubleshooting",
"q": "SSH to a router fails although stelnet server enable and a local user exist. The VTY lines have authentication-mode password. What should be changed?",
"o": [
"Set authentication-mode aaa on the VTY lines",
"Enable telnet server",
"Use port 23",
"Disable the RSA keys"
],
"a": [
0
],
"e": "Pour authentifier les utilisateurs locaux AAA en SSH, les lignes VTY doivent être en authentication-mode aaa (et protocol inbound ssh ou all)."
},
{
"t": "Troubleshooting",
"q": "A Fit AP shows the fault state in display ap all and never goes online. The AC uses ap auth-mode mac-auth. What should be checked first?",
"o": [
"That the AP MAC address is added on the AC and the AP can reach the AC (management VLAN, CAPWAP source, DHCP)",
"The SSID name",
"The WPA2 password",
"The radio channel"
],
"a": [
0
],
"e": "Une borne non autorisée ou qui n'atteint pas l'AC (VLAN de gestion, adresse IP, source CAPWAP) ne passe pas en état normal."
},
{
"t": "Troubleshooting",
"q": "IPv6 hosts on R1's LAN only have link-local addresses although R1's interface has 2001:DB8:1::1/64. What is missing?",
"o": [
"undo ipv6 nd ra halt on the LAN interface",
"ipv6 route-static",
"OSPFv3",
"A DHCPv4 server"
],
"a": [
0
],
"e": "Les RA sont désactivées par défaut sur les interfaces Huawei : sans elles, pas de SLAAC."
},
{
"t": "Troubleshooting",
"q": "OSPF routes from area 1 do not appear in area 2. Area 2's ABR is connected only to area 1. What is the problem?",
"o": [
"Area 2 is not connected to the backbone area 0",
"Area 2 must be a stub area",
"OSPF cannot have three areas",
"The Router IDs are too high"
],
"a": [
0
],
"e": "Toute aire doit toucher l'aire 0 (sinon un lien virtuel est nécessaire)."
},
{
"t": "Troubleshooting",
"q": "Neighbors in area 1 do not come up after stub was added on the ABR only. What is the fix?",
"o": [
"Configure stub on all routers in area 1",
"Remove the backbone area",
"Use stub no-summary on all routers",
"Change the Hello interval"
],
"a": [
0
],
"e": "Le type d'aire est vérifié dans les Hello : tous les routeurs de l'aire doivent avoir stub (no-summary seulement sur l'ABR)."
},
{
"t": "Troubleshooting",
"q": "A static route ip route-static 10.0.0.0 8 192.168.99.2 does not appear in the routing table. What is the most likely reason?",
"o": [
"The next hop 192.168.99.2 is not reachable",
"Static routes are hidden by default",
"The mask is invalid",
"OSPF has a lower preference"
],
"a": [
0
],
"e": "Une route statique n'est installée que si son saut suivant est joignable par une autre route (souvent directe)."
},
{
"t": "Troubleshooting",
"q": "A PC has IP 192.168.1.50/24 and gateway 192.168.2.1. It can reach local hosts but not other networks. What is wrong?",
"o": [
"The gateway is not in the PC's subnet",
"The mask is too large",
"DNS is missing",
"The switch port is a trunk"
],
"a": [
0
],
"e": "La passerelle doit être dans le même sous-réseau que le PC, par exemple 192.168.1.254."
},
{
"t": "Troubleshooting",
"q": "Two PCs in the same VLAN cannot ping each other, but both reach the gateway. Both ports have port-isolate enable. Why?",
"o": [
"Port isolation blocks Layer 2 traffic between isolated ports",
"The gateway is down",
"STP is blocking",
"VLAN 1 is used"
],
"a": [
0
],
"e": "Les ports isolés d'un même groupe ne communiquent pas entre eux, seulement avec les ports non isolés comme le lien montant."
},
{
"t": "Troubleshooting",
"q": "After a reboot, a switch lost all its configuration. What was most likely forgotten?",
"o": [
"save",
"display current-configuration",
"return",
"undo shutdown"
],
"a": [
0
],
"e": "Sans save, la configuration en cours est perdue au redémarrage."
},
{
"t": "Troubleshooting",
"q": "BGP peers stay in the Active state. What is a common cause?",
"o": [
"The TCP session on port 179 cannot be established (wrong peer address, no route, or wrong AS number)",
"OSPF is not running",
"The network command is missing",
"The peers are in the same VLAN"
],
"a": [
0
],
"e": "Active signifie que la connexion TCP 179 échoue : vérifiez l'adresse du voisin, sa joignabilité et le numéro d'AS."
},
{
"t": "Routing",
"q": "Which OSPF area type blocks Type 5 LSAs but allows a local ASBR to inject external routes as Type 7?",
"o": [
"Stub",
"Totally stub",
"NSSA",
"Backbone"
],
"a": [
2
],
"e": "La NSSA accepte un ASBR local : ses routes externes circulent en LSA 7, que l'ABR convertit en LSA 5."
},
{
"t": "Routing",
"q": "What does a totally stub area receive from its ABR?",
"o": [
"Only a default route (Type 3)",
"All Type 3 and Type 5 LSAs",
"Only Type 5 LSAs",
"Nothing"
],
"a": [
0
],
"e": "stub no-summary sur l'ABR : ni LSA 3 détaillées, ni LSA 4 et 5, seulement une route par défaut."
},
{
"t": "Routing",
"q": "Which LSA type does an ABR use to tell other areas how to reach an ASBR?",
"o": [
"Type 2",
"Type 3",
"Type 4",
"Type 7"
],
"a": [
2
],
"e": "LSA 4 (ASBR Summary)."
},
{
"t": "Routing",
"q": "Where is the abr-summary command configured?",
"o": [
"In the area view on the ABR",
"On every interface",
"In the BGP view",
"On the ASBR only"
],
"a": [
0
],
"e": "abr-summary agrège les routes d'une aire avant de les annoncer aux autres aires."
},
{
"t": "Routing",
"q": "What is the purpose of an OSPF virtual link?",
"o": [
"To connect a non-backbone area to area 0 through a transit area",
"To encrypt OSPF packets",
"To connect two AS",
"To replace the DR"
],
"a": [
0
],
"e": "Le lien virtuel traverse une aire de transit pour relier une aire isolée à l'aire 0."
},
{
"t": "Routing",
"q": "Which command imports static routes into OSPF only for prefixes listed in ip-prefix P1?",
"o": [
"import-route static route-policy RP (with RP matching ip-prefix P1)",
"import-route static ip-prefix P1",
"network static P1",
"redistribute static P1"
],
"a": [
0
],
"e": "La route-policy appelle l'ip-prefix avec if-match ip-prefix P1."
},
{
"t": "Routing",
"q": "What happens to routes that match no node of a route-policy?",
"o": [
"They are denied",
"They are permitted",
"They get cost 0",
"They are summarized"
],
"a": [
0
],
"e": "Une route-policy se termine par un refus implicite."
},
{
"t": "Routing",
"q": "Which ip-prefix matches 10.1.0.0/16 and all longer prefixes inside it up to /24?",
"o": [
"ip ip-prefix P index 10 permit 10.1.0.0 16 greater-equal 16 less-equal 24",
"ip ip-prefix P index 10 permit 10.1.0.0 24",
"ip ip-prefix P index 10 deny 10.1.0.0 16",
"ip ip-prefix P index 10 permit 0.0.0.0 0 less-equal 32"
],
"a": [
0
],
"e": "greater-equal et less-equal fixent la plage de longueurs de masque acceptées."
},
{
"t": "Routing",
"q": "Which BGP state means the session is up and routes can be exchanged?",
"o": [
"Idle",
"Active",
"OpenConfirm",
"Established"
],
"a": [
3
],
"e": "Idle, Connect, Active, OpenSent, OpenConfirm, Established."
},
{
"t": "Routing",
"q": "Which statement about IBGP is correct?",
"o": [
"Routes learned from an IBGP peer are not advertised to other IBGP peers (split horizon), so a full mesh or route reflectors are needed",
"IBGP is used between different AS",
"IBGP uses UDP",
"IBGP peers must be directly connected"
],
"a": [
0
],
"e": "Règle de l'horizon partagé IBGP : maillage complet ou réflecteurs de routes."
},
{
"t": "Routing",
"q": "Which BGP attribute is used first by default (on Huawei) when comparing routes, before AS_PATH length?",
"o": [
"Preferred value and Local_Pref (higher is better)",
"MED",
"Origin",
"Router ID"
],
"a": [
0
],
"e": "Ordre simplifié : valeur préférée, Local_Pref, routes locales, AS_PATH le plus court, Origin, MED, EBGP avant IBGP, coût IGP, Router ID."
},
{
"t": "Routing",
"q": "Which feature quickly detects a link failure (in milliseconds) to speed up OSPF, static routes or VRRP?",
"o": [
"BFD",
"LLDP",
"SNMP",
"NTP"
],
"a": [
0
],
"e": "BFD détecte la panne bien plus vite que les Hello des protocoles."
},
{
"t": "Switching",
"q": "In MSTP, which instance always exists and carries the VLANs not mapped elsewhere?",
"o": [
"Instance 0 (CIST/IST)",
"Instance 1",
"Instance 4094",
"Instance 16"
],
"a": [
0
],
"e": "Les VLAN non associés restent dans l'instance 0."
},
{
"t": "Switching",
"q": "Which elements must be identical for MSTP switches to be in the same region? (Choose all that apply)",
"o": [
"Region name",
"Revision level",
"VLAN-to-instance mapping",
"Bridge priority"
],
"a": [
0,
1,
2
],
"e": "La priorité de pont peut différer ; elle sert à élire la racine de chaque instance."
},
{
"t": "Switching",
"q": "Which command sets SW1 as the root of MSTP instance 2?",
"o": [
"stp instance 2 root primary",
"stp root primary instance 2",
"spanning-tree mst 2 root primary",
"stp priority 2"
],
"a": [
0
],
"e": "stp instance 2 root primary (ou stp instance 2 priority 0)."
},
{
"t": "Switching",
"q": "What is QinQ used for?",
"o": [
"Adding a second (outer) VLAN tag to carry customer VLANs across a provider network",
"Encrypting VLANs",
"Aggregating links",
"Routing between VLANs"
],
"a": [
0
],
"e": "QinQ (802.1ad) empile deux étiquettes : celle du client et celle de l'opérateur."
},
{
"t": "Switching",
"q": "What does VLANIF-based routing require for the VLANIF to be up?",
"o": [
"At least one up port in that VLAN",
"An OSPF process",
"A DHCP pool",
"A loopback address"
],
"a": [
0
],
"e": "Voir aussi le dépannage : une Vlanif sans port actif dans le VLAN reste down."
},
{
"t": "Services",
"q": "What does DHCP option 82 add?",
"o": [
"Relay agent information (circuit and remote ID)",
"The default gateway",
"The DNS server",
"The AC address"
],
"a": [
0
],
"e": "L'option 82 est ajoutée par le relais ou le commutateur pour identifier le port du client."
},
{
"t": "Services",
"q": "Which NAT feature allows inside hosts to reach an inside server using its public address?",
"o": [
"NAT hairpin (loopback NAT)",
"Easy IP",
"NAT ALG",
"Static routing"
],
"a": [
0
],
"e": "La NAT en épingle traduit aussi le trafic interne destiné à l'adresse publique du serveur."
},
{
"t": "Services",
"q": "In DiffServ, what does the EF PHB provide?",
"o": [
"Low delay, low jitter, low loss (for voice)",
"Best effort",
"Bulk data",
"Network control only"
],
"a": [
0
],
"e": "EF (DSCP 46) est la classe la plus prioritaire pour la voix."
},
{
"t": "Services",
"q": "Which queuing method always serves the highest-priority queue first, possibly starving the others?",
"o": [
"PQ (Priority Queuing)",
"WFQ",
"FIFO",
"WRR"
],
"a": [
0
],
"e": "La file prioritaire stricte sert d'abord la file haute ; on la limite pour ne pas affamer les autres."
},
{
"t": "Services",
"q": "What does WRED do?",
"o": [
"Drops packets randomly before the queue is full to avoid global TCP synchronization",
"Encrypts packets",
"Prioritizes voice",
"Shapes traffic"
],
"a": [
0
],
"e": "WRED anticipe la congestion en rejetant quelques paquets, en fonction de leur priorité."
},
{
"t": "IPv6",
"q": "Which transition technology runs IPv4 and IPv6 at the same time on a device?",
"o": [
"Dual stack",
"NAT64 only",
"6to4 only",
"IPv4-only routing"
],
"a": [
0
],
"e": "La double pile est la méthode la plus courante ; les tunnels (6to4, ISATAP) et la traduction (NAT64) complètent."
},
{
"t": "IPv6",
"q": "How does OSPFv3 differ from OSPFv2? (Choose all that apply)",
"o": [
"It is enabled per interface rather than with network commands",
"It uses link-local addresses for neighbor relations",
"It supports IPv6 prefixes",
"It no longer uses a Router ID"
],
"a": [
0,
1,
2
],
"e": "OSPFv3 garde un Router ID IPv4 sur 32 bits."
},
{
"t": "IPv6",
"q": "Which ICMPv6 message does a router send to advertise its prefix?",
"o": [
"Router Advertisement (RA)",
"Neighbor Solicitation (NS)",
"Echo Request",
"Redirect"
],
"a": [
0
],
"e": "RA (type 134) ; RS = type 133, NS = 135, NA = 136."
},
{
"t": "SDN & DCN",
"q": "What is VXLAN mainly used for?",
"o": [
"Extending Layer 2 networks over a Layer 3 underlay with a 24-bit segment ID",
"Encrypting traffic",
"Replacing STP inside a switch",
"Assigning IP addresses"
],
"a": [
0
],
"e": "VXLAN encapsule les trames dans UDP (port 4789) ; le VNI sur 24 bits permet 16 millions de segments."
},
{
"t": "SDN & DCN",
"q": "In VXLAN, what is a VTEP?",
"o": [
"The device that encapsulates and decapsulates VXLAN packets",
"A VLAN tag",
"A routing protocol",
"A DHCP option"
],
"a": [
0
],
"e": "Le VTEP est le point d'entrée et de sortie des tunnels VXLAN."
},
{
"t": "SDN & DCN",
"q": "Which statement about network telemetry is correct?",
"o": [
"Devices push data continuously to a collector, faster and more detailed than SNMP polling",
"It replaces routing protocols",
"It only works with Wi-Fi",
"It uses only Telnet"
],
"a": [
0
],
"e": "La télémétrie pousse les mesures (gRPC, par exemple) au lieu d'attendre les interrogations SNMP."
},
{
"t": "WLAN",
"q": "In Huawei WLAN, what is the role of the AP group?",
"o": [
"To apply the same profiles (VAP, regulatory domain, radio) to several APs",
"To assign IP addresses",
"To encrypt traffic",
"To replace the AC"
],
"a": [
0
],
"e": "On rattache les bornes à un groupe, et on applique les profils au groupe."
},
{
"t": "WLAN",
"q": "Which command checks the users connected to the WLAN on an AC?",
"o": [
"display station all",
"display ap all",
"display vap all",
"display wlan users"
],
"a": [
0
],
"e": "display station all ; display ap all montre l'état des bornes."
},
{
"t": "WLAN",
"q": "Which Wi-Fi security mode uses an 802.1X RADIUS server instead of a shared password?",
"o": [
"WPA2/WPA3-Enterprise",
"WPA2-PSK",
"Open",
"WEP"
],
"a": [
0
],
"e": "Le mode Entreprise authentifie chaque utilisateur par 802.1X et un serveur RADIUS."
}
];
