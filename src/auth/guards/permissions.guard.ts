// Arquitectura: Guardia de autorización de grano fino que evalúa si el usuario posee el permiso exacto (extraído del JWT) para acceder a la ruta.
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.get<string[]>('permissions', context.getHandler());

    if (!requiredPermissions) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ user?: { role?: string; permissions?: string[] } }>();
    const user = request.user;

    if (!user || !user.permissions) {
      throw new ForbiddenException('No tienes credenciales válidas para esta acción');
    }

    const hasPermission = requiredPermissions.some((permission) =>
      user.permissions?.includes(permission)
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `Tu rol (${user.role}) no tiene el permiso necesario para hacer esto.`
      );
    }

    return true;
  }
}
