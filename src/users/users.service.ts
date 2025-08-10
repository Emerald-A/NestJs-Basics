import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        { "id": 1, "name": "Alice green", "email":"alicegreen@gmail.com", "role": 'ENGINEER' },
        { "id": 2, "name": "Bob brown", "email":"bobbrown@gmail.com", "role": 'INTERN' },
        { "id": 3, "name": "Charlie black", "email": "charlieblack@gmail.com", "role": 'INTERN' },
        { "id": 4, "name": "Cody Simpson", "email": "codysimpson@gmail.com", "role": 'INTERN' },
        { "id": 5, "name": "Micarly arkly", "email":"micarlyarkly@gmail.com", "role": 'ADMIN' },
    ];

    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        if (role) {
            const rolesArray = this.users.filter(users => users.role === role);
            if (rolesArray.length === 0) {
                throw new NotFoundException(`No users found with role ${role}`);
            } 
            return rolesArray;
        }
        return this.users;
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id);
        if (!user) throw new NotFoundException(`User with ID ${id} not found`);
        return user;
    }

    create(createUserDto: CreateUserDto) {
        const usersByHighestId = [ ...this.users ].sort((a, b) => b.id - a.id);
        const newUser = {
            id: usersByHighestId[0].id + 1,
            ...createUserDto
        };
        this.users.push(newUser);
        return newUser;
    }
    update(id: number, updateUserDto: UpdateUserDto) {
        this.users = this.users.map(user => {
            if (user.id === id) {
                return { ...user, ...updateUserDto };
            }
            return user;
        });
        return this.findOne(id);
    }
    delete(id: number) {
        const removedUser = this.findOne(id);
        this.users = this.users.filter(user => user.id !== id);
        return removedUser;
    }
}
