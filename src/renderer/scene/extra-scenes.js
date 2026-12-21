// 3D models of the Apple, Sennheiser and EarFun entries, registered in one place so stage.js stays small.
import { createExtraHeadphones } from "./extra-overear.js";
import { EXTRA_BUD_JOBS } from "./extra-buds.js";

export const EXTRA_BUILDERS = {
  "apple-airpods-max": () => createExtraHeadphones("apple-airpods-max"),
  "sennheiser-momentum-4": () => createExtraHeadphones("sennheiser-momentum-4"),
  ...EXTRA_BUD_JOBS,
};
