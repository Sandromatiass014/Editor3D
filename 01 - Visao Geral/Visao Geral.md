---
title: Visão Geral do Editor 3D
status: planejado
tags: [projeto, visao-geral]
---
# Visão Geral

## Objetivo

Criar um aplicativo web PWA para construir mapas 3D colaborativamente pelo navegador, em celulares e computadores, inspirado na experiência de construção do Roblox Studio.

## Experiências principais

1. **Build:** criar e editar mapas 3D.
2. **Play:** testar o mapa com personagem, joystick e física simplificada.
3. **Collaborate:** construir e testar com amigos em tempo real.
4. **Knowledge:** consultar documentos autorizados do projeto dentro do editor.

## Público e dispositivos

- Android e iOS, priorizando aparelhos básicos e intermediários.
- Desktop como experiência complementar.
- Interface adaptada a retrato e paisagem.

## Princípios

- Mobile-first e performance adaptativa.
- Arquitetura modular, com arquivos pequenos.
- Estado serializável separado dos objetos Three.js.
- Funcionalidades incrementais e testadas antes de avançar.
- Nunca expor segredos no frontend.
