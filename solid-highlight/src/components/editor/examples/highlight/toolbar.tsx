import type { JSX } from '@solidjs/web'
import type { Editor } from 'prosekit/core'
import { useEditorDerivedValue } from 'prosekit/solid'

import { Button } from '../../ui/button/index.ts'

import type { EditorExtension } from './extension.ts'

function getToolbarItems(editor: Editor<EditorExtension>) {
  return {
    highlight: {
      isActive: editor.marks.highlight.isActive(),
      canExec: editor.commands.toggleHighlight.canExec(),
      command: () => editor.commands.toggleHighlight(),
    },
  }
}

export default function Toolbar(): JSX.Element {
  const items = useEditorDerivedValue(getToolbarItems)

  return (
    <div class="z-2 box-border border-gray-200 dark:border-gray-800 border-solid border-l-0 border-r-0 border-t-0 border-b flex flex-wrap gap-1 p-2 items-center">
      <Button
        pressed={items().highlight.isActive}
        disabled={!items().highlight.canExec}
        onClick={items().highlight.command}
      >
        Highlight
      </Button>
    </div>
  )
}
