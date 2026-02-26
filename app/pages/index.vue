<template>
  <main>
    <div v-if="asyncStatus === 'loading'">Loading...</div>

    <div v-else-if="state.status === 'error'">Oops, an error happened...</div>
    <div v-else-if="state.data">
      {{ isPlaceholderData }}
      <div v-for="todo in state.data" :key="todo">
        <NuxtLink :to="{ name: 'todo-id', params: { id: todo.id } }">{{
          todo.action
        }}</NuxtLink>
      </div>
      {{ state.status }}
      <button @click="refetch()">refetch</button>
      <button @click="refresh()">refresh</button>
      <form @submit.prevent="createTodo('test')">
        <button :disabled="asStatus === 'loading'">Add todo</button>
      </form>
      <button @click="reset()">reset mutation</button>

      {{ st }}
    </div>
  </main>
</template>

<script lang="ts" setup>
import {
  useQuery,
  useQueryCache,
  useMutation,
  toCacheKey,
} from "@pinia/colada";

const {
  state,
  asyncStatus,
  refetch,
  refresh,
  isLoading,
  isPending,
  isPlaceholderData,
} = useQuery({
  key: ["todostest"],
  query: () =>
    fetch("http://localhost:3015/api/todos").then((res) => res.json()),
  placeholderData: (previousData) => previousData,
  enabled: () => useRoute().name.includes("index"),
});
const cache = useQueryCache();
watchEffect(() => {
  // useQueryCache().invalidateQueries({ key: ["todos"] });
  console.log(cache.$state);
});
const {
  // mutate: createTodo,
  variables,
  mutateAsync: createTodo,
  asyncStatus: asStatus,
  state: st,
  reset,
} = useMutation({
  mutation: (text: string) =>
    fetch("http://localhost:3015/api/create", { method: "POST" }),
  onMutate: (text: string) => {
    const previousTodos = useQueryCache().getQueryData(["todostest"]);

    useQueryCache().setQueryData(
      ["todostest"],
      [
        ...previousTodos,
        {
          action: "TEST",
          done: false,
          id: 3,
        },
      ]
    );

    useQueryCache().cancelQueries({ key: ["todostest"] });

    return { previousTodos };
  },
  onError: (error, variables, { previousTodos }) => {
    // rollback to the previous state
    useQueryCache().setQueryData(["todostest"], previousTodos);
  },
  onSettled: async (data: any) => {
    // await useQueryCache().invalidateQueries({ key: ["todostest"] });
    // console.log(useQueryCache().getQueryData(["todostest"]));
  },
});
// import { useTodos } from "~~/queries/todo.js";

// const { state, asyncStatus, refetch, refresh } = useTodos();
</script>

<style></style>
