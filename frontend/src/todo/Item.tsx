import React, { memo } from 'react';
import { IonDatetime, IonItem, IonLabel } from '@ionic/react';
import { getLogger } from '../core';
import { ItemProps } from './ItemProps';

const log = getLogger('Item');

interface ItemPropsExt extends ItemProps {
  onEdit: (id?: string) => void;
}

const Item: React.FC<ItemPropsExt> = ({ id, name, description, director, date, onEdit }) => {
  return (
    <IonItem onClick={() => onEdit(id)}>
      <IonLabel>{name}</IonLabel>
      <IonLabel>{description}</IonLabel>
      <IonLabel>{director}</IonLabel>
    </IonItem>
  );
};

export default memo(Item);
