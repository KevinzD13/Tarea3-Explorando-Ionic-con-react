import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonInput, IonButton, IonText } from '@ionic/react';

const NumerosALetras = (num: number): string => {
  if (num < 1 || num > 1000) return 'Número fuera de rango';

  const unidades = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const especiales = ["diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
  const decenas = ["", "", "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const centenas = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

  if (num === 1000) return "mil";
  if (num === 100) return "cien";

  let texto = "";
  let c = Math.floor(num / 100);
  let d = Math.floor((num % 100) / 10);
  let u = num % 10;

  if (c > 0) texto += centenas[c] + " ";
  if (d === 1) {
    texto += especiales[u];
  } else if (d === 2 && u > 0) {
    texto += "veinti" + unidades[u];
  } else {
    if (d > 2) texto += decenas[d] + (u > 0 ? " y " : "");
    if (u > 0) texto += unidades[u];
  }

  return texto.trim();
};

const TabTraductor: React.FC = () => {
  const [numero, setNumero] = useState<number | undefined>();
  const [resultado, setResultado] = useState<string>("");

  const handleConvert = () => {
    if (numero) setResultado(NumerosALetras(numero));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Traductor de Números a Letras</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonInput
          type="number"
          placeholder="Ingresa un número del 1 al 1000"
          value={numero}
          onIonChange={e => setNumero(parseInt(e.detail.value!, 10))}
        />
        <IonButton expand="block" onClick={handleConvert}>Convertir</IonButton>

        {resultado && (
          <IonText>
            <p>Resultado: {resultado}</p>
          </IonText>
        )}
      </IonContent>
    </IonPage>
  );
};

export default TabTraductor;
