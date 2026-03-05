'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import UploadModal from './UploadModal';
import { createClient } from '@repo/supabase/client';
import { uploadMedia } from '@/src/lib/db/media';

export default function UploadButton() {
    const [isOpen, setIsOpen] = useState(false);
    const supabase = createClient();
    const router = useRouter();

    const handleUpload = async (files: File[]) => {
        const results = await Promise.all(files.map((file) => uploadMedia(supabase, file)));
        const failed = results.filter((r) => r.error);
        if (failed.length) {
            throw new Error(failed.map((r) => r.error?.message).join(', '));
        }
        router.refresh();
    }
    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className='inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all duration-150 cursor-pointer'
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                Upload
            </button>
            <UploadModal open={isOpen} onClose={() => setIsOpen(false)} onUpload={handleUpload} />
        </>
    );
}
