import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot('mongodb+srv://admin:1234@cluster0.bceh9os.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'), UsersModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
