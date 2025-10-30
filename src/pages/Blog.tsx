import { Link } from 'react-router-dom';
import { Calendar, Clock, Tag } from 'lucide-react';
import { useBlogContent } from '@hooks/useBlogContent';
import { format } from 'date-fns';

const Blog = () => {
  const { posts, loading, error } = useBlogContent();

  if (loading) {
    return (
      <div className="container-custom py-16 text-center">
        <div className="animate-pulse">Loading blog posts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-16 text-center">
        <p className="text-red-600 dark:text-red-400">{error}</p>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Make sure to set up your blog content repository and configure environment variables.
        </p>
      </div>
    );
  }

  return (
    <div className="container-custom py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Thoughts on software engineering, technology, and best practices
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-300">
            No blog posts yet. Check back soon!
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {posts.map(post => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="card group hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {format(new Date(post.date), 'MMM dd, yyyy')}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {post.readingTime} min read
                </span>
              </div>

              <h2 className="text-2xl font-bold mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {post.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-3 py-1 text-sm bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full"
                    >
                      <Tag size={14} />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blog;
