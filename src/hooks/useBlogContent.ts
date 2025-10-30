import { useState, useEffect } from 'react';
import axios from 'axios';
import matter from 'gray-matter';

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
  content: string;
  readingTime: number;
}

const GITHUB_API = 'https://api.github.com';
const CONTENT_REPO = import.meta.env.VITE_BLOG_CONTENT_REPO || 'username/blog-content';

export const useBlogContent = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${GITHUB_API}/repos/${CONTENT_REPO}/contents/blog-posts`
      );

      const postPromises = response.data
        .filter((file: any) => file.name.endsWith('.md'))
        .map(async (file: any) => {
          const contentResponse = await axios.get(file.download_url);
          const { data: frontmatter, content } = matter(contentResponse.data);
          
          const readingTime = Math.ceil(content.split(/\s+/).length / 200);
          
          return {
            slug: file.name.replace('.md', ''),
            title: frontmatter.title,
            date: frontmatter.date,
            excerpt: frontmatter.excerpt || '',
            author: frontmatter.author || 'Author',
            tags: frontmatter.tags || [],
            content,
            readingTime,
          } as BlogPost;
        });

      const fetchedPosts = await Promise.all(postPromises);
      setPosts(fetchedPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      setError(null);
    } catch (err) {
      console.error('Error fetching blog posts:', err);
      setError('Failed to load blog posts');
    } finally {
      setLoading(false);
    }
  };

  const getPostBySlug = (slug: string): BlogPost | undefined => {
    return posts.find(post => post.slug === slug);
  };

  return { posts, loading, error, getPostBySlug, refetch: fetchBlogPosts };
};
