import type { JSX } from '@solidjs/web'

import { Button } from '../../ui/button/index.ts'

import { useReadonly } from './use-readonly.ts'

export default function Toolbar(): JSX.Element {
  const { readonly, setReadonly } = useReadonly()

  return (
    <div class="z-2 box-border border-gray-200 dark:border-gray-800 border-solid border-l-0 border-r-0 border-t-0 border-b flex flex-wrap gap-1 p-2 items-center">
      <Button pressed={readonly()} onClick={() => setReadonly(true)}>
        Readonly
      </Button>

      <Button pressed={!readonly()} onClick={() => setReadonly(false)}>
        Editable
      </Button>
    </div>
  )
}
