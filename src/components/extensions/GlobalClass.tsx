import { Extension } from '@tiptap/core'

import { BLOCK_NODE } from '@/lib/constants'

const GlobalClass = Extension.create({
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', BLOCK_NODE],
        attributes: {
          class: {
            default: null,
            parseHTML: (element: HTMLElement) => element.getAttribute('class'),
            renderHTML: (attributes: Record<string, string>) =>
              attributes.class
                ? { class: attributes.class }
                : {},
          },
        },
      },
    ]
  },
})

export default GlobalClass
