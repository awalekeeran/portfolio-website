import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { useBlogContent } from '@hooks/useBlogContent';
import { format } from 'date-fns';
import { marked } from 'marked';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { getPostBySlug, loading } = useBlogContent();
  
  const post = slug ? getPostBySlug(slug) : undefined;

  if (loading) {
    return (
      <div className="container-custom py-16 text-center">
        <div className="animate-pulse">Loading post...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-custom py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-primary-600 dark:text-primary-400 hover:underline">
          ← Back to Blog
        </Link>
      </div>
    );
  }

  const htmlContent = marked(post.content);

  return (
    <article className="container-custom py-16">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline mb-8"
      >
        <ArrowLeft size={20} />
        Back to Blog
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
        
        <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400">
          <span className="flex items-center gap-2">
            <User size={18} />
            {post.author}
          </span>
          <span className="flex items-center gap-2">
            <Calendar size={18} />
            {format(new Date(post.date), 'MMMM dd, yyyy')}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={18} />
            {post.readingTime} min read
          </span>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 text-sm bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div
        className="prose-custom"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </article>
  );
};

export default BlogPost;
