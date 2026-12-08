import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt'

@Module({
  providers: [AuthService],
  controllers: [AuthController],
imports:[
  JwtModule.registerAsync({
    global: true,
    useFactory: () => ({
      secret:process.env.JWT_SECRET,
      signOptions:{expiresIn: "1d"},
    }),
  }),
],
})
export class AuthModule {}
