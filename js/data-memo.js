/* Aide-mémoire : les valeurs par défaut et chiffres qui tombent à l'examen. */
window.MEMO = [
  ["Couches et trames", [
    ["MAC", "48 bits, OUI sur 24 bits"], ["Trame Ethernet", "64 à 1518 octets, 1522 avec VLAN ; MTU 1500"], ["Étiquette 802.1Q", "4 octets : TPID 0x8100, PRI 3 bits, CFI 1 bit, VID 12 bits"],
    ["Type Ethernet", "IPv4 0x0800, ARP 0x0806, IPv6 0x86DD, VLAN 0x8100"], ["Protocole IP", "ICMP 1, TCP 6, UDP 17, OSPF 89, VRRP 112"], ["En-têtes", "IPv4 20 octets mini, IPv6 40 octets, TCP 20, UDP 8"],
    ["Vieillissement MAC", "300 s"], ["Paire torsadée", "100 m au plus"]]],
  ["Ports", [
    ["FTP", "TCP 20 / 21"], ["SSH", "TCP 22"], ["Telnet", "TCP 23"], ["SMTP", "TCP 25"], ["DNS", "UDP 53 (et TCP)"], ["DHCP", "UDP 67 serveur, 68 client"], ["TFTP", "UDP 69"],
    ["HTTP / HTTPS", "TCP 80 / 443"], ["NTP", "UDP 123"], ["SNMP", "UDP 161, traps UDP 162"], ["BGP", "TCP 179"], ["Syslog", "UDP 514"], ["RIP", "UDP 520"],
    ["RADIUS", "UDP 1812 / 1813"], ["HWTACACS", "TCP 49"], ["NETCONF", "TCP 830"], ["CAPWAP", "UDP 5246 commande, 5247 données"], ["VXLAN", "UDP 4789"]]],
  ["Préférences de routage Huawei", [
    ["Direct", "0"], ["OSPF interne", "10"], ["IS-IS", "15"], ["Statique", "60"], ["RIP", "100"], ["OSPF ASE / NSSA", "150"], ["IBGP / EBGP", "255"]]],
  ["STP / RSTP / MSTP", [
    ["Priorité de pont", "32768, par pas de 4096"], ["Temporisateurs", "Hello 2 s, Forward Delay 15 s, Max Age 20 s"], ["Mode par défaut Huawei", "MSTP"],
    ["root primary / secondary", "priorité 0 / 4096"], ["États STP", "disabled, blocking, listening, learning, forwarding"], ["États RSTP", "discarding, learning, forwarding"], ["Instance par défaut MSTP", "0 (CIST)"]]],
  ["OSPF", [
    ["Multicast", "224.0.0.5 tous, 224.0.0.6 DR/BDR ; IPv6 FF02::5 / FF02::6"], ["Hello / Dead", "10 / 40 s (broadcast, P2P), 30 / 120 s (NBMA)"], ["Priorité DR", "1 ; 0 = jamais DR"],
    ["Référence de coût", "100 Mbit/s"], ["Aire backbone", "0"], ["États", "Down, Init, 2-Way, ExStart, Exchange, Loading, Full"], ["LSA", "1 Router, 2 Network, 3 Summary, 4 ASBR, 5 External, 7 NSSA"]]],
  ["RIP, VRRP, BGP", [
    ["RIP", "métrique en sauts, 15 max (16 = inaccessible), mise à jour 30 s, RIPv2 224.0.0.9"], ["VRRP", "priorité 100 (1-254), annonce 1 s, 224.0.0.18, MAC 0000-5E00-01xx, préemption activée"],
    ["BGP", "TCP 179 ; états Idle, Connect, Active, OpenSent, OpenConfirm, Established"]]],
  ["Services", [
    ["DHCP", "DORA ; T1 50 %, T2 87,5 % ; bail par défaut 1 jour"], ["ACL", "basique 2000-2999, avancée 3000-3999, couche 2 4000-4999 ; pas de 5"],
    ["traffic-filter", "un paquet sans correspondance est autorisé"], ["Zones pare-feu", "local 100, trust 85, dmz 50, untrust 5"], ["DSCP", "6 bits ; EF 46 voix, CS6 48 routage"], ["Console", "9600 bit/s, 8 bits, sans parité, 1 bit d'arrêt"], ["Fichier de configuration", "vrpcfg.zip"]]],
  ["Wi-Fi", [
    ["Normes", "Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac (5 GHz), Wi-Fi 6 = 802.11ax, Wi-Fi 7 = 802.11be"], ["Canaux 2,4 GHz sans chevauchement", "1, 6, 11"],
    ["Découverte de l'AC", "statique, option DHCP 43, DNS, diffusion"], ["Sécurité", "WPA2 AES-CCMP, WPA3 SAE ; WEP cassé"]]],
  ["IPv6", [
    ["Longueur", "128 bits"], ["Lien local", "FE80::/10"], ["Globale", "2000::/3"], ["Locale unique", "FC00::/7"], ["Multicast", "FF00::/8 ; FF02::1 nœuds, FF02::2 routeurs"],
    ["Nœud sollicité", "FF02::1:FF00:0/104"], ["Bouclage", "::1"], ["NDP (ICMPv6)", "RS 133, RA 134, NS 135, NA 136"], ["Drapeaux RA", "M = DHCPv6 avec état, O = autres paramètres"]]]
];
