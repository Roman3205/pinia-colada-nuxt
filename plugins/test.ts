import type { PiniaColadaPlugin } from "@pinia/colada";
export function PiniaColadaDebugPlugin(options: any): PiniaColadaPlugin {
  return ({ queryCache, pinia }) => {
    queryCache.$onAction(({ name, args }) => {
      console.log(name, args);
      //   if (name === "setEntryState") {
      //     const [entry] = args;
      //     console.log(entry);
      //   }
    });
  };
}
