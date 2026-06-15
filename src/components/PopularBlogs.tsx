import { MessageCircle, ThumbsUp } from 'lucide-react';
import React from 'react'

const PopularBlogs = () => {
    const blogs = [
        {
            title: "My Amazing Blog Title 1",
            author: "Jordan",
            likes: 124,
            comments: 44,
        },
        {
            title: "My Amazing Blog Title 2",
            author: "John",
            likes: 100,
            comments: 10,
        },
        {
            title: "My Amazing Blog Title 2",
            author: "John",
            likes: 100,
            comments: 10,
        },
    ];
  return (
    <div className='bg-white p-5 w-[23rem] mt-4 border ml-5 rounded'>
        <h2 className='text-xl font-bold mb-5'>Popular Blogs</h2>
        <ul>
            {blogs.map((blog, index) => (
                <li className='mb-4' key={index}>
                    <div className="flex justify-between items-center">
                        <span className='font-bold mb-2'>{blog.title}</span>
                    </div>
                    <span className='text-gray-600'>Publish by {blog.author}</span>
                    <div className="flex items-center mt-2">
                        <MessageCircle />
                        <span className='text-gray-500 mr-5 ml-1'>{blog.comments}</span>

                        <ThumbsUp size={16}/>
                        <span className='text-gray-500 mr-2 ml-2'>{blog.likes}</span>
                    </div>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default PopularBlogs