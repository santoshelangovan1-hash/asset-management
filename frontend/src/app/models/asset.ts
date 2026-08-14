export interface Asset {
  _id?: string;
  assetTag: string;
  assetName: string;
  category: string;
  serialNumber?: string;
  manufacturer?: string;
  model?: string;
  purchaseDate?: string;
  purchaseCost?: number;
  status: string;
  location?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}