// Roboticando Ideias - Radar de velocidade media
// 2 sensores IR + tela OLED 0.96 I2C
// IR1 OUT->2 | IR2 OUT->3 | OLED SCL->A5 SDA->A4
// VCC e GND de tudo nos trilhos da protoboard

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 tela(128, 64, &Wire, -1);

const int PORTAO1 = 2;
const int PORTAO2 = 3;
const float DISTANCIA_M = 0.20;          // distancia real entre os sensores
const unsigned long TEMPO_MAX = 3000000; // 3 s
const unsigned long TEMPO_MIN = 10000;   // 10 ms = leitura impossivel

bool bloqueado(int pino) {
  return digitalRead(pino) == LOW;
}

void mostrar(String l1, String grande, String l3) {
  tela.clearDisplay();
  tela.setTextSize(1);
  tela.setCursor(0, 0);
  tela.println(l1);
  tela.setTextSize(grande.length() > 6 ? 2 : 3);
  tela.setCursor(0, 22);
  tela.print(grande);
  tela.setTextSize(1);
  tela.setCursor(0, 54);
  tela.println(l3);
  tela.display();
}

void setup() {
  pinMode(PORTAO1, INPUT);
  pinMode(PORTAO2, INPUT);
  tela.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  tela.setTextColor(SSD1306_WHITE);
  mostrar("RADAR", "PRONTO", "passa o carrinho");
}

void loop() {
  if (!bloqueado(PORTAO1)) return;
  unsigned long t1 = micros();

  while (!bloqueado(PORTAO2)) {
    if (micros() - t1 > TEMPO_MAX) {
      mostrar("RADAR", "ERRO", "nao passou no 2");
      delay(1500);
      mostrar("RADAR", "PRONTO", "passa o carrinho");
      return;
    }
  }
  unsigned long t2 = micros();

  if (t2 - t1 < TEMPO_MIN) {
    mostrar("RADAR", "ERRO", "os 2 juntos?");
    delay(1500);
    while (bloqueado(PORTAO1) || bloqueado(PORTAO2)) {}
    mostrar("RADAR", "PRONTO", "passa o carrinho");
    return;
  }

  float s = (t2 - t1) / 1000000.0;
  float kmh = (DISTANCIA_M / s) * 3.6;
  mostrar("VELOCIDADE MEDIA", String(kmh, 1) + " km/h",
          "tempo: " + String(s * 1000, 0) + " ms");

  while (bloqueado(PORTAO1) || bloqueado(PORTAO2)) {}
  delay(500);
}
