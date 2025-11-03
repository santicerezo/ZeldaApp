import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule, IonModal } from '@ionic/angular';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { ZeldaService } from 'src/app/services/zelda-service';
import { Creature } from 'common/zelda/CreaturesInterface';
import { addIcons } from 'ionicons';
import { close, heart } from 'ionicons/icons';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-criaturas',
  templateUrl: './criaturas.page.html',
  styleUrls: ['./criaturas.page.scss'],
  standalone: true,
  imports: [HeaderComponent, CommonModule, FormsModule, IonicModule],
})
export class CriaturasPage implements OnInit {
  private readonly modalCtrl: ModalController = inject(ModalController);
  private readonly ZS: ZeldaService = inject(ZeldaService);
  creaturesList!: Creature[];

  constructor() {
    addIcons({ close, heart });
  }

  ngOnInit() {
    this.getCreatures();
  }

  getCreatures() {
    this.ZS.getCriatures().subscribe({
      next: (value) => {
        this.creaturesList = value.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  cancel() {
    this.modalCtrl.dismiss(null, 'cancel');
  }
  heartCounter(heartParam?: number) {
    console.log('Olaaa');
    if (heartParam) {
      if (heartParam % 1 != 0) {
        return [].constructor(heartParam);
      } else {
        return [].constructor(0);
      }
    }
    return [].constructor(0);
  }
}
