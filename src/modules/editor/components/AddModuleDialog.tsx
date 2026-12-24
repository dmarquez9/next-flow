'use client'

import { useRef, useState } from 'react'

import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

import { useEditorPage } from '../context/useEditorPage'
import { editorModules } from '../modules'

export function AddModuleDialog() {
  const { editor, insertModule } = useEditorPage()
  const [open, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState('')
  const hasInserted = useRef(false)

  const selected = editorModules.find(({ id }) => id === selectedId)

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      setSelectedId('')
      hasInserted.current = false
    }
    setOpen(isOpen)
  }

  const handleInsert = () => {
    if (!selected) return
    insertModule(selected.content)
    hasInserted.current = true
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus />
          Add module
        </Button>
      </DialogTrigger>
      <DialogContent
        onCloseAutoFocus={(event) => {
          // Go to the new module instead of back to the button
          if (!hasInserted.current) return
          event.preventDefault()
          editor.commands.focus()
        }}
      >
        <DialogHeader>
          <DialogTitle>Add module</DialogTitle>
          <DialogDescription>
            Choose what to insert. It goes after the current layer.
          </DialogDescription>
        </DialogHeader>
        <ToggleGroup
          type="single"
          value={selectedId}
          onValueChange={setSelectedId}
          aria-label="Module"
          className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2"
        >
          {editorModules.map(({ description, icon: Icon, id, name }) => (
            <ToggleGroupItem
              key={id}
              value={id}
              className="h-auto flex-col items-start gap-1 rounded-md border p-4 text-left whitespace-normal first:rounded-md last:rounded-md data-[state=on]:border-ring"
            >
              <span className="flex items-center gap-2 font-medium">
                <Icon />
                {name}
              </span>
              <span className="text-xs font-normal text-muted-foreground">
                {description}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleInsert} disabled={!selected}>
            Insert
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
