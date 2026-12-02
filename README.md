# Redes paso a paso

Una serie de 197 vídeos cortos en vertical (Reels, Shorts y TikTok) para aprender redes informáticas, desde cero hasta nivel profesional. Están narrados en castellano.

**Web:** https://melvinfranco99.github.io/redes-paso-a-paso/

## Módulos

| Módulo | Contenido |
|---|---|
| Fundamentos | Qué es una red, topologías, dispositivos, OSI frente a TCP/IP, encapsulación |
| Direcciones IP | Binario, máscaras, CIDR, subnetting, IPv6, NAT, CG-NAT, DHCP, DNS, puertos |
| TCP/IP | TCP frente a UDP, handshake, ventana, cabeceras, HTTP/HTTPS/TLS, QUIC, ICMP |
| LAN y switching | Tramas, tabla MAC, ARP, VLAN, trunks, STP, MTU, LACP |
| Cables y conectores | UTP, RJ45, T568A/B, fibra, SFP, coaxial, rack, PoE, consola |
| WiFi | Estándares, bandas, canales 1-6-11, potencia y EIRP, diseño por capacidad, optimización empresarial, WPA2/WPA3, mesh, roaming |
| Bluetooth e IoT | Clásico frente a BLE, emparejamiento, perfiles, GATT, Zigbee/Thread, 4G/5G |
| WAN e Internet | Acceso, GPON, enrutamiento, OSPF, BGP, el viaje completo de un paquete, VPN, CDN |
| Seguridad | Firewall, stateful, DMZ, proxy, ARP spoofing, DDoS, IDS/IPS |
| Linux Lab | ip, ping con tcpdump paso a paso, Wireshark, ss, dig, curl, nmap, netns, tc |
| Firewall Linux | netfilter, iptables, DROP frente a REJECT, NAT, DNAT, nftables, ufw, firewalld |
| Ejemplos | 25 casos prácticos reales |
| Trabajar en redes | Hoja de ruta, certificaciones, herramientas, método de diagnóstico, entrevistas |

## Cómo está hecho

Todas las animaciones son HTML y SVG generados por código, controladas con la Web Animations API. Cada short se renderiza fotograma a fotograma con Playwright y ffmpeg. La narración usa una voz neuronal en castellano (es-ES-AlvaroNeural, vía edge-tts) a 48 kHz, normalizada a -14 LUFS, y cada escena se sincroniza con su frase.
