import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
//!SE ENCARGA DE ENCAPSULAR LOS DATOS DE NUESTRA BD//
export interface StandardResponse<T> {
  ok: boolean;
  message: string;
  data: T | null;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<StandardResponse<T>> {
    return next.handle().pipe(
      map((data: T) => ({
        ok: true,
        message: 'Operacion exitosa.',
        data: data ? data : null
      }))
    );
  }
}
