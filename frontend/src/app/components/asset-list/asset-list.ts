import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { Asset } from '../../models/asset';
import { AssetService } from '../../services/asset.service';
import { FormsModule } from '@angular/forms';
import { AssetForm } from '../asset-form/asset-form';

@Component({
  selector: 'app-asset-list',
  imports: [FormsModule, AssetForm],
  templateUrl: './asset-list.html',
  styleUrl: './asset-list.css'
})
export class AssetList implements OnInit {

  assets: Asset[] = [];

  searchTerm = '';
  selectedCategory = '';
  selectedStatus = '';

  isLoading = false;

  selectedAsset: Asset | null = null;

  constructor(
    private assetService: AssetService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAssets();
  }

  loadAssets(): void {
    this.isLoading = true;

    this.assetService
      .getAssets(
        this.searchTerm,
        this.selectedCategory,
        this.selectedStatus
      )
      .subscribe({
        next: (data) => {
          this.assets = data;
          this.isLoading = false;
          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Failed to load assets:', error);
          this.assets = [];
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      });
  }

  editAsset(asset: Asset): void {
    this.selectedAsset = asset;
  }

  onAssetSaved(): void {
    this.selectedAsset = null;
    this.loadAssets();
  }
  deleteAsset(asset: Asset): void {

  const confirmed = confirm(
    `Are you sure you want to delete "${asset.assetName}"?`
  );

  if (!confirmed) {
    return;
  }

  this.assetService
    .deleteAsset(asset._id!)
    .subscribe({

      next: () => {
        this.loadAssets();
      },

      error: (error) => {
        console.error('Failed to delete asset:', error);
      }

    });
  }}