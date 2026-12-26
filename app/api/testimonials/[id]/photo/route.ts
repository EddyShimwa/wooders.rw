import dbConnect from '@/lib/db/mongodb'
import { Testimonial } from '@/lib/db/models/Testimonial'

// Uploads come from a public form, so only raster types are ever served back.
const DATA_URL = /^data:(image\/(?:jpeg|png|webp|gif|avif));base64,([A-Za-z0-9+\/=\s]+)$/

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[a-f\d]{24}$/i.test(id)) return new Response(null, { status: 404 })

  await dbConnect()
  const testimonial = await Testimonial.findOne({ _id: id, status: 'approved' })
    .select('photo')
    .lean<{ photo?: string }>()
  const match = testimonial?.photo?.match(DATA_URL)
  if (!match) return new Response(null, { status: 404 })

  return new Response(new Uint8Array(Buffer.from(match[2], 'base64')), {
    headers: { 'Content-Type': match[1], 'Cache-Control': 'public, max-age=86400' },
  })
}
