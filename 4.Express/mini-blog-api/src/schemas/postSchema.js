import {z} from 'zod';

export const createPostSchema = z.object({
    body: z.object({
        title: z.string().min(3, ' Title must be 3 characters long'),
        content: z.string().min(10, 'Content must be 10 characters long'),
        author: z.string().min(2,'Author name is required'),
    }),
});

export const updatePostSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().positive('Id must be positive'),
    }),
    body: z.object({
        title: z.string().min(3).optional(),
        content: z.string().min(10).optional(),
    }),
});

export const getPostSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().positive('ID must be a positive number'),
    }),
});

export const listPostsSchema = z.object({
    query: z.object({
        author: z.string().optional(),
    }),
});
