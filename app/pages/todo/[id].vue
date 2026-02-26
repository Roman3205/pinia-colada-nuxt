<template>
  <div>
    <div>{{ isPlaceholderData }}</div>
    {{ state.data }}
  </div>
</template>

<script lang="ts" setup>
import { useRoute } from "vue-router";
import { useQuery } from "@pinia/colada";

const route = useRoute();
const { state, isPlaceholderData } = useQuery({
  key: () => ["todo", Number(route.params.id) || 0],
  query: () =>
    fetch(
      `http://localhost:3015/api/todo?page=${Number(route.params.id) || 0}`
    ).then((res) => res.json()),
  placeholderData: (previousData) => {
    console.log(previousData);
    return previousData;
  },
  enabled: typeof document != "undefined",
});
</script>

<style></style>
