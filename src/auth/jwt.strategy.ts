// Arquitectura: Estrategia JWT que desencripta el token, valida la firma y extrae el rol y los permisos (RBAC) para inyectarlos en la petición global (req.user).
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'clave_de_respaldo'
    });
  }

  validate(payload: { sub: number; email: string; role: string; permissions: string[] }) {
    return {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      permissions: payload.permissions
    };
  }
}
