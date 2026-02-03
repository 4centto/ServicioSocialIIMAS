import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../environment/environment';
import { Data } from '../interfaces/data.interface';
import { Maps } from '../interfaces/map.interface';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiRequestService {

    private http = inject(HttpClient)

    requestLoading = signal(false)
    apiData = signal<Data | null>(null)
    apiMaps = signal<Maps | null>(null)

    uploadFile(file: File | null) {

        if (!file) return;

        this.requestLoading.set(true)

        const formData = new FormData()
        formData.append('file', file)

        return this.http.post<Data>(`${environment.apiUrl}/upload`, formData)
    }

    getMaps() {
        return this.http.post<Maps>(
            `${environment.apiUrl}/generate_maps`,
            {}, // cuerpo vacío porque tu fetch no mandaba body
            {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            }
        ).pipe(
            catchError((err) => {
                const errorMsg = err?.error?.error || `Error del servidor: ${err.status}`;
                return throwError(() => new Error(errorMsg));
            })
        );
    }

    getDownloads(
        completitud: string,
        preview: string
    ): Observable<Blob> {
        return this.http.post(`${environment.apiUrl}/download_file`, {
            completitud,
            preview
        }, {
            responseType: 'blob'
        })
    }

}