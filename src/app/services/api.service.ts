import { Injectable } from '@angular/core';
import { catchError, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class ApIService {

    serverUrl = "http://localhost:4162/api/";

    constructor(private http: HttpClient) { }

    get(url: string) {
        return this.http.get(this.serverUrl + url, { withCredentials: true })
            .pipe(map(data => {
                return data;
            }));
    }

    post(url: string, body: any) {
        return this.http.post(this.serverUrl + url, body, { withCredentials: true })
            .pipe(map(data => {
                return data;
            }));
    }

    put(url: string, id: number, body: any) {
        return this.http.put(`${this.serverUrl + url}/${id}`, body, { withCredentials: true })
            .pipe(map(data => {
                return data;
            }));
    }

    delete(url: string, id: number) {
        return this.http.delete(`${this.serverUrl + url}/${id}`, { withCredentials: true })
            .pipe(map(data => {
                return data;
            }));


    }


}