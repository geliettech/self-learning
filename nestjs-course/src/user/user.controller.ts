import { Controller, Get } from '@nestjs/common';

// @Get ('all')      // GET /User/all
// @Get (':id')      // GET /User/:id - dynamic segment
// @Post ()           // POST /User
// @Put (':id')      // PUT /User/:id
// @Delete (':id')   // DELETE /User/:id

@Controller('user')
export class UserController {
    //GET /User
    @Get()
    getUser() {
        return [
            { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
            { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' }
        ]
    }
}
