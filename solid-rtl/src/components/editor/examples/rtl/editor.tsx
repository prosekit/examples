import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { defineBasicExtension } from 'prosekit/basic'
import { createEditor, type NodeJSON } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'

import { sampleContent } from '../../sample/sample-doc-rtl.ts'
import { sampleUploader } from '../../sample/sample-uploader.ts'
import { BlockHandle } from '../../ui/block-handle/index.ts'
import { DropIndicator } from '../../ui/drop-indicator/index.ts'
import { InlineMenu } from '../../ui/inline-menu/index.ts'
import { SlashMenu } from '../../ui/slash-menu/index.ts'
import { TableHandle } from '../../ui/table-handle/index.ts'
import { Toolbar } from '../../ui/toolbar/index.ts'

interface EditorProps {
  initialContent?: NodeJSON
}

export default function Editor(props: EditorProps): JSX.Element {
  const extension = defineBasicExtension()
  const defaultContent = props.initialContent ?? sampleContent
  const editor = createEditor({ extension, defaultContent })

  return (
    <ProseKit editor={editor}>
      <div
        dir="rtl"
        class="box-border h-full w-full min-h-36 overflow-y-hidden overflow-x-hidden rounded-md border border-solid border-gray-200 dark:border-gray-700 shadow-sm flex flex-col bg-[canvas] text-black dark:text-white"
      >
        <Toolbar uploader={sampleUploader} />
        <div class="relative w-full flex-1 box-border overflow-y-auto">
          <div
            ref={editor.mount}
            class="ProseMirror box-border min-h-full px-[max(4rem,calc(50%-20rem))] py-8 outline-hidden outline-0 [&_span[data-mention=user]]:text-blue-500 [&_span[data-mention=tag]]:text-violet-500"
          ></div>
          <InlineMenu />
          <SlashMenu />
          <BlockHandle dir="rtl" />
          <TableHandle dir="rtl" />
          <DropIndicator />
        </div>
      </div>
    </ProseKit>
  )
}
