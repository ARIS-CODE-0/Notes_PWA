<script setup>
import { ref, onMounted } from 'vue'

const note = ref('')
const notes = ref([])

onMounted(() => {
  const saved = localStorage.getItem('notes')
  notes.value = saved ? JSON.parse(saved) : []
})

function addNote() {
  if (!note.value.trim()) return
  notes.value.unshift({
    id: Date.now(),
    text: note.value
  })
  note.value = ''
  save()
}

function removeNote(id) {
  notes.value = notes.value.filter(n => n.id !== id)
  save()
}

function save() {
  localStorage.setItem('notes', JSON.stringify(notes.value))
}
</script>

<template>
  <main style="padding:16px">
    <h1>QuickNote</h1>

    <input
      v-model="note"
      placeholder="Écris une note"
      style="width:100%;padding:8px"
    />

    <button @click="addNote" style="margin-top:8px">
      Ajouter
    </button>

    <ul>
      <li v-for="n in notes" :key="n.id">
        {{ n.text }}
        <button @click="removeNote(n.id)">❌</button>
      </li>
    </ul>
  </main>
</template>
