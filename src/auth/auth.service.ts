// Arquitectura: Servicio central de autenticación que extrae los permisos exactos del usuario y los inyecta en el payload del JWT.
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService
  ) {}

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Tu cuenta ha sido desactivada. Contacta a soporte.');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    if (!user.roles || user.roles.length === 0) {
      throw new UnauthorizedException('No tienes un rol de acceso asignado en el sistema.');
    }

    const userPermissions = user.roles.flatMap(
      (role) => role.permissions?.map((p) => p.name) || []
    );

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.roles[0].name,
      permissions: userPermissions
    };

    return {
      access_token: this.jwtService.sign(payload)
    };
  }

  refreshToken(user: { userId: number; email: string; role: string; permissions: string[] }) {
    const payload = {
      sub: user.userId,
      email: user.email,
      role: user.role,
      permissions: user.permissions
    };
    return {
      access_token: this.jwtService.sign(payload)
    };
  }
}
