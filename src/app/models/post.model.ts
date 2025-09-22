// Representa un aviso/publicación creado por el usuario.
export interface Post {
id: string; // UUID v4 o similar
title: string; // título (min 5)
description: string; // descripción (min 20)
photoDataUrl?: string; // imagen en base64 (opcional)
createdAt: string; // ISO string; se asigna automáticamente
}