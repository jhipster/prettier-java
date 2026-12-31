import type { Doc } from "prettier";
import { builders, utils } from "prettier/doc";
import { SyntaxType } from "../node-types.ts";
import {
  printComment,
  printTypeParameters,
  printTypeSeparator,
  printValue,
  type NamedNodePrinters
} from "./helpers.ts";

const { group, hardline, indent, join } = builders;
const { willBreak } = utils;

export default {
  boolean_type: printValue,
  integral_type: printValue,
  floating_point_type: printValue,
  void_type: printValue,

  array_type(path, print) {
    return [
      path.call(print, "elementNode"),
      path.call(print, "dimensionsNode")
    ];
  },

  annotated_type(path, print) {
    return join(" ", path.map(print, "children"));
  },

  dimensions(path, print) {
    const danglingComments = (path.node.comments ?? []).filter(
      ({ leading, trailing }) => !leading && !trailing
    );
    return path.map(child => {
      if (child.node.isNamed) {
        return [...(child.isFirst ? [" "] : []), print(child), " "];
      }
      const { node: bracket, previous } = child;
      const comments = danglingComments.filter(
        ({ start }) =>
          previous &&
          start.index > previous.start.index &&
          start.index < bracket.start.index
      );
      return [
        ...comments.map(comment => [
          printComment(comment),
          comment.type === SyntaxType.LineComment ? hardline : ""
        ]),
        bracket.value
      ];
    }, "children");
  },

  type_parameter(path, print) {
    return join(" ", path.map(print, "children"));
  },

  type_bound(path, print, options) {
    const [firstType, ...restTypes] = path.map(
      child => [
        child.isFirst ? "" : printTypeSeparator(child, "&", "start", options),
        print(child)
      ],
      "namedChildren"
    );
    const bound: Doc[] = ["extends ", firstType];
    if (restTypes.length) {
      bound.push(
        group(indent(restTypes), {
          shouldBreak: willBreak(firstType)
        })
      );
    }
    return bound;
  },

  type_arguments: printTypeParameters,

  wildcard(path, print) {
    return join(" ", path.map(print, "children"));
  }
} satisfies Partial<NamedNodePrinters>;
