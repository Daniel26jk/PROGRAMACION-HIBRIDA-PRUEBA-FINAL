import { Injectable, signal } from '@angular/core';
import { Post } from '../models/post.model';
import { StorageService } from './storage.service';

/**
 * Servicio de dominio para gestionar publicaciones.
 * - Mantiene el estado reactivo en memoria (signal).
 * - Persiste usando Capacitor Preferences vía StorageService.
 * - Incluye logs y manejo básico de errores.
 */
@Injectable({ providedIn: 'root' })
export class PostsService {
  /** Estado reactivo en memoria (lista de publicaciones) */
  posts = signal<Post[]>([]);

  constructor(private storage: StorageService) {}

  /**
   * Carga las publicaciones persistidas al iniciar la app/página.
   */
  async init(): Promise<void> {
    try {
      const persisted = await this.storage.load<Post[]>([]);
      const safe = Array.isArray(persisted) ? persisted : [];
      this.posts.set(safe);
      console.log('[PostsService] init -> cargados:', safe.length);
    } catch (err) {
      console.error('[PostsService] init error:', err);
      this.posts.set([]);
    }
  }

  /**
   * Agrega una nueva publicación.
   * - Genera id único y fecha automática.
   * - Inserta al inicio de la lista.
   * - Persiste la lista completa.
   */
  async add(post: Omit<Post, 'id' | 'createdAt'>): Promise<Post> {
    const newPost: Post = {
      id: this.createId(),
      createdAt: new Date().toISOString(),
      ...post
    };

    try {
      const list = [newPost, ...this.posts()];
      this.posts.set(list);
      await this.storage.save(list);
      console.log('[PostsService] add -> guardado:', newPost.id, 'total:', list.length);
      return newPost;
    } catch (err) {
      console.error('[PostsService] add error:', err);
      // Si falló la persistencia, intentamos revertir el estado en memoria
      const reverted = this.posts().filter(p => p.id !== newPost.id);
      this.posts.set(reverted);
      throw err;
    }
  }

  /**
   * Elimina una publicación por id.
   * - Actualiza el estado y persiste.
   */
  async remove(id: string): Promise<void> {
    try {
      const before = this.posts().length;
      const list = this.posts().filter(p => p.id !== id);
      this.posts.set(list);
      await this.storage.save(list);
      console.log('[PostsService] remove -> eliminado:', id, 'total:', list.length, '(antes:', before + ')');
    } catch (err) {
      console.error('[PostsService] remove error:', err);
      // No sabemos el estado anterior exacto sin snapshot; como medida mínima volvemos a cargar de storage.
      await this.safeReload();
    }
  }

  /**
   * Recarga desde storage en caso de inconsistencias.
   */
  private async safeReload(): Promise<void> {
    try {
      const persisted = await this.storage.load<Post[]>([]);
      this.posts.set(Array.isArray(persisted) ? persisted : []);
      console.log('[PostsService] safeReload -> total:', this.posts().length);
    } catch (e) {
      console.error('[PostsService] safeReload error:', e);
    }
  }

  /**
   * Genera un id único. Usa crypto.randomUUID si está disponible.
   */
  private createId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    // Fallback simple (suficiente para app local)
    return 'p_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }
}
