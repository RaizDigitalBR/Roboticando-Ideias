// Regador automatico - Roboticando Ideias
// Garfinho: fio 1 no A0, fio 2 no GND (usa o pull-up interno)
const int SENSOR = A0;
const int IN1 = 8;
const int IN2 = 9;

// Seco da numero ALTO (perto de 1023), molhado da numero BAIXO
const int SECO = 900;

const unsigned long TEMPO_REGA = 3000;    // bomba ligada por 3s
const unsigned long TEMPO_ESPERA = 5000;  // espera a agua espalhar

void bomba(bool liga) {
  digitalWrite(IN1, liga ? HIGH : LOW);
  digitalWrite(IN2, LOW);
}

void setup() {
  Serial.begin(9600);
  pinMode(SENSOR, INPUT_PULLUP);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  bomba(false);
  Serial.println("Regador iniciado");
}

void loop() {
  int leitura = analogRead(SENSOR);
  Serial.print("Umidade: ");
  Serial.print(leitura);

  if (leitura > SECO) {
    Serial.println(" - SECO, regando...");
    bomba(true);
    delay(TEMPO_REGA);
    bomba(false);
    delay(TEMPO_ESPERA);
  } else {
    Serial.println(" - OK");
  }
  delay(1000);
}
