import { Injectable } from '@angular/core';
import { Utils } from '../utils/Utils';

@Injectable({
    providedIn: 'root'
})
export class LocalStorageService {

    public storeToken(token: string): void {
        sessionStorage.setItem('token', token);
    }

    public getToken(): string | null {
        return sessionStorage.getItem('token');
    }

    public setSessionStorage(key: string, data: any): void {
        sessionStorage.setItem(key, JSON.stringify(data));
    }

    public getSessionStorage(key: string): any {
        let systemData: any = sessionStorage.getItem(key);
        return ( !Utils.isNullOrUndefined(systemData) ) ? JSON.parse(systemData):null;
    }

    public getSystem(): any[] | null {
        let systemData: any = sessionStorage.getItem('systemData');
        return ( !Utils.isNullOrUndefined(systemData) ) ? JSON.parse(systemData):null;
    }

    public get getUserData() {
        let userData: any = sessionStorage.getItem('userData');

        return ( !Utils.isNullOrUndefined(userData) ) ? JSON.parse(userData):null;
    }

    public clearSessionStorage(): void {
        sessionStorage.clear();
    }

    public get currentInstance(): string | null {
        return sessionStorage.getItem('instanceName');
    }

}
