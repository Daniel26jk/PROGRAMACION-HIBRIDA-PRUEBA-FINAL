import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';


@Injectable({ providedIn: 'root' })
export class StorageService {
private readonly KEY = 'peor-es-nada-posts';


// Guarda un arreglo de publicaciones como JSON
async save<T>(data: T): Promise<void> {
await Preferences.set({ key: this.KEY, value: JSON.stringify(data) });
}


// Obtiene el arreglo de publicaciones, o [] si no existe
async load<T>(fallback: T): Promise<T> {
const { value } = await Preferences.get({ key: this.KEY });
return value ? (JSON.parse(value) as T) : fallback;
}


async clear(): Promise<void> {
await Preferences.remove({ key: this.KEY });
}
}