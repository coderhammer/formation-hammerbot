import { test } from "node:test";
import assert from "node:assert/strict";
import { total } from "./prix.mjs";

const panier = [{ prix: 250, quantite: 2 }, { prix: 1000, quantite: 1 }];

test("sans remise", () => assert.equal(total(panier), 1500));
test("avec 10 % de remise", () => assert.equal(total(panier, 10), 1350));
