import StarterKit from '@tiptap/starter-kit'

import GlobalClass from './GlobalClass'
import Heading from './Heading'

const extensions = [
  GlobalClass,
  Heading,
  StarterKit.configure({
    heading: false,
    // Added to StarterKit in v3. RenderPage doesn't support these marks, and
    // trailingNode would append an empty paragraph to saved pages
    link: false,
    underline: false,
    trailingNode: false,
  }),
]

export default extensions
