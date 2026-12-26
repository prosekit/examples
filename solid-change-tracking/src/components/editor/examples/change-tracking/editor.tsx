import 'prosekit/basic/style.css'
import 'prosekit/basic/typography.css'

import type { JSX } from '@solidjs/web'
import type { NodeJSON } from 'prosekit/core'
import { CommitRecorder, type Commit } from 'prosekit/extensions/commit'
import { createSignal, For } from 'solid-js'

import EditorDiff from './editor-diff.tsx'
import EditorMain from './editor-main.tsx'

export default function Editor(): JSX.Element {
  const [commits, setCommits] = createSignal<
    { id: string; date: Date; commit: Commit }[]
  >([])
  const [key, setKey] = createSignal(0)
  const [initialContent, setInitialContent] = createSignal<
    NodeJSON | undefined
  >()
  const commitRecorder = new CommitRecorder()

  const handleCommit = () => {
    const commit = commitRecorder.commit()
    if (!commit) return
    const id = Math.random().toString(36).slice(2, 9)
    setCommits((commits) => [{ id, date: new Date(), commit }, ...commits])
  }

  const handleRestore = (id: string) => {
    const commitIndex = commits().findIndex((commit) => commit.id === id)
    const commit = commits()[commitIndex]
    if (commitIndex === -1 || !commit) return
    const doc = commit.commit.doc
    setInitialContent(doc)
    setCommits((commits) => commits.slice(commitIndex))
    setKey((key) => key + 1)
  }

  return (
    <div class="grid grid-cols-2 gap-2">
      <div class="flex flex-col gap-4">
        <div class="max-h-md">
          <For each={[key()]}>
            {() => (
              <EditorMain
                initialContent={initialContent()}
                commitRecorder={commitRecorder}
              />
            )}
          </For>
        </div>
        <button
          onClick={handleCommit}
          class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white dark:ring-offset-gray-950 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-gray-900 dark:focus-visible:ring-gray-300 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 bg-gray-900 dark:bg-gray-50 text-gray-50 dark:text-gray-900 hover:bg-gray-900/90 dark:hover:bg-gray-50/90 h-10 px-4 py-2"
        >
          Save
        </button>
      </div>
      <div class="flex flex-col gap-4">
        <For each={commits()}>
          {(commit) => (
            <div>
              <div class="max-h-md">
                <EditorDiff commit={commit.commit} />
              </div>
              <div class="w-full inline-flex justify-between p-1 text-sm">
                <span class="opacity-50">
                  {commit.date.toLocaleTimeString()}
                </span>
                <button
                  class="underline opacity-50 hover:opacity-100"
                  onClick={() => handleRestore(commit.id)}
                >
                  Restore
                </button>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  )
}
