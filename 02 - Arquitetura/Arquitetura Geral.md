---
title: Arquitetura Geral
status: planejado
tags: [arquitetura]
---
# Arquitetura Geral

## Stack obrigatória

- React + Vite + TypeScript
- Tailwind CSS
- Three.js + @react-three/fiber + @react-three/drei
- Zustand
- nipplejs para joystick virtual no modo Play
- Supabase Auth, Database e Realtime
- PWA

## Separação de responsabilidades

- **React:** interface e componentes.
- **R3F/Three.js:** cena, câmera, geometrias e renderização.
- **Zustand:** estado serializável do editor, UI, Play e colaboração.
- **Supabase:** identidade, persistência e comunicação em tempo real.
- **Obsidian/GitHub:** documentação e biblioteca de conhecimento.

## Regras arquiteturais

1. Não armazenar meshes, materiais, geometrias ou referências Three.js no Zustand.
2. Persistir objetos como dados simples com IDs estáveis.
3. Separar sistemas por funcionalidade.
4. Validar permissões no servidor.
5. Não executar scripts enviados por usuários no contexto principal do PWA.
6. Toda funcionalidade deve ter critérios de teste.
