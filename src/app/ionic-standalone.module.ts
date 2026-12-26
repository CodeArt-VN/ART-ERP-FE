import { NgModule } from '@angular/core';
import {
  IonAccordion, IonAccordionGroup, IonApp, IonAvatar, IonBackButton,
  IonBadge, IonBreadcrumb, IonBreadcrumbs, IonButton, IonButtons,
  IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
  IonCheckbox, IonChip, IonCol, IonContent, IonDatetime,
  IonFab, IonFabButton, IonFabList, IonFooter, IonGrid, IonHeader,
  IonIcon, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonInput,
  IonItem, IonItemDivider, IonItemOption, IonItemOptions, IonItemSliding,
  IonLabel, IonList, IonListHeader, IonMenu, IonMenuButton, IonMenuToggle,
  IonModal, IonNote, IonPopover, IonProgressBar, IonRadio, IonRadioGroup,
  IonRange, IonRefresher, IonRefresherContent, IonReorder, IonReorderGroup,
  IonRouterOutlet, IonRow, IonSearchbar, IonSegment, IonSegmentButton,
  IonSelect, IonSelectOption, IonSpinner, IonSplitPane,
  IonTab, IonTabBar, IonTabButton, IonTabs, IonText, IonTextarea,
  IonThumbnail, IonTitle, IonToggle, IonToolbar,
  IonRouterLink, IonRouterLinkWithHref,
} from '@ionic/angular';

const IONIC = [
  IonAccordion, IonAccordionGroup, IonApp, IonAvatar, IonBackButton,
  IonBadge, IonBreadcrumb, IonBreadcrumbs, IonButton, IonButtons,
  IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,
  IonCheckbox, IonChip, IonCol, IonContent, IonDatetime,
  IonFab, IonFabButton, IonFabList, IonFooter, IonGrid, IonHeader,
  IonIcon, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonInput,
  IonItem, IonItemDivider, IonItemOption, IonItemOptions, IonItemSliding,
  IonLabel, IonList, IonListHeader, IonMenu, IonMenuButton, IonMenuToggle,
  IonModal, IonNote, IonPopover, IonProgressBar, IonRadio, IonRadioGroup,
  IonRange, IonRefresher, IonRefresherContent, IonReorder, IonReorderGroup,
  IonRouterOutlet, IonRow, IonSearchbar, IonSegment, IonSegmentButton,
  IonSelect, IonSelectOption, IonSpinner, IonSplitPane,
  IonTab, IonTabBar, IonTabButton, IonTabs, IonText, IonTextarea,
  IonThumbnail, IonTitle, IonToggle, IonToolbar,
  IonRouterLink, IonRouterLinkWithHref,
];

@NgModule({
  imports: IONIC,
  exports: IONIC,
})
export class IonicStandaloneModule {}
