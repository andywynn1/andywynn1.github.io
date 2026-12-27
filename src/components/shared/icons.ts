import { addCollection } from '@iconify/react'
import icons from '../../data/icons.json'

// Bundled so these show without a network call. Other Iconify names load online.
icons.forEach((set) => addCollection(set as unknown as Parameters<typeof addCollection>[0]))
