import matter from 'gray-matter'
import fs from 'fs/promises'
import path from 'path'

import type { BlogPost } from '@/types/post'

export class Post {
  private static path = path.join(process.cwd(), 'posts')

  public async get(slug: string): Promise<BlogPost | undefined> {
    return (await this.getAll()).find((post) => post.slug === slug)
  }

  public async getAll(): Promise<BlogPost[]> {
    const files = await fs.readdir(Post.path)

    const posts = await Promise.all(
      files
        .filter((file) => path.extname(file) === '.md')
        .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
        .map(async (file) => {
          const { data: metaData, content } = matter(
            await fs.readFile(path.join(Post.path, file), 'utf-8')
          )

          return {
            ...metaData,
            slug: path.parse(file).name,
            date: new Date(metaData.date),
            body: content
          } as BlogPost
        })
    )

    return posts.sort((a, b) => b.date.getTime() - a.date.getTime())
  }

  public async paginate(
    posts: BlogPost[],
    page = 0,
    limit = 6
  ): Promise<{ posts: BlogPost[]; page: number; total: number }> {
    const total = Math.max(0, Math.ceil(posts.length / limit) - 1)

    if (page > total || page < 0) {
      return { posts: [], page: 0, total: 0 }
    }

    return {
      posts: posts.slice(limit * page, limit * page + limit),
      page,
      total
    }
  }
}
