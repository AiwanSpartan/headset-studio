// The gaming headset shapes, registered in one place so stage.js stays small.
import { createGamingHeadphones, GAMING_SCENES } from "./gaming-headphones.js";

export const GAMING_BUILDERS = Object.fromEntries(GAMING_SCENES.map((id) => [id, () => createGamingHeadphones(id)]));
