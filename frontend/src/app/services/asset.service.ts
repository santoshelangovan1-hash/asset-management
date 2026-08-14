import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Asset } from '../models/asset';

@Injectable({
  providedIn: 'root'
})
export class AssetService {

  private apiUrl = 'http://localhost:3000/api/assets';

  constructor(private http: HttpClient) {}

  getAssets(
    search?: string,
    category?: string,
    status?: string
  ): Observable<Asset[]> {

    let params = new HttpParams();

    if (search) {
      params = params.set('search', search);
    }

    if (category) {
      params = params.set('category', category);
    }

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<Asset[]>(this.apiUrl, { params });
  }

  createAsset(asset: Asset): Observable<Asset> {
    return this.http.post<Asset>(
      this.apiUrl,
      asset
    );
  }

  updateAsset(id: string, asset: Asset): Observable<Asset> {
    return this.http.put<Asset>(
      `${this.apiUrl}/${id}`,
      asset
    );
  }

  deleteAsset(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

}