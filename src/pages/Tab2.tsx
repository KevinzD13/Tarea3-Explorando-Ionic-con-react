import { IonContent, IonHeader, IonInput, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab3.css';
import { useState } from 'react';

const Tab3: React.FC = () => {

  const [num1, setNum1] = useState<number | null>(null);
  const [num2, setNum2] = useState<number | null>(null);

  const handleChange1 = (e: any) => setNum1(parseInt(e.detail.value) || null)
  const handleChange2 = (e: any) => setNum2(parseInt(e.detail.value) || null)


  const resultado = num1 !== null && num2 !== null ? (num1 + num2)  : null;
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle slot='start'>Numeros</IonTitle>
        <IonTitle style={{textAlign: "center"}}>Kevin Daniel Ortega Perez</IonTitle>
        <IonTitle slot='end'>2023-1552</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignContent: 'center',
          height: '100%',
          textAlign: 'center',
          padding: '20px'
        }}>
          <IonInput type='number' placeholder='Inserta el numero 1' style={{textAlign: "center"}} onIonChange={handleChange1}></IonInput>
          <IonInput type='number' placeholder='Inserta el numero 2' style={{textAlign: "center"}} onIonChange={handleChange2}></IonInput>

        <div
          style={{
            textAlign: "center",
            marginTop: "20px"
          }}>
          
          <IonText>
            <p>El tomal de la suma es: {resultado}</p>
          </IonText>
        </div>
        </div>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Numeros</IonTitle>
          </IonToolbar>
        </IonHeader>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
