<template>
  <div>
    <div v-if="asyncStatus === 'loading'">Loading...</div>

    <div v-else-if="state.status === 'error'">Oops, an error happened...</div>
    <div v-else-if="state.data">
      {{ state.data }}
    </div>
    <NuxtLink to="/test2">test2</NuxtLink>
  </div>
</template>

<script lang="ts" setup>
import { useTodos } from "~~/queries/todo.js";

const { state, asyncStatus } = useTodos();
</script>

<style></style>
