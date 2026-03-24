import React from 'react'
import Header from '../components/Header'
import { createClient } from '@repo/supabase/server';
import { listMedia } from '@/src/lib/db/media';
import UploadButton from './components/UploadButton';
import MediaGrid from './components/MediaGrid';

export default async function MediaPage() {
  const supabase = await createClient();
  const { data, error } = await listMedia(supabase);

  return (
    <div className="space-y-6 mr-4">
      <div className="flex items-center justify-between gap-4 py-2">
        <Header title="Media" description="Manage your website media here." />
        <UploadButton />
      </div>

      {error && (
        <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          Failed to load media: {error.message}
        </div>
      )}
        {
            !error && (<MediaGrid items={data ?? []} />)
        }
      
    </div>
  )
}