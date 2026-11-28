# Cajuína São Geraldo — site

Home do refrigerante de caju São Geraldo, feita em [Next.js](https://nextjs.org) 16 (App Router, TypeScript).

## Rodando

Precisa de Node.js 20.9 ou mais novo.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build && npm start
```

## O que tem na página

1. **Abertura**: a faixa "São Geraldo" se desenrola, os cajus caem e a marca se monta; depois a home sobe por cima. Clicar no logo repete a abertura.
2. **Topo**: "O sabor do Nordeste", com sol, latas, garrafa flutuando e selo de 5,00% de fruta.
3. **Virou, serviu, sorriu.**: ao rolar, a garrafa do topo desce até o copo americano, perde a tampinha e serve. A seção fica presa na tela por 3 alturas de janela.
4. **Faixa** com frases correndo.
5. **Sabores**: Caju, Caju Zero e Laranja, com os tamanhos se alternando sozinhos (param quando a pessoa interage).
6. **Nossa história**: xilogravura animada do Horto do Padre Cícero, números que contam e o sertão caminhando.
7. **Onde encontrar** e **rodapé**.

Quem pede menos movimento no sistema (`prefers-reduced-motion`) vê tudo parado, sem abertura. Sem JavaScript a página também aparece inteira.

## Estrutura

```
src/
  app/                 layout, página, estilos globais, fontes e ícone
  components/home/     uma seção por arquivo, cada uma com seu .module.css
  components/ui/       decoração (cajus, mandacarus, sóis...) e ícones
  data/                sabores e dados de contato
  hooks/useReveal.ts   revelação ao rolar (atributo data-reveal)
  lib/motion.ts        menos movimento e altura da janela
  assets/              imagens importadas pelo next/image
public/textures/       serrilha e sertão (fundos em CSS)
```

Os tokens da marca (cores, fontes, larguras) ficam em `src/app/globals.css`. As fontes Rubik e Nunito Sans (SIL OFL 1.1) estão em `src/app/fonts/`, então o build não depende do Google Fonts.

## Pendências antes de publicar

- **Contatos e redes**: e-mail, telefone/WhatsApp, Instagram, Facebook, YouTube, "Trabalhe conosco" e "Política de privacidade" ainda são marcadores do design. Ficam todos em `src/data/site.ts`.
- **Busca "Onde encontrar"**: o formulário ainda não tem fonte de dados de pontos de venda; o envio não faz nada por enquanto (`src/components/home/WhereToFind.tsx`).
