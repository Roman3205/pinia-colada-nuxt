import { defineQuery } from "@pinia/colada";
export const useTodos = defineQuery({
    key: ["todos"],
    query: () => fetch("http://localhost:3015/api/todos").then((res) => res.json()),
    staleTime: 10 * 1000,
    refetchOnMount: true,

    initialData: () => { foo: 'bar' }
});
// import { useQuery } from "@pinia/colada";
// export const useTodos = function () {
//     const query = useQuery({
//         key: ["todos"],
//         query: () => fetch("http://localhost:3015/api/todos").then((res) => res.json()),
//         staleTime: 10 * 1000,
//         refetchOnMount: true,

//         initialData: () => { foo: 'bar' }
//     });
//     return { ...query }
// }