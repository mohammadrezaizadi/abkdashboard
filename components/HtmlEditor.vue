<script setup >
import {onBeforeUnmount, defineProps, defineEmits, ref, onMounted} from 'vue'
import TiptapStarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Table from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'

const props = defineProps(['initContent'])
const emit = defineEmits(['change'])



const content = ref(props.initContent)


const editor = useEditor({
  content: content.value,
  extensions: [
    TiptapStarterKit,
    Image.configure({
      inline: true,
    }),
    Link.configure({
      openOnClick: false,
    }),
    Table.configure({
      resizable: true,
    }),
    TableRow,
    TableCell,
    TableHeader,
  ],
  editorProps:{
    attributes: {
      class: 'bg-gray-50/10 border border-gray-500 rounded-lg p-1 html-content'
    }
  },
  onUpdate: ({ editor }) => {
    emit("change", editor.getHTML())
  },
});

const selectImage = (event) => {
  if (event) {
    editor.value.chain().focus().setImage(event).run()
  }
}

const addLink = () => {
  const href = prompt('Enter URL')
  if (href) {
    editor.value.chain().focus().extendMarkRange('link').setLink({ href }).run()
  }
}


const removeLink = () => {
  if (editor.value.isActive('link')) {
    editor.value.chain().focus().unsetLink().run()
  }
}

onBeforeUnmount(() => {
  unref(editor).destroy();
});


</script>

<template>
  <div>
    <div v-if="editor" class="flex flex-wrap space-x-2 space-y-1">
      <UButton variant="soft"
          @click="editor.chain().focus().toggleBold().run()"
          :disabled="!editor.can().chain().focus().toggleBold().run()"
          :class="{ 'is-active': editor.isActive('bold') }"
      >
        bold
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleItalic().run()"
          :disabled="!editor.can().chain().focus().toggleItalic().run()"
          :class="{ 'is-active': editor.isActive('italic') }"
      >
        italic
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleStrike().run()"
          :disabled="!editor.can().chain().focus().toggleStrike().run()"
          :class="{ 'is-active': editor.isActive('strike') }"
      >
        strike
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleCode().run()"
          :disabled="!editor.can().chain().focus().toggleCode().run()"
          :class="{ 'is-active': editor.isActive('code') }"
      >
        code
      </UButton>
      <UButton  variant="soft"
          @click="editor.chain().focus().unsetAllMarks().run()">
        clear marks
      </UButton>
      <UButton  variant="soft"
                @click="editor.chain().focus().clearNodes().run()">
        clear nodes
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().setParagraph().run()"
          :class="{ 'is-active': editor.isActive('paragraph') }"
      >
        paragraph
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 1 }) }"
      >
        h1
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }"
      >
        h2
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }"
      >
        h3
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleHeading({ level: 4 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 4 }) }"
      >
        h4
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleHeading({ level: 5 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 5 }) }"
      >
        h5
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleHeading({ level: 6 }).run()"
          :class="{ 'is-active': editor.isActive('heading', { level: 6 }) }"
      >
        h6
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleBulletList().run()"
          :class="{ 'is-active': editor.isActive('bulletList') }"
      >
        bullet list
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleOrderedList().run()"
          :class="{ 'is-active': editor.isActive('orderedList') }"
      >
        ordered list
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleCodeBlock().run()"
          :class="{ 'is-active': editor.isActive('codeBlock') }"
      >
        code block
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().toggleBlockquote().run()"
          :class="{ 'is-active': editor.isActive('blockquote') }"
      >
        blockquote
      </UButton>
      <UButton  variant="soft"
                @click="editor.chain().focus().setHorizontalRule().run()">
        horizontal rule
      </UButton>
      <UButton variant="soft"
               @click="editor.chain().focus().setHardBreak().run()">
        hard break
      </UButton>

      <EditorAddImageButton @selectImage="selectImage" />


      <!-- Link Button -->
      <UButton variant="soft"
               @click="addLink"
               :disabled="!editor.can().chain().focus().extendMarkRange('link').run()"
               :class="{ 'is-active': editor.isActive('link') }"
      >
        link
      </UButton>

      <UButton variant="soft"
               @click="removeLink"
               :disabled="!editor.isActive('link')"
      >
        remove link
      </UButton>

      <!-- Table Button -->
      <UButton variant="soft"
               @click="editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()"
      >
        table
      </UButton>

      <UButton variant="soft"
               @click="editor.chain().focus().addColumnBefore().run()"
      >
        Add Column
      </UButton>

      <UButton variant="soft"
               @click="editor.chain().focus().addRowBefore().run()"
      >
        Add Row
      </UButton>

      <!-- New Buttons for Removing Table, Column, and Row -->
      <UButton variant="soft"
               @click="editor.chain().focus().deleteTable().run()"
               :disabled="!editor.can().deleteTable()"
      >
        Delete Table
      </UButton>

      <UButton variant="soft"
               @click="editor.chain().focus().deleteColumn().run()"
               :disabled="!editor.can().deleteColumn()"
      >
        Delete Column
      </UButton>

      <UButton variant="soft"
               @click="editor.chain().focus().deleteRow().run()"
               :disabled="!editor.can().deleteRow()"
      >
        Delete Row
      </UButton>

      <UButton variant="soft"
          @click="editor.chain().focus().undo().run()"
          :disabled="!editor.can().chain().focus().undo().run()"
      >
        undo
      </UButton>
      <UButton variant="soft"
          @click="editor.chain().focus().redo().run()"
          :disabled="!editor.can().chain().focus().redo().run()"
      >
        redo
      </UButton>
    </div>
    <TiptapEditorContent :editor="editor" class="mt-2"/>
  </div>
</template>

<style scoped>

</style>