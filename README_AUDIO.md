# Sistema de Áudio - Teoria Musical

## Sobre o Sistema

O site agora possui um sistema de áudio interativo que permite tocar notas musicais e acordes diretamente no navegador usando a **Web Audio API**.

## Como Usar

### Tocando Notas Individuais

1. Navegue até a seção **"Fundamentos do Som"** (Capítulo 01)
2. Encontre a seção **"As 7 Notas Naturais"** 
3. Clique em qualquer botão de nota (Dó, Ré, Mi, Fá, Sol, Lá, Si)
4. O som da nota será tocado automaticamente

#### Notas Disponíveis (7 Notas Naturais)
- **Dó** (C) - 261.63 Hz
- **Ré** (D) - 293.66 Hz
- **Mi** (E) - 329.63 Hz
- **Fá** (F) - 349.23 Hz
- **Sol** (G) - 392.00 Hz
- **Lá** (A) - 440.00 Hz (padrão internacional)
- **Si** (B) - 493.88 Hz

### Tocando Acordes

1. Navegue até a seção **"Formação de Acordes"** (Capítulo 05)
2. Encontre a seção **"Como um Acorde é Formado (Tríades)"**
3. Clique em qualquer cartão de acorde (C, Cm, C°, etc.)
4. O acorde inteiro será tocado (com efeito arpeggiado leve)

#### Acordes Disponíveis (Tríades - 3 notas)
- **C (Dó Maior)** - Dó + Mi + Sol
- **Cm (Dó Menor)** - Dó + Mí♭ + Sol
- **C° (Dó Diminuto)** - Dó + Mí♭ + Sol♭
- **C+ (Dó Aumentado)** - Dó + Mi + Sol♯
- **Dm (Ré Menor)** - Ré + Fá + Lá
- **Em (Mi Menor)** - Mi + Sol + Si
- **F (Fá Maior)** - Fá + Lá + Dó
- **G (Sol Maior)** - Sol + Si + Ré
- **Am (Lá Menor)** - Lá + Dó + Mi
- **B° (Si Diminuto)** - Si + Ré + Fá

#### Acordes Disponíveis (Tétrades - 4 notas)
- **Cmaj7** - Cmaj7 (Dó com sétima maior)
- **C7** - Dominante (Dó com sétima menor)
- **Cm7** - Menor com sétima menor
- **CmM7** - Menor com sétima maior
- **Cm7(♭5)** - Meio diminuto

### Campo Harmônico

1. Navegue até a seção **"Campo Harmônico"** (Capítulo 06)
2. Encontre a seção **"Campo Harmônico de Dó Maior"**
3. Clique em qualquer grau harmônico (I, II, III, IV, V, VI, VII)
4. O acorde correspondente será tocado

#### Graus Harmônicos de Dó Maior
- **I** - Dó M (C)
- **II** - Ré m (Dm)
- **III** - Mi m (Em)
- **IV** - Fá M (F)
- **V** - Sol M (G)
- **VI** - Lá m (Am)
- **VII** - Si ° (B°)

## Características Técnicas

### Som
- **Tipo de Onda**: Senoidal (sine wave) - som puro e suave
- **Volume**: 30% da amplitude máxima para conforto auditivo
- **Duração**: 
  - Notas individuais: 0.8 segundos
  - Acordes: 1.5 segundos
- **Fade-out**: Desvanecimento exponencial no final para evitar cliques

### Feedback Visual
- Os botões e cartões escurecem levemente quando clicados
- Cartões de acordes sobem 4px ao passar o mouse (hover effect)
- Cartões mudam a cor da borda ao passar o mouse
- Todos os elementos têm transições suaves

## Notas Cromáticas

O HTML também contém uma seção com as 12 notas da escala cromática (incluindo sustenidos e bemóis):
- Dó♯ (C#) / Ré♭ (D♭)
- Ré♯ (D#) / Mi♭ (E♭)
- Fá♯ (F#) / Sol♭ (G♭)
- Sol♯ (G#) / Lá♭ (A♭)
- Lá♯ (A#) / Si♭ (B♭)

Essas notas não possuem botões interativos na versão atual, mas suas frequências estão mapeadas no sistema.

## Compatibilidade

- **Navegadores Suportados**: Chrome, Firefox, Safari, Edge (qualquer navegador com suporte a Web Audio API)
- **Dispositivos**: Funciona em computadores, tablets e smartphones
- **Acessibilidade**: Requer que o navegador tenha acesso ao dispositivo de áudio do sistema

## Troubleshooting

### Não está ouvindo som?
1. Verifique se o volume do navegador está ativado
2. Verifique se o volume do sistema está ativado
3. Certifique-se de que o navegador permite acesso ao áudio
4. Abra o console do navegador (F12) e procure por mensagens de erro

### Som distorcido ou muito alto?
- Este é um comportamento normal da Web Audio API com frequências muito altas
- O volume está configurado para 30% para evitar problemas

## Desenvolvimento

O sistema de áudio é implementado em `audio.js` com a seguinte estrutura:

```javascript
class MusicAudio {
    // Gera sons usando a Web Audio API
    playNote(noteName, duration)    // Toca uma nota individual
    playFrequency(frequency, duration) // Toca uma frequência específica
    playChord(chordName, duration)  // Toca um acorde (múltiplas notas com delay)
    stopAll()                       // Para todos os sons
}
```

## Próximas Melhorias Possíveis

- [ ] Adicionar suporte para tocar notas cromáticas (sustenidos/bemóis)
- [ ] Implementar diferentes timbres (sine, square, sawtooth, triangle)
- [ ] Adicionar um teclado virtual para tocar notas
- [ ] Gravação e reprodução de sequências de notas
- [ ] Modo de treinamento auditivo
- [ ] Tempo de sustain configurável
- [ ] Diferentes instrumentos (piano, guitarra, sintetizador)

---

**Criado em**: 2026-05-04  
**Versão do Sistema**: 1.0
