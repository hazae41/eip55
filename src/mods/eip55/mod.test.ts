import { assert, test } from "@hazae41/phobos";
import { EIP55Address } from "./mod.ts";

test("eip55", () => {
  const f = (x: string) => assert(EIP55Address.from(x) === x)

  f("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
  f("0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2")
  f("0xdAC17F958D2ee523a2206206994597C13D831ec7")
})