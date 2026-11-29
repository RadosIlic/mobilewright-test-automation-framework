import { Screen, Device } from "@mobilewright/core";

export abstract class BaseScreen {
  constructor(
    protected readonly screen: Screen,
    protected readonly device: Device,
  ) {}
}
