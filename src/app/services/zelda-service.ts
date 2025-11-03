import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreaturesRes } from 'common/zelda/CreaturesInterface';
import { environment } from 'environment/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ZeldaService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly URL = environment.apiUrl;

  getCriatures(): Observable<CreaturesRes> {
    return this.http.get<CreaturesRes>(this.URL);
  }
  
}
