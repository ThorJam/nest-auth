import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserSchema = HydratedDocument<User>;

@Schema()
export class User {
  
@Prop()
name: string;

@Prop({unique:true})
email: string;

@Prop()
password: string;

@Prop({default:'user'})
role: string;

@Prop()
deletedAt: Date;



}

export  const UserSchema = SchemaFactory.createForClass(User);