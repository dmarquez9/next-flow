import { Node, mergeAttributes } from '@tiptap/core'

import { BLOCK_NODE } from '@/lib/constants'

// A <div> that groups other nodes. Its class attribute comes from GlobalClass
const Block = Node.create({
  name: BLOCK_NODE,

  group: 'block',

  content: 'block+',

  defining: true,

  addAttributes() {
    return {
      id: {
        default: null,
      },
    }
  },

  // Only our own blocks, so pasting from other sites doesn't nest every <div>
  parseHTML() {
    return [{ tag: 'div[data-type="block"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-type': 'block' }), 0]
  },
})

export default Block
