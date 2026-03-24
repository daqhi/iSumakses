'use client'

import React, { useState } from 'react'
import type { Editor } from '@tiptap/react'
import MediaPickerModal from './MediaPickerModal'

type Props = {
    editor: Editor | null
    onImageInsert?: (url: string) => void
}

function ToolbarBtn({
    onClick,
    isActive = false,
    title,
    children,
}: {
    onClick: () => void
    isActive?: boolean
    title: string
    children: React.ReactNode
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            title={title}
            className={`p-1.5 rounded text-sm font-medium transition-colors cursor-pointer ${
                isActive
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
        >
            {children}
        </button>
    )
}

function Divider() {
    return <div className="w-px h-5 bg-gray-200 mx-1 self-center" />
}

export default function EditorToolbar({ editor, onImageInsert }: Props) {
    const [mediaPicker, setMediaPicker] = useState(false)

    if (!editor) return null

    const setLink = () => {
        const prev = editor.getAttributes('link').href || ''
        const url = window.prompt('Link URL', prev)
        if (url === null) return
        if (url === '') {
            editor.chain().focus().unsetLink().run()
            return
        }
        editor.chain().focus().setLink({ href: url }).run()
    }

    return (
        <>
            <div className="flex flex-wrap items-center gap-0.5 px-3 py-2 border-b border-gray-100 bg-gray-50">
                {/* Headings */}
                <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} isActive={editor.isActive('heading', { level: 1 })} title="Heading 1">
                    <span className="font-bold text-xs">H1</span>
                </ToolbarBtn>
                <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} isActive={editor.isActive('heading', { level: 2 })} title="Heading 2">
                    <span className="font-bold text-xs">H2</span>
                </ToolbarBtn>
                <ToolbarBtn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} isActive={editor.isActive('heading', { level: 3 })} title="Heading 3">
                    <span className="font-bold text-xs">H3</span>
                </ToolbarBtn>

                <Divider />

                {/* Inline marks */}
                <ToolbarBtn onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="Bold">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42zM10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3v-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5z"/></svg>
                </ToolbarBtn>
                <ToolbarBtn onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="Italic">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z"/></svg>
                </ToolbarBtn>
                <ToolbarBtn onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="Underline">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6zm-7 2v2h14v-2H5z"/></svg>
                </ToolbarBtn>

                <Divider />

                {/* Lists */}
                <ToolbarBtn onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="Bullet List">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"/></svg>
                </ToolbarBtn>
                <ToolbarBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="Numbered List">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z"/></svg>
                </ToolbarBtn>
                <ToolbarBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')} title="Blockquote">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/></svg>
                </ToolbarBtn>

                <Divider />

                {/* Link */}
                <ToolbarBtn onClick={setLink} isActive={editor.isActive('link')} title="Insert Link">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>
                </ToolbarBtn>

                {/* Image from Media */}
                <ToolbarBtn onClick={() => setMediaPicker(true)} isActive={false} title="Insert Image from Media Library">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
                </ToolbarBtn>

                <Divider />

                {/* Horizontal Rule */}
                <ToolbarBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} isActive={false} title="Horizontal Rule">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M19 13H5v-2h14v2z"/></svg>
                </ToolbarBtn>

                {/* Clear formatting */}
                <ToolbarBtn onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()} isActive={false} title="Clear Formatting">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M3.27 5L2 6.27l6.97 6.97L6.5 19h3l1.57-3.66L16.73 21 18 19.73 3.27 5zM6 5v.18L8.82 8h2.4l-.72 1.68 2.1 2.1L14.21 8H20V5H6z"/></svg>
                </ToolbarBtn>
            </div>

            <MediaPickerModal
                open={mediaPicker}
                onClose={() => setMediaPicker(false)}
                onSelect={(url) => {
                    editor.chain().focus().setImage({ src: url }).run()
                    if (onImageInsert) onImageInsert(url)
                    setMediaPicker(false)
                }}
            />
        </>
    )
}
