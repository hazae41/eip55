// deno-lint-ignore-file no-namespace

import { keccak256 } from "@hazae41/keccak256";

export namespace EIP55Address {

  export function from(address: string): `0x${string}` {
    const utf = address.slice(2).toLowerCase()
    const raw = new TextEncoder().encode(utf)
    const sha = keccak256.digest(raw).toHex()

    let sum = "0x"

    for (let i = 0; i < 40; i++)
      sum += parseInt(sha[i], 16) >= 8 ? utf[i].toUpperCase() : utf[i]

    return sum as `0x${string}`
  }

}