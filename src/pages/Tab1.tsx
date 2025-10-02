import { IonAvatar, IonContent, IonHeader, IonLabel, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Tab1.css';
import mifoto from '../assets/mifoto.jpg';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle slot='start'>Mi perfil</IonTitle>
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
          justifyContent: 'center',
          height: '100%',
          textAlign: 'center',
          padding: '20px'
        }}
        >
        <IonAvatar style={{margin: '20px auto', width: '450px', height: '450px'}}>
          <img src={mifoto} alt="Mi foto"/>

          <IonLabel>
            <h1 style={{margin: '10 px'}}>Kevin Daniel Ortega Perez</h1>
            <h1>20231552@itla.edu.do</h1>
            <h1>2023-1552</h1>
            
          </IonLabel>
        </IonAvatar>
        </div>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 1</IonTitle>
          </IonToolbar>
        </IonHeader>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
