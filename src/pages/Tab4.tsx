import { IonContent, IonHeader, IonInput, IonItem, IonList, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab4.css';
import { useState } from 'react';

const Tab4: React.FC = () => {
  
  const[numero, setNumero] = useState<number | null>(null);

  const handleChanges = (e: any) => setNumero(parseInt(e.detail.value, 10));
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 4</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div
        style={{
         display: "flex",
         flexDirection: "column",
         height: '100%',
         textAlign: "center",
         padding: '20px' 

        }}>
          
          <IonItem>
            <IonInput
              type="number"
              placeholder='Introduzca un numero'
              style={{textAlign: "Center"}}
              onIonChange={handleChanges}
            >

            </IonInput>
          </IonItem>

          {numero !== null && (
            <IonList>

            {[...Array(13)].map((_, i) =>(
              <IonText key = {i}>
                <p>
                {i + 1} x {numero}  = {numero * (i + 1)}
                </p>
              </IonText>
            ))}
            </IonList>
          )}

        </div>
        <h1>Hola mundo</h1>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 4</IonTitle>
          </IonToolbar>
        </IonHeader>
      </IonContent>
    </IonPage>
  );
};

export default Tab4;
