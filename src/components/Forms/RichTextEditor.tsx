import React, { useState, useRef, useEffect } from 'react'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder,
  rows = 6
}) => {
  const editorRef = useRef<HTMLDivElement>(null)
  const [charCount, setCharCount] = useState(0)

  /* ---------------------------
     Core update / exec wrappers
     --------------------------- */
  const updateValue = () => {
    if (!editorRef.current) return
    const html = editorRef.current.innerHTML
    onChange(html)
    setCharCount(editorRef.current.innerText.length)
  }

  const execCommand = (command: string, arg?: string) => {
    try {
      document.execCommand(command, false, arg)
    } catch (err) {
      // some commands may not be supported in all browsers
      console.warn('execCommand failed', command, err)
    }
    updateValue()
    if (editorRef.current) editorRef.current.focus()
  }

  /* Paste handler: insert plain text to avoid bringing Word cruft */
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const text = e.clipboardData.getData('text/plain')
    execCommand('insertText', text)
  }

  const handleInput = () => updateValue()

  /* ---------------------------
     File / Image / Link helpers
     --------------------------- */
  const pickImage = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = () => {
      const file = input.files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => {
        execCommand(
          'insertHTML',
          `<img src="${reader.result}" alt="${file.name}" style="max-width:100%;border-radius:6px;" />`
        )
      }
      reader.readAsDataURL(file)
    }
    input.click()
  }

  const pickFile = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.onchange = () => {
      const file = input.files?.[0]
      if (!file) return
      // Insert a download link placeholder; integrate server upload in backend flow
      execCommand(
        'insertHTML',
        `<a href="#" download="${file.name}" style="color:#2563eb;text-decoration:underline;">${file.name}</a>`
      )
    }
    input.click()
  }

  const insertLink = () => {
    const url = prompt('Enter URL (https://...)') || ''
    if (!url) return
    // If text is selected, create link; otherwise insert link text
    execCommand('createLink', url)
  }

  const removeLink = () => {
    execCommand('unlink')
  }

  /* Insert table (simple) */
  const insertTable = () => {
    const rows = parseInt(prompt('Rows', '2') || '2', 10)
    const cols = parseInt(prompt('Columns', '2') || '2', 10)
    if (!rows || !cols) return
    let table = '<table style="border-collapse:collapse;width:100%;">'
    for (let r = 0; r < rows; r++) {
      table += '<tr>'
      for (let c = 0; c < cols; c++) {
        table += '<td style="border:1px solid #d1d5db;padding:8px;">&nbsp;</td>'
      }
      table += '</tr>'
    }
    table += '</table><p></p>'
    execCommand('insertHTML', table)
  }

  /* Insert code block around selection or insert empty block */
  const insertCodeBlock = () => {
    const sel = document.getSelection()
    const selectedText = sel && sel.toString() ? sel.toString() : ''
    const codeHtml = `<pre style="background:#0f172a;color:#e6edf3;padding:12px;border-radius:6px;overflow:auto;"><code>${escapeHtml(
      selectedText || ''
    )}</code></pre>`
    execCommand('insertHTML', codeHtml)
  }

  /* Escape HTML for code block insertion */
  const escapeHtml = (unsafe: string) =>
    unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')

  /* Heading helper (formatBlock) */
  const formatHeading = (tag: 'p' | 'h1' | 'h2' | 'h3') => {
    execCommand('formatBlock', `<${tag}>`)
  }

  /* Clear formatting for selection */
  const clearFormatting = () => {
    execCommand('removeFormat')
    // also remove links if desired
    execCommand('unlink')
  }

  /* Horizontal rule */
  const insertHorizontalRule = () => execCommand('insertHorizontalRule')

  /* Blockquote */
  const insertBlockQuote = () => execCommand('formatBlock', '<blockquote>')

  /* Indent / Outdent */
  const indent = () => execCommand('indent')
  const outdent = () => execCommand('outdent')

  /* Undo / Redo */
  const undo = () => execCommand('undo')
  const redo = () => execCommand('redo')

  /* Font color / highlight — small palette */
  const setForeColor = (color: string) => execCommand('foreColor', color)
  const setHighlight = (color: string) => {
    // use backColor or hiliteColor depending on support
    try {
      execCommand('hiliteColor', color)
    } catch {
      execCommand('backColor', color)
    }
  }

  useEffect(() => {
    if (!editorRef.current) return
    if (editorRef.current.innerHTML !== value) {
      // avoid clobbering user's caret if the content is already the same
      editorRef.current.innerHTML = value || ''
      setCharCount(editorRef.current.innerText.length)
    }
  }, [value])

  /* ---------------------------
     Reusable toolbar primitives
     --------------------------- */
  const ToolbarButton = ({
    icon,
    command,
    arg,
    title,
    onClick
  }: {
    icon: React.ReactNode
    command?: string
    arg?: string
    title: string
    onClick?: () => void
  }) => (
    <button
      type="button"
      onMouseDown={(e) => {
        e.preventDefault()
        if (onClick) onClick()
        else execCommand(command!, arg)
      }}
      className="rounded p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
      title={title}
    >
      {icon}
    </button>
  )

  const Separator = () => (
    <div className="mx-1 h-5 w-px bg-slate-300 dark:bg-slate-600" />
  )

  /* ---------------------------
     Render: keep layout & styling identical
     --------------------------- */
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-800">
        {/* Font formatting (Word-like Fluent icons inline SVG) */}
        <ToolbarButton
          title="Bold"
          command="bold"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M6 4h7a4 4 0 010 8H6zm7 9H6v7h7a3.5 3.5 0 000-7z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Italic"
          command="italic"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M10 4v3h2.21l-3.42 10H6v3h8v-3h-2.21l3.42-10H18V4H10z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Underline"
          command="underline"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M5 20h14v-2H5v2zM7 4v6a5 5 0 1010 0V4h-2v6a3 3 0 11-4 0V4H7z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Strikethrough"
          command="strikeThrough"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M4 12h16v-2H4v2z" />
              <path d="M9 4h6a3 3 0 010 6H9a3 3 0 010-6zm0 10h6a3 3 0 010 6H9a3 3 0 010-6z" />
            </svg>
          }
        />

        <Separator />

        {/* Superscript/Subscript */}
        <ToolbarButton
          title="Superscript"
          command="superscript"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M8 7l3 6h-2l-1-2-1 2H5l3-6zm7-2h-3l1-1h1V2h-1l-2 2v1h3l-1 1h-1v2h1l2-2V5z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Subscript"
          command="subscript"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M8 7l3 6h-2l-1-2-1 2H5l3-6zm7 8h-3l1-1h1v-2h-1l-2 2v1h3l-1 1h-1v2h1l2-2v-1z" />
            </svg>
          }
        />

        <Separator />

        {/* Paragraph / Alignment */}
        <ToolbarButton
          title="Align Left"
          command="justifyLeft"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 4h14v2H3zM3 8h10v2H3zM3 12h14v2H3zM3 16h10v2H3z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Align Center"
          command="justifyCenter"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M4 4h12v2H4zM6 8h8v2H6zM4 12h12v2H4zM6 16h8v2H6z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Align Right"
          command="justifyRight"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M6 4h10v2H6zM4 8h12v2H4zM6 12h10v2H6zM4 16h12v2H4z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Justify"
          command="justifyFull"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 4h14v2H3zM3 8h14v2H3zM3 12h14v2H3zM3 16h14v2H3z" />
            </svg>
          }
        />

        <Separator />

        {/* Lists */}
        <ToolbarButton
          title="Bulleted List"
          command="insertUnorderedList"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M4 6h12v2H4zM4 10h12v2H4zM4 14h12v2H4zM2 6a1 1 0 110-2 1 1 0 010 2zM2 10a1 1 0 110-2 1 1 0 010 2zM2 14a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Numbered List"
          command="insertOrderedList"
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M6 6h10v2H6zM6 10h10v2H6zM6 14h10v2H6zM3 6h1v1H3V6zm0 4h1v1H3v-1zm0 4h1v1H3v-1z" />
            </svg>
          }
        />

        <Separator />

        {/* Indent / Outdent */}
        <ToolbarButton
          title="Outdent"
          onClick={outdent}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 7l4 3-4 3V7zM8 5h9v2H8V5zm0 4h9v2H8V9zm0 4h9v2H8v-2z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Indent"
          onClick={indent}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M17 7l-4 3 4 3V7zM3 5h9v2H3V5zm0 4h9v2H3V9zm0 4h9v2H3v-2z" />
            </svg>
          }
        />

        <Separator />

        {/* Headings (H1/H2/H3) */}
        <ToolbarButton
          title="Heading 1"
          onClick={() => formatHeading('h1')}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 5h3v10H3V5zm5 0h2v4h3V5h2v10h-2v-4H10v4H8V5z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Heading 2"
          onClick={() => formatHeading('h2')}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 5h3v10H3V5zm5 0h2v2h3V5h2v10h-2v-2h-3v2H8V5z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Paragraph"
          onClick={() => formatHeading('p')}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M4 4h10v2H4V4zm0 4h8v2H4V8zm0 4h6v2H4v-2z" />
            </svg>
          }
        />

        <Separator />

        {/* Links / Media / Insertions */}
        <ToolbarButton
          title="Insert Link"
          onClick={insertLink}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M7 8a3 3 0 014.243-2.829l.707.354A3 3 0 0112 11l-.353-.176A3 3 0 017 8zm-.707 5.293A3 3 0 018 17l.353-.176A3 3 0 0110 14l-.353.176A3 3 0 016.293 13.293z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Remove Link"
          onClick={removeLink}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M8.586 13.414L7.172 12l1.414-1.414 1.414 1.414L8.586 13.414zM12.828 6.172L11.414 4.758 12.828 3.344l1.414 1.414L12.828 6.172z" />
            </svg>
          }
        />

        <ToolbarButton
          title="Insert Image"
          onClick={pickImage}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M4 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 6l2 3 3-4 4 5H6l1-4z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Insert File Link"
          onClick={pickFile}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M7 2h6l4 4v10a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2h2zM7 8h6v2H7V8z" />
            </svg>
          }
        />

        <Separator />

        {/* Table / Block / Code / HR */}
        <ToolbarButton
          title="Insert Table"
          onClick={insertTable}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 3h14v14H3V3zm2 2v4h4V5H5zm6 0v4h4V5h-4zM5 11v4h4v-4H5zm6 0v4h4v-4h-4z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Block Quote"
          onClick={insertBlockQuote}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M6 7h4v6H6V7zm6 0h4v6h-4V7z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Horizontal Line"
          onClick={insertHorizontalRule}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M3 10h14v1H3z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Code Block"
          onClick={insertCodeBlock}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M8.293 6.293L4.586 10l3.707 3.707 1.414-1.414L7.414 10l2.293-2.293-1.414-1.414zM11.707 6.293l1.414 1.414L12.586 10l1.535 1.293-1.414 1.414L10.586 10l1.121-3.707z" />
            </svg>
          }
        />

        <Separator />

        {/* Colors / Highlight small palette */}
        <ToolbarButton
          title="Font Color - Black"
          onClick={() => setForeColor('#000000')}
          icon={<div className="w-3 h-3 rounded-sm bg-black border border-slate-600" />}
        />
        <ToolbarButton
          title="Font Color - Dark Red"
          onClick={() => setForeColor('#9b1c1c')}
          icon={<div className="w-3 h-3 rounded-sm bg-[#9b1c1c] border border-slate-600" />}
        />
        <ToolbarButton
          title="Highlight - Yellow"
          onClick={() => setHighlight('yellow')}
          icon={<div className="w-3 h-3 rounded-sm bg-yellow-300 border border-slate-600" />}
        />
        <ToolbarButton
          title="Highlight - Green"
          onClick={() => setHighlight('#b7f5d0')}
          icon={<div className="w-3 h-3 rounded-sm bg-[#b7f5d0] border border-slate-600" />}
        />

        <Separator />

        {/* Undo / Redo / Clear */}
        <ToolbarButton
          title="Undo"
          onClick={undo}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M7 7V4L3 8l4 4V9c3.866 0 7 3.134 7 7 0 .552.448 1 1 1s1-.448 1-1c0-4.971-4.029-9-9-9z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Redo"
          onClick={redo}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M13 7V4l4 4-4 4V9c-3.866 0-7 3.134-7 7 0 .552-.448 1-1 1s-1-.448-1-1c0-4.971 4.029-9 9-9z" />
            </svg>
          }
        />
        <ToolbarButton
          title="Clear Formatting"
          onClick={clearFormatting}
          icon={
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path d="M7 2h6v2H7V2zm-3 6l3-3 1.5 1.5L5.5 9.5 4 8zM4 12l6 6h2l-6-6H4z" />
            </svg>
          }
        />
      </div>

      {/* Editor Area */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onPaste={handlePaste}
        className="prose prose-sm w-full max-w-none overflow-y-auto p-4 text-slate-900 focus:outline-none dark:prose-invert dark:text-slate-100"
        style={{ minHeight: `${rows * 1.5}em` }}
        data-placeholder={placeholder}
      />

      {/* Footer */}
      <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
        characters: {charCount}
      </div>
    </div>
  )
}

export default RichTextEditor
