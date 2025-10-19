import React, { useCallback, useContext, useEffect, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonLoading,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { getLogger } from '../core';
import { ItemContext } from './ItemProvider';
import { RouteComponentProps } from 'react-router';
import { ItemProps } from './ItemProps';

const log = getLogger('ItemEdit');

interface ItemEditProps extends RouteComponentProps<{
  id?: string;
}> {}

const ItemEdit: React.FC<ItemEditProps> = ({ history, match }) => {
  const { items, saving, savingError, saveItem } = useContext(ItemContext);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [director, setDirector] = useState('');
  const [date, setDate] = useState(new Date());
  const [item, setItem] = useState<ItemProps>();

  useEffect(() => {
    log('useEffect');
    const routeId = match.params.id || '';
    const item = items?.find(it => it.id === routeId);

    setItem(item);
    if (item) {
      setName(item.name);
      setDescription(item.description);
      setDate(item.date);
      setDirector(item.director);
    }
  }, [match.params.id, items]);

  const handleSave = useCallback(() => {
    const editedItem = item ? { ...item, name, description, director, date } : { name, description, director, date };
    saveItem && saveItem(editedItem).then(() => history.goBack());
  }, [item, saveItem, name, description, director, history]);
  log('render');
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Edit Movie</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={handleSave}>
              Save
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonInput placeholder='name' value={name} onIonChange={e => setName(e.detail.value || '')} />
        <IonInput placeholder='description' value={description} onIonChange={e => setDescription(e.detail.value || '')} />
        <IonInput placeholder='director' value={director} onIonChange={e => setDirector(e.detail.value || '')} />
        <IonLoading isOpen={saving} />
        {savingError && (
          <div>{savingError.message || 'Failed to save item'}</div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default ItemEdit;
