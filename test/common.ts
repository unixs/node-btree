import { describe as baseDescribe } from "vitest";
import type { SuiteAPI } from "vitest";

import pkg from "..";

type BTreeStatic = typeof import("..").BTree;
type GLibVersion = typeof import("..").GLIB_VERSION;

export const BTree = pkg.BTree as BTreeStatic;
export const GLIB_VERSION = pkg.GLIB_VERSION as GLibVersion;

export type BTree<K, V> = import("..").BTree<K, V>;

export type ModernDescribe = SuiteAPI & { modern: SuiteAPI };

export const MSG_TOO_FEW_ARGUMENTS = "Too few arguments.";

export function comparator(a: string, b: string) {
  if (a > b) {
    return 1;
  }
  else if (a < b) {
    return -1;
  }
  else {
    return 0;
  }
}

export function initBtree() {
  const btree = new BTree<string, number>(comparator);

  btree.set("50", 50);
  btree.set("30", 30);
  btree.set("15", 150);

  return btree;
}

export function createBTree() {
  const btree = new BTree(comparator);
  const check = [
    {
      key: "15",
      val: 150,
    },
    {
      key: "30",
      val: 30,
    },
    {
      key: "50",
      val: 51,
    },
  ];

  btree.set("50", 51);
  btree.set("15", 150);
  btree.set("30", 30);

  return { btree, check };
}

export function* initGenerator() {
  yield { key: "15", value: 150 };
  yield { key: "30", value: 30 };

  return { key: "50", value: 50 };
}

Object.defineProperty(baseDescribe, "modern", {
  value: GLIB_VERSION.hasGTreeNode() ? baseDescribe : baseDescribe.skip,
});

export const describe = baseDescribe as ModernDescribe;
