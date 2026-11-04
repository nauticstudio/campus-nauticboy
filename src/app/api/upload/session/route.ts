import { NextResponse } from 'next/server'
import { createUploadSession } from '@/lib/google-drive/files'
import { checkAdmin } from '@/server/auth/guards'
import { z } from 'zod'

const uploadSchema = z.object({
  fileName: z.string().trim().min(1),
  mimeType: z.string().trim().min(1).optional(),
  fileSize: z.number().int().nonnegative().optional(),
  folderId: z.string().trim().min(1).optional(),
})

export async function POST(request: Request) {
  const auth = await checkAdmin()
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.code === 'UNAUTHENTICATED' ? 'Unauthorized' : 'Forbidden' },
      { status: auth.code === 'UNAUTHENTICATED' ? 401 : 403 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Cuerpo de la petición no válido' }, { status: 400 })
  }

  const parsed = uploadSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Datos de subida no válidos' }, { status: 400 })
  }

  try {
    const session = await createUploadSession(parsed.data)
    return NextResponse.json(session)
  } catch (error) {
    console.error('[upload/session] Error al iniciar la subida:', error)
    return NextResponse.json({ error: 'No se pudo iniciar la subida. Inténtalo de nuevo.' }, { status: 502 })
  }
}
