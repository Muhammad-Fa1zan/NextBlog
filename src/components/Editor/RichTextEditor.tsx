"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function RichTextEditor({
  content,
  onChange,
}: {
  content: string;
  onChange: (value: string) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: content || "",
    immediatelyRender : false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const btn = (active: boolean) =>
    `px-2 py-1 rounded text-sm transition border 
     ${active
        ? "bg-zinc-700 text-zinc-100 border-zinc-600"
        : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700/60"
     }`;

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 mt-4">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 mb-4 pb-3 border-b border-zinc-700">

        {/* BOLD */}
        <button
          type="button"
          className={btn(editor.isActive("bold"))}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold
        </button>

        {/* ITALIC */}
        <button
          type="button"
          className={btn(editor.isActive("italic"))}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>

        {/* H2 */}
        <button
          type="button"
          className={btn(editor.isActive("heading", { level: 2 }))}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          H2
        </button>

        {/* BULLET LIST */}
        <button
          type="button"
          className={btn(editor.isActive("bulletList"))}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          • List
        </button>

        {/* ORDERED LIST */}
        <button
          type="button"
          className={btn(editor.isActive("orderedList"))}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          1. List
        </button>

      </div>

      {/* Editor */}
      <EditorContent
        editor={editor}
        className="prose prose-invert max-w-none min-h-[250px] bg-zinc-900 border border-zinc-700 rounded-lg p-4"
      />
    </div>
  );
}
