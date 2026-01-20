import StarterKit from '@tiptap/starter-kit'

import GlobalClass from './GlobalClass'
import Heading from './Heading'

const extensions = [GlobalClass, Heading, StarterKit.configure({ heading: false })]

export default extensions
