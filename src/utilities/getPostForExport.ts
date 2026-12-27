import type { Post } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

type ExportLookup = { post: Post; error?: never } | { post?: never; error: Response }

/**
 * Loads a post for the export routes. Only logged-in users may export, access rules apply,
 * and users are populated with their name only so account details never end up in an export.
 */
export const getPostForExport = async (request: Request): Promise<ExportLookup> => {
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: request.headers })

  if (!user) {
    return { error: Response.json({ error: 'Unauthorized' }, { status: 401 }) }
  }

  const postId = new URL(request.url).searchParams.get('id')

  if (!postId) {
    return { error: Response.json({ error: 'Post ID is required' }, { status: 400 }) }
  }

  const post = await payload.findByID({
    collection: 'posts',
    id: postId,
    depth: 2,
    disableErrors: true,
    overrideAccess: false,
    populate: { users: { name: true } },
    user,
  })

  if (!post) {
    return { error: Response.json({ error: 'Post not found' }, { status: 404 }) }
  }

  return { post }
}
