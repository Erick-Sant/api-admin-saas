// Arquitectura: Controlador público y protegido que expone los endpoints para el ciclo de vida de la sesión, incluyendo el manejo de permisos en el refresh token.
import { Controller, Post, Body, UseGuards, Request, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @Post('refresh')
  refresh(
    @Request() req: { user: { userId: number; email: string; role: string; permissions: string[] } }
  ) {
    return this.authService.refreshToken(req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @Post('logout')
  logout() {
    return { message: 'Sesión terminada. El cliente debe eliminar el token.' };
  }
}
