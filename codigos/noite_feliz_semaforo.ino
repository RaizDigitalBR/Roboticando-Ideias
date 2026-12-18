// Pisca-pisca de Natal: Noite Feliz no buzzer + semaforo
// Buzzer PASSIVO: + no pino 11, - no GND
// Modulo semaforo: GND no GND, G (verde) no 5, Y (amarelo) no 6, R (vermelho) no 7
// Verde: Do4 a Sol4 | Amarelo: La4 e Si4 | Vermelho: Do5 pra cima
// Noite Feliz (Franz Gruber, 1818) - dominio publico
const int BUZZER = 11;
const int TEMPO  = 210;  // menor = mais rapido
const int OITAVA = 2;    // 2 = uma oitava acima (buzzer soa mais alto)
const int VERDE = 5, AMARELO = 6, VERMELHO = 7;

#define C4 262
#define D4 294
#define E4 330
#define F4 349
#define G4 392
#define A4 440
#define B4 494
#define C5 523
#define D5 587
#define E5 659
#define F5 698

struct Nota { int f; byte d; };  // d em semicolcheias (compasso 6/8 = 12)

const Nota MUSICA[] PROGMEM = {
  {G4,3},{A4,1},{G4,2},{E4,6},
  {G4,3},{A4,1},{G4,2},{E4,6},
  {D5,4},{D5,2},{B4,6},
  {C5,4},{C5,2},{G4,6},
  {A4,4},{A4,2},{C5,3},{B4,1},{A4,2},
  {G4,3},{A4,1},{G4,2},{E4,6},
  {A4,4},{A4,2},{C5,3},{B4,1},{A4,2},
  {G4,3},{A4,1},{G4,2},{E4,6},
  {D5,4},{D5,2},{F5,3},{D5,1},{B4,2},
  {C5,6},{E5,6},
  {C5,4},{G4,2},{E4,6},
  {G4,4},{F4,2},{D4,6},
  {C4,12}
};

void acender(int f) {
  digitalWrite(VERDE,    f > 0 && f < 420);
  digitalWrite(AMARELO,  f >= 420 && f < 520);
  digitalWrite(VERMELHO, f >= 520);
}

void setup() {
  pinMode(VERDE, OUTPUT);
  pinMode(AMARELO, OUTPUT);
  pinMode(VERMELHO, OUTPUT);
}

void loop() {
  int n = sizeof(MUSICA) / sizeof(MUSICA[0]);
  for (int i = 0; i < n; i++) {
    int f = pgm_read_word(&MUSICA[i].f);
    byte dd = pgm_read_byte(&MUSICA[i].d);
    int d = dd * TEMPO;
    tone(BUZZER, f * OITAVA, d * 0.85);
    acender(f);
    delay(d * 0.85);
    acender(0);
    delay(d * 0.15);
  }
  noTone(BUZZER);
  delay(4000);
}
