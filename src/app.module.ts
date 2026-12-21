import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { SaferModule } from './safer/safer.module.js';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UploadfileModule } from './uploadfile/uploadfile.module.js';
import { ConverionsVtpService } from './shared/services/converions-vtp/converions-vtp.service.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({ 
      inject: [ConfigService], 
      useFactory: (config: ConfigService) => ({ 
        uri: config.getOrThrow<string>('MONGODB_URI') 
      }) 
    }),
    UsersModule,
    AuthModule,
    SaferModule,
    UploadfileModule,
],
  controllers: [AppController],
  providers: [AppService, ConverionsVtpService],
})
export class AppModule {}
