import express from 'express';
import { AppError } from '../utils/AppError.js';
import { validate } from '../middleware/validate.js';
import {
    createPostSchema,
    updatePostSchema,
    getPostSchema,
    listPostsSchema
} from '../schemas/postSchema.js';

const router = express.Router();

let nextId = 2
const posts = [
    {id:1, title:'First Post', content: 'Hello from Dhairya', author:'Dhairya'},
];

router.get('/', validate(listPostsSchema), (req,res)=>{
    const {author} = req.validated.query;

    const filtered = author ?
    posts.filter((p)=> p.author.toLowerCase() === author.toLowerCase())
    : posts;

    res.json({count:filtered.length, data: filtered})
});

router.get('/:id', validate(getPostSchema), async (req,res)=>{
    const {id} = req.validated.params;
    const post = posts.find((p)=> p.id === id);

    if(!post){
        throw new AppError(`Post with ID ${id} not found`, 404);
    }
    res.json({data: post});
});

router.post('/', validate(createPostSchema), (req,res)=>{
    const {title, content, author } = req.validated.body;

    const newPost = {id:nextId++, title, content, author};
    posts.push(newPost);

    res.status(201).json({data:newPost});
});

router.patch('/:id', validate(updatePostSchema), (req,res)=>{
    const {id} = req.validated.params;
    const post = posts.find((p)=>p.id === id);

    if(!post){
        throw new AppError(`Post with ID ${id} not found`, 404);
    }

    if (req.validated.body.title) post.title =req.validated.body.title;
    if (req.validated.body.content) post.content =req.validated.body.content;

    res.json({data: post});
});

router.delete('/:id', validate(getPostSchema), (req,res)=>{
    const {id} = req.validated.params;
    const index = posts.findIndex((p)=> p.id === id);

    if(index === -1){
        throw new AppError(`Posts with ID ${id} not found`, 404);
    }
    posts.splice(index,1);
    res.status(204).send();
});

export default router;
