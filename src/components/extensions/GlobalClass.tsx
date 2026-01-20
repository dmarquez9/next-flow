import { Extension } from '@tiptap/core'

const GlobalClass = Extension.create({
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'divBlock'],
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
