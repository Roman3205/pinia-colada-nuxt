import type { PiniaColadaOptions } from "@pinia/colada";
import { PiniaColadaDebugPlugin } from "./plugins/test";

export default {
  plugins: [PiniaColadaDebugPlugin({})],
} satisfies PiniaColadaOptions;
