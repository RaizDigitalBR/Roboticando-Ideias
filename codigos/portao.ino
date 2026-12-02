// Alarme de portao - Roboticando Ideias (modelo 1 + LDR puro)
// LDR: uma perna no A1, outra no GND (usa o pull-up interno)
// So arma quando escurece. Detecta quem passa e toca o buzzer.

const int TRIG = 7;
const int ECHO = 6;
const int BUZZER = 8;
const int LDR = A1;

// Claro = numero BAIXO, escuro = numero ALTO
// CALIBRE: veja no Serial o valor no claro e tampado, coloque no meio
const int ESCURO_ACIMA = 500;

const int LIMITE = 200;          // cm - dispara se algo aparecer mais perto que isso
const int CONFIRMACOES = 2;      // leituras seguidas para disparar (1 = sem filtro)
const unsigned long TEMPO_ALARME = 5000;  // alarme toca por 5s

int seguidas = 0;
unsigned long disparos = 0;
bool armadoAntes = false;
unsigned long ultimoStatus = 0;

long medirDistancia() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long duracao = pulseIn(ECHO, HIGH, 25000);
  if (duracao == 0) return 999;   // sem eco = nada na frente
  return duracao / 58;
}

void alarme() {
  disparos++;
  Serial.print(">>> ALARME! Disparo numero ");
  Serial.println(disparos);
  unsigned long inicio = millis();
  while (millis() - inicio < TEMPO_ALARME) {
    tone(BUZZER, 2500);
    delay(200);
    noTone(BUZZER);
    delay(100);
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(BUZZER, OUTPUT);
  pinMode(LDR, INPUT_PULLUP);
  Serial.println("Alarme de portao iniciado");
}

void loop() {
  int luz = analogRead(LDR);
  bool armado = (luz > ESCURO_ACIMA);

  // mostra o estado a cada 2 segundos (pra saber que nao travou)
  if (millis() - ultimoStatus > 2000) {
    Serial.print("Luz: ");
    Serial.print(luz);
    Serial.println(armado ? "  (escuro - ARMADO)" : "  (claro - desarmado)");
    ultimoStatus = millis();
  }

  if (armado != armadoAntes) {
    Serial.println(armado ? "Escureceu: ALARME ARMADO" : "Clareou: alarme desarmado");
    if (armado) { tone(BUZZER, 1500, 100); }   // bip curto avisando que armou
    armadoAntes = armado;
  }

  if (!armado) {
    seguidas = 0;
    delay(100);
    return;
  }

  long d = medirDistancia();
  if (d < LIMITE) {
    seguidas++;
    Serial.print("Detectado a ");
    Serial.print(d);
    Serial.println(" cm");
    if (seguidas >= CONFIRMACOES) {
      alarme();
      seguidas = 0;
    }
  } else {
    seguidas = 0;
  }
  delay(30);
}
