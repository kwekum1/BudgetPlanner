/// <reference types="vite/client" />

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>;
  export default component;
}

declare module "jquery" {
  const jQuery: JQueryStatic;
  export default jQuery;
}

interface Window {
  $: JQueryStatic;
  jQuery: JQueryStatic;
  Popper: unknown;
}

declare module "*.json" {
  const value: Record<string, unknown>;
  export default value;
}
