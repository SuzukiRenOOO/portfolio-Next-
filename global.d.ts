import { Group } from "three";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      primitive: any;
      [elemName: string]: any;
    }
  }
}

export {} 