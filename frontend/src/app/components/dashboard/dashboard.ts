import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { Asset } from '../../models/asset';
import { AssetService } from '../../services/asset.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  assets: Asset[] = [];

  totalAssets = 0;
  availableAssets = 0;
  assignedAssets = 0;
  maintenanceAssets = 0;
  retiredAssets = 0;
  lostAssets = 0;
  laptopAssets = 0;
  desktopAssets = 0;
  monitorAssets = 0;
  mobileAssets = 0;
  otherAssets = 0;

  constructor(
    private assetService: AssetService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {

    this.assetService.getAssets().subscribe({

      next: (data) => {

        this.assets = data;

        this.totalAssets = data.length;

        this.availableAssets = data.filter(
          asset => asset.status === 'Available'
        ).length;

        this.assignedAssets = data.filter(
          asset => asset.status === 'Assigned'
        ).length;

        this.maintenanceAssets = data.filter(
  asset => asset.status === 'Maintenance'
).length;

        this.retiredAssets = data.filter(
          asset => asset.status === 'Retired'
        ).length;

        this.lostAssets = data.filter(
        asset => asset.status === 'Lost'
        ).length;
this.laptopAssets = data.filter(
  asset => asset.category === 'Laptop'
).length;

this.desktopAssets = data.filter(
  asset => asset.category === 'Desktop'
).length;

this.monitorAssets = data.filter(
  asset => asset.category === 'Monitor'
).length;

this.mobileAssets = data.filter(
  asset => asset.category === 'Mobile'
).length;

this.otherAssets = data.filter(
  asset =>
    !['Laptop', 'Desktop', 'Monitor', 'Mobile'].includes(asset.category)
).length;

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error(
          'Failed to load dashboard data:',
          error
        );
      }

    });
  }
}