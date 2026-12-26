import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import { createEditor } from 'prosekit/core'
import { ProseKit } from 'prosekit/solid'
import { createSignal, For, Show } from 'solid-js'

import { defineExtension } from './extension.ts'
import Toolbar from './toolbar.tsx'

export default function Editor(): JSX.Element {
  const extension = defineExtension()
  const editor = createEditor({ extension })
  const [submissions, setSubmissions] = createSignal<string[]>([])

  const pushSubmission = (hotkey: string) => {
    const docString = JSON.stringify(editor.getDocJSON())
    const submission = `${new Date().toISOString()}	${hotkey}
${docString}`
    setSubmissions((prev) => [...prev, submission])
  }

  return (
    <ProseKit editor={editor}>
      <div class="box-border h-full w-full min-h-36 overflow-y-hidden overflow-x-hidden rounded-md border border-solid border-gray-200 dark:border-gray-700 shadow-sm flex flex-col bg-[canvas] text-black dark:text-white">
        <Toolbar onSubmit={pushSubmission} />
        <div class="relative w-full flex-1 box-border overflow-y-auto">
          <div
            ref={editor.mount}
            class="ProseMirror box-border min-h-full px-[max(4rem,calc(50%-20rem))] py-8 outline-hidden outline-0 [&_span[data-mention=user]]:text-blue-500 [&_span[data-mention=tag]]:text-violet-500"
          ></div>
        </div>
      </div>
      <fieldset class="mt-4 box-border flex max-w-full w-full overflow-x-auto border p-4 rounded-md shadow-sm min-w-0">
        <legend>Submit Records</legend>
        <ol>
          <For each={submissions()}>
            {(submission) => (
              <li>
                <pre>{submission}</pre>
              </li>
            )}
          </For>
        </ol>
        <Show when={submissions().length === 0}>
          <div>No submissions yet</div>
        </Show>
      </fieldset>
    </ProseKit>
  )
}
