export type PostFrontMatter = {
  title: string
  description: string
  date: string
  image: string
}

export type PostBody = string

export type BlogPost = Omit<PostFrontMatter, 'date'> & {
  slug: string
  body: PostBody
  date: Date
}
