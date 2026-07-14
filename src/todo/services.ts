import { Status } from './enums';
import { Task } from './models';

export function createTask(title: string, description: string): Task {
    const id = Math.floor(Math.random() * 1000); // Generate a random ID
    return {
        id,
        title,
        description,
        status: Status.Todo,
    };
};

export function completeTask(id: number): void {
    
};