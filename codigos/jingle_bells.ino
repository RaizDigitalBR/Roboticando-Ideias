// Roboticando Ideias - Arduino tocando Jingle Bells
// Buzzer PASSIVO espetado direto na placa: + no pino 11, - no GND
// (as perninhas do buzzer ficam a 3 furos: 11 -> 12 -> 13 -> GND)

const int BUZZER = 11;
const int TEMPO = 150;  // ms de cada colcheia (maior = mais lento)

const int C5 = 523, D5 = 587, E5 = 659, F5 = 698, G5 = 784;

// Jingle Bells (refrao) - James Lord Pierpont, 1857 - dominio publico
const int NOTAS[] = {
  E5, E5, E5,   E5, E5, E5,   E5, G5, C5, D5,   E5,
  F5, F5, F5, F5,   F5, E5, E5, E5, E5,   E5, D5, D5, E5,   D5, G5,
  E5, E5, E5,   E5, E5, E5,   E5, G5, C5, D5,   E5,
  F5, F5, F5, F5,   F5, E5, E5, E5, E5,   G5, G5, F5, D5,   C5
};
// duracao em colcheias: 1 = curta, 2 = 1 tempo, 4 = 2 tempos, 8 = 4 tempos
const int DUR[] = {
  2, 2, 4,   2, 2, 4,   2, 2, 3, 1,   8,
  2, 2, 3, 1,   2, 2, 2, 1, 1,   2, 2, 2, 2,   4, 4,
  2, 2, 4,   2, 2, 4,   2, 2, 3, 1,   8,
  2, 2, 3, 1,   2, 2, 2, 1, 1,   2, 2, 2, 2,   8
};
const int TOTAL = sizeof(NOTAS) / sizeof(NOTAS[0]);

void setup() {
  pinMode(BUZZER, OUTPUT);
}

void loop() {
  for (int i = 0; i < TOTAL; i++) {
    int d = DUR[i] * TEMPO;
    tone(BUZZER, NOTAS[i], d * 0.9);  // 90%: separa as notas
    delay(d);
  }
  delay(4000);  // espera 4 s e toca de novo
}
