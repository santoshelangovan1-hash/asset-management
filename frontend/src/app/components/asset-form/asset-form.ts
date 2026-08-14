import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Asset } from '../../models/asset';
import { AssetService } from '../../services/asset.service';

@Component({
  selector: 'app-asset-form',
  imports: [ReactiveFormsModule],
  templateUrl: './asset-form.html',
  styleUrl: './asset-form.css'
})
export class AssetForm {

  @Input() assetToEdit: Asset | null = null;

  @Output() assetSaved = new EventEmitter<void>();

  assetForm;

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private assetService: AssetService
  ) {

    this.assetForm = this.fb.group({
      assetTag: ['', Validators.required],
      assetName: ['', Validators.required],
      category: ['', Validators.required],
      serialNumber: [''],
      status: ['Available', Validators.required],
      location: [''],
      purchaseCost: [
        null as number | null,
        [
          Validators.required,
          Validators.min(0)
        ]
      ]
    });

  }

  ngOnChanges(): void {

    if (this.assetToEdit) {

      this.assetForm.patchValue({
        assetTag: this.assetToEdit.assetTag,
        assetName: this.assetToEdit.assetName,
        category: this.assetToEdit.category,
        serialNumber: this.assetToEdit.serialNumber,
        status: this.assetToEdit.status,
        location: this.assetToEdit.location,
        purchaseCost: this.assetToEdit.purchaseCost
      });

    }

  }

  submitAsset(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (this.assetForm.invalid) {
      this.assetForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const asset = this.assetForm.getRawValue();

    if (this.assetToEdit) {

      this.assetService
        .updateAsset(this.assetToEdit._id!, asset as any)
        .subscribe({

          next: () => {

            this.isSubmitting = false;

            this.successMessage =
              'Asset updated successfully.';

            this.assetSaved.emit();

          },

          error: (error) => {

            this.isSubmitting = false;

            console.error(
              'Failed to update asset:',
              error
            );

            this.errorMessage =
              error?.error?.error ||
              'Failed to update asset.';

          }

        });

    } else {

      this.assetService
        .createAsset(asset as any)
        .subscribe({

          next: () => {

            this.isSubmitting = false;

            this.successMessage =
              'Asset created successfully.';

            this.assetForm.reset({
              assetTag: '',
              assetName: '',
              category: '',
              serialNumber: '',
              status: 'Available',
              location: '',
              purchaseCost: null
            });

            this.assetSaved.emit();

          },

          error: (error) => {

            this.isSubmitting = false;

            console.error(
              'Failed to create asset:',
              error
            );

            this.errorMessage =
              error?.error?.error ||
              'Failed to create asset.';

          }

        });

    }

  }

}