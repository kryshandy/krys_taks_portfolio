---
title: 'Infra & Réseaux — Windows Server 2022 et réseau hospitalier multi-zones'
shortTitle: 'Infra & Réseaux'
type: 'architecture'
status: 'production'
role: 'lead'
year: 2026
stack:
  [
    'Windows Server 2022',
    'Active Directory',
    'DNS',
    'DHCP',
    'IIS (HTTPS)',
    'Packet Tracer',
    'OSPF',
    'VLAN',
    'VLSM',
    'ACL',
  ]
description: "Deux infrastructures montées de bout en bout : un domaine Windows Server 2022 complet et la conception d'un réseau hospitalier OSPF multi-zones segmenté par VLAN et ACL."
problem: "Une organisation a besoin d'une identité centralisée et de services réseau fiables ; un hôpital a besoin d'un réseau segmenté où chaque service est isolé et protégé."
solution: "Windows Server 2022 : Active Directory, DNS, DHCP, IIS en HTTPS et messagerie. Réseau hospitalier sous Packet Tracer : routage OSPF multi-zones, VLAN par service, plan d'adressage VLSM et listes de contrôle d'accès."
impact: 'Deux maquettes complètes et fonctionnelles couvrant identité, services, routage dynamique et segmentation de sécurité.'
metrics:
  - label: 'Services Windows Server'
    value: 'AD · DNS · DHCP · IIS · Mail'
  - label: 'Routage'
    value: 'OSPF multi-zones'
featured: true
highlight: false
duration: 'Projets techniques'
tags: ['Systèmes', 'Réseaux', 'Sécurité']
order: 4
---

## Infrastructure Windows Server 2022

- **Active Directory** : annuaire et gestion centralisée des identités.
- **DNS et DHCP** : résolution de noms et adressage automatique.
- **IIS en HTTPS** : publication web sécurisée.
- **Messagerie** : service de courrier interne.

## Réseau hospitalier (Packet Tracer)

- **OSPF multi-zones** : routage dynamique organisé par zones.
- **VLAN** : segmentation par service.
- **VLSM** : plan d'adressage économe.
- **ACL** : filtrage des flux entre segments.
