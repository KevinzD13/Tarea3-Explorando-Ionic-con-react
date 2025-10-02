import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab5.css';

const Tab5: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Experiencia personal</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div
        style={{textAlign: "center"}}>
        <h1>Mi experiencia personal</h1>
        <p>Aqui les comparto el video explicando como fue mi experiencia al realizar la tarea</p>
        </div>
    
       
        
    <div style={{width: "100%", height: "70vh" }}>
        <iframe
        src='https://youtube.com/embed/q04uJVzBI1M'
        title="Experiencia Personal"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              width: "100%",
              height: "100%"
            }}
>
        
        </iframe>
         </div>
          
     
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 5</IonTitle>
          </IonToolbar>
        </IonHeader>
      </IonContent>
    </IonPage>
  );
};

export default Tab5;
95