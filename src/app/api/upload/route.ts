import { issueSignedToken } from '@vercel/blob';
import { handleUploadPresigned, type HandleUploadPresignedBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/auth';

const ALLOWED = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif', 'application/pdf'];
const MAX_BYTES = 10 * 1024 * 1024;

// Da al navegador del admin una URL firmada para subir directo a Vercel Blob.
// Funciona con el store conectado por OIDC (BLOB_STORE_ID) y también con BLOB_READ_WRITE_TOKEN.
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadPresignedBody;
  try {
    const result = await handleUploadPresigned({
      body,
      request,
      getSignedToken: async (pathname) => {
        // Esta comprobación solo aplica al pedir la URL (no al aviso de Vercel).
        const user = await getAdminUser();
        if (!user) throw new Error('No autorizado');
        if (!/^(projects|profile|tech|docs)\//.test(pathname)) throw new Error('Ruta no permitida');
        const token = await issueSignedToken({
          pathname,
          operations: ['put'],
          allowedContentTypes: ALLOWED,
          maximumSizeInBytes: MAX_BYTES,
          validUntil: Date.now() + 10 * 60 * 1000,
        });
        return { token, urlOptions: { allowedContentTypes: ALLOWED, maximumSizeInBytes: MAX_BYTES, addRandomSuffix: true } };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error en /api/upload', error);
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
