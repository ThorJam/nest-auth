import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { User } from './schema/schema.user';
import { InjectModel } from '@nestjs/mongoose'
import { CreateUserDto } from './dto/create-user.dto';


@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name) private readonly UserModel: Model<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const createdUser = new this.UserModel(createUserDto);
    return createdUser.save();
  }

  async findOneByEmail(email: string): Promise<User | null> {
    return this.UserModel.findOne({ email }).exec();
  }


  async findAll() : Promise<User[]> {
    return this.UserModel.find().exec();
  } 

  async findByName(name: string): Promise<User[]> {
    return this.UserModel.find({ name: { $regex: name, $options: 'i' } }).exec();
  }

  async findById(id: string) : Promise<User | null> {
    return this.UserModel.findById(id).exec();
  }

  

  async remove(id: string) : Promise<User | null> {
    return this.UserModel.findByIdAndDelete(id).exec();
  }
}