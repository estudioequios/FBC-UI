import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export async function uploadLogoToStorage(
  brandId: string,
  buffer: Buffer,
  filename: string,
  contentType: string,
): Promise<string> {
  const path = `${brandId}/${filename}`;
  const bucket = process.env.STORAGE_BUCKET_LOGOS || 'logos';

  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, buffer, { contentType, upsert: true });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}
