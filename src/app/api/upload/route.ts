import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { getAdminUser } from '@/lib/auth';

// Genera el token para que el navegador del admin suba directo a Vercel Blob.
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        // Esta comprobación solo aplica al pedir el token (no al aviso de Vercel).
        const user = await getAdminUser();
        if (!user) throw new Error('No autorizado');
        if (!/^(projects|profile|tech|docs)\//.test(pathname)) throw new Error('Ruta no permitida');
        return {
          allowedContentTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif', 'application/pdf'],
          maximumSizeInBytes: 10 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
