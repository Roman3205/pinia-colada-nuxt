export default defineEventHandler((event) => {
  event.node.res.statusCode = 200;
  return [
    {
      action: "wash the car",
      done: false,
      id: 0,
    },
    {
      action: "go home",
      done: true,
      id: 1,
    },
  ];
});
