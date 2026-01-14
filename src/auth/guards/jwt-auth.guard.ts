import {
    Injectable,
    ExecutionContext,
    UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    //Aqui passport toma control y llama a JWTStrategy 
    canActivate(context: ExecutionContext) {
        const request = context.switchToHttp().getRequest();
        try {
            return super.canActivate(context);
        } catch (error) {
            throw new UnauthorizedException();
        }
    }

    //Si token es inválido, vencido o inexistente
    handleRequest(err, user, info) {
        if (err || !user) {
            throw err || new UnauthorizedException('Token inválido o expirado');
        }
        return user;
    }
}   