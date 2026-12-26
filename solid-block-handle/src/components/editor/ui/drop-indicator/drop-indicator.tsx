import type { JSX } from '@solidjs/web'
import { DropIndicator as BaseDropIndicator } from 'prosekit/solid/drop-indicator'

export default function DropIndicator(): JSX.Element {
  return <BaseDropIndicator class="z-50 transition-all bg-blue-500" />
}
