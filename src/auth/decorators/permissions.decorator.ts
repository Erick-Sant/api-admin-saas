//! Arquitectura: Decorador personalizado que inyecta una matriz de permisos requeridos en los metadatos de la ruta para ser evaluados por el Guard.
import { SetMetadata } from '@nestjs/common';

export const Permissions = (...permissions: string[]) => SetMetadata('permissions', permissions);
