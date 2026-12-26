import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'
import 'prosekit/extensions/yjs/style.css'

import type { JSX } from '@solidjs/web'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'
import { createMemo } from 'solid-js'
import { WebsocketProvider } from 'y-websocket'
import * as Y from 'yjs'

import { Toolbar } from '../../ui/toolbar/index.ts'

import { defineExtension } from './extension.ts'

export default function EditorComponent(props: { room?: string }): JSX.Element {
  const editor = createMemo(() => {
    const doc = new Y.Doc()
    const provider = new WebsocketProvider(
      'wss://demos.yjs.dev/ws',
      `github.com/prosekit/room_${props.room}`,
      doc,
    )

    const extension = defineExtension(doc, provider.awareness)
    return createEditor({ extension })
  })

  return (
    <ProseKit editor={editor()}>
      <div class="box-border h-full w-full min-h-36 overflow-y-hidden overflow-x-hidden rounded-md border border-solid border-gray-200 dark:border-gray-700 shadow-sm flex flex-col bg-[canvas] text-black dark:text-white">
        <Toolbar />
        <div class="relative w-full flex-1 box-border overflow-y-auto">
          <div
            ref={editor().mount}
            class="ProseMirror box-border min-h-full px-[max(4rem,calc(50%-20rem))] py-8 outline-hidden outline-0 [&_span[data-mention=user]]:text-blue-500 [&_span[data-mention=tag]]:text-violet-500"
          ></div>
        </div>
      </div>
    </ProseKit>
  )
}
