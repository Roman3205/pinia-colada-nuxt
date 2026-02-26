export default defineEventHandler(async (event) => {
  const { page }: { page: number } = getQuery(event);
  const data = [
    {
      action: "wash the car",
      done: false,
      id: 0,
    },
    {
      action: "do the choires",
      done: true,
      id: 1,
    },
  ];
  return data.find((el) => el.id == page);
});
