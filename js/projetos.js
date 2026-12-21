// =====================================================================
// PROJETOS DO SITE
// Pra adicionar um projeto: copie um bloco { ... } inteiro, cole no fim
// da lista e troque os dados. O codigo fica na pasta /codigos.
//
// Campos:
//   id        -> nome curto, sem espaco (vira o link: projeto.html?p=id)
//   titulo    -> nome que aparece no card e na pagina
//   gancho    -> uma frase curta de curiosidade
//   nivel     -> "Iniciante", "Intermediario"...
//   custo     -> faixa de preco das pecas (ex: "R$ 60 a 90") ou ""
//   youtube   -> so o ID do video (o que vem depois de /shorts/) ou ""
//   instagram -> link completo do reel ou ""
//   wokwi     -> link do projeto no simulador Wokwi ou ""
//   pecas     -> lista { nome, link }. link vazio = "link em breve"
//   ligacoes  -> lista { de, para }
//   codigo    -> nome do arquivo .ino dentro de /codigos
//   dicas     -> lista de frases curtas (erros comuns, ajustes)
// =====================================================================

const SITE = {
  kit: "",      // link de afiliado do kit iniciante de Arduino (vazio = botao escondido)
  instagram: "https://www.instagram.com/roboticandoideias",
  direct: "https://ig.me/m/roboticandoideias",
  tiktok: "https://www.tiktok.com/@roboticando.ideias",
  youtube: "https://www.youtube.com/@roboticandoideias",
  kwai: "https://k.kwai.com/u/@roboticandoideias/BCDNG3wb",
};

const PROJETOS = [
  {
    id: "caixa-presente",
    titulo: "Caixa de presente que toca música quando abre",
    gancho: "Abriu a tampa, toca Jingle Bells. Sem botão nenhum.",
    nivel: "Iniciante",
    custo: "",
    youtube: "u97shTifAoc",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Buzzer passivo 5V (melhor pra música)", link: "https://s.shopee.com.br/3LSrY28Kfn" },
      { nome: "LDR (fotoresistor / sensor de luz)", link: "https://s.shopee.com.br/1BOMyPcyRX" },
      { nome: "Power bank (pra caixa funcionar sem fio no PC)", link: "https://s.shopee.com.br/60U2toP80R" },
    ],
    ligacoes: [
      { de: "Buzzer: perna +", para: "Pino 11" },
      { de: "Buzzer: perna –", para: "GND" },
      { de: "LDR: uma perna", para: "A0" },
      { de: "LDR: outra perna", para: "GND" },
    ],
    codigo: "caixa_presente.ino",
    dicas: [
      "Não precisa de resistor: o código usa o resistor interno do Arduino (INPUT_PULLUP).",
      "Caixa fechada dá número alto (perto de 900), aberta dá número baixo (perto de 350). O LIMITE vem em 700.",
      "Abre e não toca? Suba o LIMITE pra 800. Toca sozinha fechada? Desça pra 550 e forre a tampa por dentro.",
      "Pra ver os números, mude CALIBRAR pra true e abra o Monitor Serial.",
      "Ela toca uma vez a cada abertura e para a música se fecharem a caixa no meio.",
    ],
  },
  {
    id: "pisca-pisca-natal",
    titulo: "Pisca-pisca de Natal que toca Noite Feliz",
    gancho: "Cada nota acende uma cor: grave no verde, média no amarelo, aguda no vermelho.",
    nivel: "Iniciante",
    custo: "",
    youtube: "KmxKI-1Nr_s",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Buzzer passivo 5V (melhor pra música)", link: "https://s.shopee.com.br/3LSrY28Kfn" },
      { nome: "Módulo semáforo LED (já vem com resistor)", link: "https://s.shopee.com.br/9KkZYhKoFb" },
      { nome: "Jumpers (kit 120: 40 macho-macho, 40 macho-fêmea, 40 fêmea-fêmea)", link: "https://s.shopee.com.br/2gDAlmiJKo" },
    ],
    ligacoes: [
      { de: "Buzzer: perna +", para: "Pino 11" },
      { de: "Buzzer: perna –", para: "GND" },
      { de: "Semáforo: GND", para: "GND" },
      { de: "Semáforo: G (verde)", para: "Pino 5" },
      { de: "Semáforo: Y (amarelo)", para: "Pino 6" },
      { de: "Semáforo: R (vermelho)", para: "Pino 7" },
    ],
    codigo: "noite_feliz_semaforo.ino",
    dicas: [
      "Confira se o módulo tem resistores (pecinhas pretas com 221, 331 ou 102 do lado dos LEDs). Se não tiver, use um resistor de 220Ω em cada cor.",
      "Não ligue o semáforo no pino 11 junto com o buzzer: os dois juntos puxam mais corrente do que o pino aguenta.",
      "Cor trocada? Mude os números em VERDE, AMARELO e VERMELHO no código, sem mexer nos fios.",
      "Música rápida ou lenta demais? Mude o TEMPO (maior = mais lento).",
      "Noite Feliz é de 1818, domínio público: pode usar em vídeo sem problema de direitos.",
    ],
  },
  {
    id: "jingle-bells",
    titulo: "Arduino tocando Jingle Bells",
    gancho: "Uma peça só, espetada direto na placa, e zero fio.",
    nivel: "Iniciante",
    custo: "",
    youtube: "vFSM2LsW76o",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Buzzer passivo 5V (melhor pra música)", link: "https://s.shopee.com.br/3LSrY28Kfn" },
    ],
    ligacoes: [
      { de: "Buzzer: perna +", para: "Pino 11" },
      { de: "Buzzer: perna –", para: "GND (3 furos depois do 11)" },
    ],
    codigo: "jingle_bells.ino",
    dicas: [
      "As perninhas do buzzer ficam a uns 7,6 mm = 3 furos. Do pino 11 até o GND são exatamente 3 furos, então encaixa sem fio.",
      "No vídeo eu usei o buzzer ativo (WT-1205): toca, mas com som chiado. O passivo toca a música limpa.",
      "Módulo de buzzer de 3 pinos com transistor pode ficar apitando no fundo. Prefira o buzzer solto.",
      "Música rápida demais? Aumente o TEMPO no código (180 fica mais lento).",
    ],
  },
  {
    id: "radar",
    titulo: "Radar de velocidade média",
    gancho: "Mede a velocidade de um carrinho com 2 sensores e mostra em km/h.",
    nivel: "Iniciante",
    custo: "",
    youtube: "ndbIam4d1TA",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Sensor infravermelho de obstáculo (precisa de 2: o link é de 1 unidade)", link: "https://s.shopee.com.br/1gKdZirm0E" },
      { nome: "Tela OLED 0.96\" I2C (SSD1306)", link: "https://s.shopee.com.br/8AY7JE0GiK" },
      { nome: "Protoboard 830 furos", link: "https://s.shopee.com.br/8pno6xtXDb" },
      { nome: "Jumpers (kit 120: 40 macho-macho, 40 macho-fêmea, 40 fêmea-fêmea)", link: "https://s.shopee.com.br/2gDAlmiJKo" },
    ],
    ligacoes: [
      { de: "Arduino 5V", para: "Trilho + da protoboard" },
      { de: "Arduino GND", para: "Trilho – da protoboard" },
      { de: "Sensores e tela: VCC e GND", para: "Trilhos + e –" },
      { de: "Sensor 1: OUT", para: "Pino 2" },
      { de: "Sensor 2: OUT", para: "Pino 3" },
      { de: "Tela: SCL", para: "A5" },
      { de: "Tela: SDA", para: "A4" },
    ],
    codigo: "radar.ino",
    dicas: [
      "Meça a distância entre os sensores com régua e coloque o valor em DISTANCIA_M (20 cm = 0.20).",
      "Em muita protoboard o trilho é cortado no meio. Se um sensor não acende, ligue as duas metades com um jumper.",
      "Gire o parafuso azul de cada sensor até o LED acender só com o dedo a uns 3 cm.",
      "Se aparecer ERRO com as duas mãos juntas, está certo: é a proteção contra leitura falsa.",
    ],
  },
  {
    id: "distancia-oled",
    titulo: "Distância ao vivo na tela",
    gancho: "O sensor ultrassônico mede e a tela mostra os centímetros em tempo real.",
    nivel: "Iniciante",
    custo: "",
    youtube: "pJXDYjCURh0",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Sensor ultrassônico HC-SR04", link: "https://s.shopee.com.br/AUw25OgbOP" },
      { nome: "Tela OLED 0.96\" I2C (SSD1306)", link: "https://s.shopee.com.br/8AY7JE0GiK" },
      { nome: "Jumpers (kit 120: 40 macho-macho, 40 macho-fêmea, 40 fêmea-fêmea)", link: "https://s.shopee.com.br/2gDAlmiJKo" },
    ],
    ligacoes: [
      { de: "Tela: VCC", para: "3.3V" },
      { de: "Tela: GND", para: "GND" },
      { de: "Tela: SCL", para: "A5" },
      { de: "Tela: SDA", para: "A4" },
      { de: "Sensor: VCC", para: "5V" },
      { de: "Sensor: GND", para: "Outro GND" },
      { de: "Sensor: TRIG", para: "Pino 7" },
      { de: "Sensor: ECHO", para: "Pino 6" },
    ],
    codigo: "distancia_oled.ino",
    dicas: [
      "Não precisa de protoboard: o Uno tem 3 pinos GND.",
      "Por que divide por 58? O som leva uns 58 microssegundos pra ir e voltar 1 cm.",
      "Se a tela ficar preta, confira SDA e SCL e se as bibliotecas Adafruit SSD1306 e GFX estão instaladas.",
    ],
  },
  {
    id: "alarme-portao",
    titulo: "Alarme noturno do portão",
    gancho: "Arma sozinho quando escurece e toca quando alguém passa no portão.",
    nivel: "Iniciante",
    custo: "",
    youtube: "ayHyDyGzW78",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Sensor ultrassônico HC-SR04", link: "https://s.shopee.com.br/AUw25OgbOP" },
      { nome: "LDR (fotoresistor / sensor de luz)", link: "https://s.shopee.com.br/1BOMyPcyRX" },
      { nome: "Buzzer passivo 5V", link: "https://s.shopee.com.br/3LSrY28Kfn" },
      { nome: "Jumpers (kit 120: 40 macho-macho, 40 macho-fêmea, 40 fêmea-fêmea)", link: "https://s.shopee.com.br/2gDAlmiJKo" },
    ],
    ligacoes: [
      { de: "Sensor: VCC / GND", para: "5V / GND" },
      { de: "Sensor: TRIG", para: "Pino 7" },
      { de: "Sensor: ECHO", para: "Pino 6" },
      { de: "Buzzer: +", para: "Pino 8" },
      { de: "Buzzer: –", para: "GND" },
      { de: "LDR: uma perna", para: "A1" },
      { de: "LDR: outra perna", para: "GND" },
    ],
    codigo: "portao.ino",
    dicas: [
      "O LDR usa o pull-up interno do Arduino, então não precisa de resistor.",
      "Calibre ESCURO_ACIMA: veja no Monitor Serial o valor no claro e tampado e coloque um número no meio.",
      "Ajuste LIMITE pra distância do portão, senão ele dispara com a parede.",
    ],
  },
  {
    id: "regador",
    titulo: "Regador automático",
    gancho: "Quando a terra seca, a bomba liga sozinha e rega a planta.",
    nivel: "Iniciante",
    custo: "",
    youtube: "zYrpRYc_mt4",
    instagram: "",
    wokwi: "",
    pecas: [
      { nome: "Arduino Uno", link: "https://s.shopee.com.br/1BOMxlSjWY" },
      { nome: "Ponte H L298N", link: "https://s.shopee.com.br/1gKdZqarVz" },
      { nome: "Mini bomba d'água", link: "https://s.shopee.com.br/1gKdZOQW7M" },
      { nome: "Sensor de umidade do solo (ou 2 fios de garfinho)", link: "https://s.shopee.com.br/LpFz1gqCT" },
      { nome: "Mangueirinha", link: "https://s.shopee.com.br/1gL8Qg8NXh" },
    ],
    ligacoes: [
      { de: "Sensor (garfinho): fio 1", para: "A0" },
      { de: "Sensor (garfinho): fio 2", para: "GND" },
      { de: "L298N: IN1", para: "Pino 8" },
      { de: "L298N: IN2", para: "Pino 9" },
      { de: "Bomba", para: "Saídas OUT1 e OUT2 do L298N" },
      { de: "GND do L298N", para: "GND do Arduino" },
    ],
    codigo: "regador.ino",
    dicas: [
      "Terra seca dá número alto (perto de 1023), molhada dá número baixo. Ajuste SECO olhando o Monitor Serial.",
      "A bomba não pode ser alimentada pelo pino do Arduino: ela passa pelo L298N.",
    ],
  },
];
