// CAIXA DE PRESENTE QUE TOCA QUANDO ABRE
// LDR: uma perna no A0, outra no GND (sem resistor, usa o pull-up interno)
// Buzzer PASSIVO: + no pino 11, - no GND
//
// PASSO 1: deixe CALIBRAR = true, abra o Monitor Serial (9600)
//          e anote a leitura com a caixa FECHADA e ABERTA.
// PASSO 2: coloque em LIMITE um valor no meio dos dois numeros
//          e mude CALIBRAR para false.

const bool CALIBRAR = false;  // true = so mostra a leitura no Monitor Serial
const int  LIMITE   = 700;   // abaixo disso = caixa aberta (tem luz)
                             // nao toca ao abrir? suba pra 800 | toca sozinha fechada? desca pra 550

const int LDR    = A0;
const int BUZZER = 11;
const int TEMPO  = 150;

const int C5 = 523, D5 = 587, E5 = 659, F5 = 698, G5 = 784;
const int NOTAS[] = { E5,E5,E5, E5,E5,E5, E5,G5,C5,D5, E5,
  F5,F5,F5,F5, F5,E5,E5,E5,E5, E5,D5,D5,E5, D5,G5,
  E5,E5,E5, E5,E5,E5, E5,G5,C5,D5, E5,
  F5,F5,F5,F5, F5,E5,E5,E5,E5, G5,G5,F5,D5, C5 };
const byte DUR[] = { 2,2,4, 2,2,4, 2,2,3,1, 8,
  2,2,3,1, 2,2,2,1,1, 2,2,2,2, 4,4,
  2,2,4, 2,2,4, 2,2,3,1, 8,
  2,2,3,1, 2,2,2,1,1, 2,2,2,2, 8 };

bool tocou = false;   // evita tocar de novo enquanto a caixa continua aberta

bool caixaAberta() {
  return analogRead(LDR) < LIMITE;
}

void tocarJingle() {
  int n = sizeof(NOTAS) / sizeof(NOTAS[0]);
  for (int i = 0; i < n; i++) {
    int d = DUR[i] * TEMPO;
    tone(BUZZER, NOTAS[i], d * 0.9);
    delay(d);
    if (!caixaAberta()) break;   // fechou a caixa no meio? para a musica
  }
  noTone(BUZZER);
}

void setup() {
  pinMode(LDR, INPUT_PULLUP);
  pinMode(BUZZER, OUTPUT);
  digitalWrite(BUZZER, LOW);
  Serial.begin(9600);
}

void loop() {
  if (CALIBRAR) {
    int v = analogRead(LDR);
    Serial.print("Leitura: ");
    Serial.print(v);
    Serial.println(v < LIMITE ? "  -> ABERTA" : "  -> FECHADA");
    delay(300);
    return;
  }

  if (caixaAberta() && !tocou) {
    delay(150);                    // confirma que abriu mesmo (evita falso alarme)
    if (caixaAberta()) {
      tocarJingle();
      tocou = true;
    }
  }
  if (!caixaAberta()) tocou = false;   // fechou: pronta pra tocar de novo
  delay(50);
}
