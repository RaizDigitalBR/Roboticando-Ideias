// Roboticando Ideias - Distancia ao vivo na tela OLED
// Sensor HC-SR04 + Display OLED 0.96" I2C (SSD1306)
// Bibliotecas: Adafruit SSD1306 e Adafruit GFX

#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 tela(128, 64, &Wire, -1);

const int TRIG = 7;  // pino que manda o som
const int ECHO = 6;  // pino que escuta o eco

long medirDistancia() {
  digitalWrite(TRIG, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);

  long duracao = pulseIn(ECHO, HIGH, 25000);
  if (duracao == 0) return -1;  // nada na frente

  // o som leva ~58 microssegundos pra ir e voltar 1 cm
  return duracao / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  tela.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  tela.setTextColor(SSD1306_WHITE);
}

void loop() {
  long d = medirDistancia();

  tela.clearDisplay();
  tela.setTextSize(1);
  tela.setCursor(0, 0);
  tela.println("DISTANCIA");

  tela.setTextSize(4);
  tela.setCursor(0, 22);
  if (d < 0 || d > 400) {
    tela.println("---");
  } else {
    tela.print(d);
    tela.setTextSize(2);
    tela.println("cm");
  }

  tela.display();
  delay(100);
}
