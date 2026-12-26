import { util, type AstPath, type Doc } from "prettier";
import { builders } from "prettier/doc";
import {
  SyntaxType,
  type ArrayAccessNode,
  type CommentNode,
  type FieldAccessNode,
  type MethodInvocationNode,
  type SyntaxNode
} from "./node-types.ts";
import parser from "./parser.ts";
import {
  createTypeCheckFunction,
  hasChild,
  isMember,
  printComment,
  type JavaParserOptions,
  type NamedNodePath
} from "./printers/helpers.ts";

const { hasNewline, isPreviousLineEmpty, skipNewline, skipSpaces } = util;
const { breakParent, hardline, line, lineSuffix } = builders;

const prettierIgnoreRangesByTree = new WeakMap<
  SyntaxNode,
  PrettierIgnoreRange[]
>();

export function determinePrettierIgnoreRanges(tree: SyntaxNode) {
  const { comments } = tree;
  if (!comments) {
    return;
  }
  const ranges = comments
    .filter(({ value }) =>
      /^\/(?:\/\s*(?:prettier-ignore-(?:start|end)|@formatter:(?:off|on))\s*|\*\s*(?:prettier-ignore-(?:start|end)|@formatter:(?:off|on))\s*\*\/)$/.test(
        value
      )
    )
    .reduce((ranges, { value, start }) => {
      const previous = ranges.at(-1);
      if (value.includes("start") || value.includes("off")) {
        if (previous?.end !== Infinity) {
          ranges.push({ start: start.index, end: Infinity });
        }
      } else if (previous?.end === Infinity) {
        previous.end = start.index;
      }
      return ranges;
    }, new Array<PrettierIgnoreRange>());
  prettierIgnoreRangesByTree.set(tree, ranges);
}

export function isFullyBetweenPrettierIgnore(path: AstPath<SyntaxNode>) {
  const { node, root } = path;
  const start = parser.locStart(node);
  const end = parser.locEnd(node);
  return (
    prettierIgnoreRangesByTree
      .get(root)
      ?.some(range => range.start < start && end < range.end) === true
  );
}

export function isPrettierIgnore(comment: CommentNode) {
  return /^(\/\/\s*prettier-ignore|\/\*\s*prettier-ignore\s*\*\/)$/.test(
    comment.value
  );
}

export function canAttachComment(node: SyntaxNode, ancestors: SyntaxNode[]) {
  if (!node.isNamed) {
    return isBinaryOperator(node);
  }
  switch (node.type) {
    case SyntaxType.EnumBodyDeclarations:
    case SyntaxType.Modifier:
    case SyntaxType.Program:
    case SyntaxType.StringTemplateBegin:
    case SyntaxType.StringTemplateEnd:
    case SyntaxType.StringTemplateMid:
    case SyntaxType.TextBlockTemplateBegin:
    case SyntaxType.TextBlockTemplateEnd:
    case SyntaxType.TextBlockTemplateMid:
    case SyntaxType.Visibility:
      return false;
    case SyntaxType.ParenthesizedExpression: {
      const [parent] = ancestors;
      return !(
        parent.isNamed &&
        [
          SyntaxType.DoStatement,
          SyntaxType.IfStatement,
          SyntaxType.SwitchExpression,
          SyntaxType.SynchronizedStatement,
          SyntaxType.TryStatement,
          SyntaxType.TryWithResourcesStatement,
          SyntaxType.WhileStatement
        ].includes(parent.type)
      );
    }
    default:
      return true;
  }
}

export function handleLineComment(
  commentNode: CommentNode,
  _: string,
  options: JavaParserOptions
) {
  return [
    handleBinaryExpressionComments,
    handleFormalParametersComments,
    handleFqnOrRefTypeComments,
    handleIfStatementComments,
    handleJumpStatementComments,
    handleLabeledStatementComments,
    handleLambdaExpressionComments,
    handleMemberChainComments,
    handleModifiersComments,
    handleNameComments,
    handleTernaryExpressionComments,
    handleTryStatementComments,
    handleTypeSeparatorComments
  ].some(fn => fn(commentNode, options));
}

export function handleRemainingComment(commentNode: CommentNode) {
  return [
    handleFqnOrRefTypeComments,
    handleNameComments,
    handleJumpStatementComments,
    handleTypeSeparatorComments
  ].some(fn => fn(commentNode));
}

function handleBinaryExpressionComments(
  commentNode: CommentNode,
  options: JavaParserOptions
) {
  const { enclosingNode, precedingNode, followingNode } = commentNode;
  if (enclosingNode?.type === SyntaxType.BinaryExpression) {
    if (isBinaryOperator(followingNode)) {
      if (options.experimentalOperatorPosition === "start") {
        util.addLeadingComment(followingNode, commentNode);
      } else {
        util.addTrailingComment(followingNode, commentNode);
      }
      return true;
    } else if (
      options.experimentalOperatorPosition === "start" &&
      isBinaryOperator(precedingNode)
    ) {
      util.addLeadingComment(precedingNode, commentNode);
      return true;
    }
  }
  return false;
}

function handleFormalParametersComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode, followingNode } = commentNode;
  if (
    enclosingNode?.type === SyntaxType.FormalParameters &&
    !precedingNode &&
    !followingNode
  ) {
    util.addDanglingComment(enclosingNode, commentNode, undefined);
    return true;
  }
  return false;
}

function handleFqnOrRefTypeComments(commentNode: CommentNode) {
  const { enclosingNode, followingNode } = commentNode;
  if (
    enclosingNode?.type === SyntaxType.ScopedTypeIdentifier &&
    followingNode
  ) {
    util.addLeadingComment(followingNode, commentNode);
    return true;
  }
  return false;
}

function handleIfStatementComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode } = commentNode;
  if (
    enclosingNode?.type === SyntaxType.IfStatement &&
    precedingNode?.fieldName === "consequence"
  ) {
    util.addDanglingComment(enclosingNode, commentNode, undefined);
    return true;
  }
  return false;
}

function handleJumpStatementComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode, followingNode } = commentNode;
  if (
    enclosingNode &&
    !precedingNode &&
    !followingNode &&
    (enclosingNode.type === SyntaxType.BreakStatement ||
      enclosingNode.type === SyntaxType.ContinueStatement ||
      enclosingNode.type === SyntaxType.ReturnStatement)
  ) {
    util.addTrailingComment(enclosingNode, commentNode);
    return true;
  }
  return false;
}

function handleLabeledStatementComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode } = commentNode;
  if (
    enclosingNode?.type === SyntaxType.LabeledStatement &&
    precedingNode?.type === SyntaxType.Identifier
  ) {
    util.addLeadingComment(precedingNode, commentNode);
    return true;
  }
  return false;
}

function handleLambdaExpressionComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode, followingNode } = commentNode;
  if (
    enclosingNode?.type === SyntaxType.LambdaExpression &&
    precedingNode &&
    followingNode &&
    enclosingNode.children.find(({ type }) => type === "->")!.end.index <
      commentNode.start.index
  ) {
    if (followingNode.type === SyntaxType.Block) {
      if (followingNode.namedChildren.length) {
        util.addLeadingComment(followingNode.namedChildren[0], commentNode);
      } else {
        util.addDanglingComment(followingNode, commentNode, undefined);
      }
    } else {
      util.addLeadingComment(followingNode, commentNode);
    }
    return true;
  }
}

function handleMemberChainComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode } = commentNode;
  if (isMember(enclosingNode)) {
    if (commentNode.end.index <= enclosingNode.start.index) {
      const memberChainRoot = getMemberChainRoot(enclosingNode);
      util.addLeadingComment(memberChainRoot, commentNode);
      return true;
    }
    if (
      precedingNode &&
      (enclosingNode.type === SyntaxType.FieldAccess ||
        precedingNode.end.row < commentNode.start.row) &&
      precedingNode === getMemberObject(enclosingNode)
    ) {
      util.addLeadingComment(enclosingNode, commentNode);
      return true;
    }
  }
  return false;
}

function getMemberChainRoot(node: SyntaxNode): SyntaxNode {
  let current = node;
  while (isMember(current)) {
    const next = getMemberObject(current);
    if (!next) {
      return current;
    } else {
      current = next;
    }
  }
  return current;
}

function handleModifiersComments(commentNode: CommentNode) {
  const { precedingNode } = commentNode;
  if (precedingNode?.type === SyntaxType.Modifiers) {
    util.addTrailingComment(precedingNode, commentNode);
    return true;
  }
  return false;
}

function handleNameComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode } = commentNode;
  if (
    enclosingNode &&
    precedingNode?.type === SyntaxType.Identifier &&
    (enclosingNode.type === SyntaxType.ScopedIdentifier ||
      enclosingNode.type === SyntaxType.ModuleDeclaration ||
      enclosingNode.type === SyntaxType.PackageDeclaration ||
      enclosingNode.type === SyntaxType.ScopedTypeIdentifier)
  ) {
    util.addTrailingComment(precedingNode, commentNode);
    return true;
  }
  return false;
}

function handleTernaryExpressionComments(commentNode: CommentNode) {
  const { enclosingNode, precedingNode, followingNode } = commentNode;
  if (
    enclosingNode?.type === SyntaxType.TernaryExpression &&
    precedingNode?.isNamed &&
    followingNode?.isNamed &&
    precedingNode.end.row < commentNode.start.row &&
    commentNode.end.row < followingNode.start.row
  ) {
    util.addLeadingComment(followingNode, commentNode);
    return true;
  }
  return false;
}

function handleTryStatementComments(commentNode: CommentNode) {
  const { enclosingNode, followingNode } = commentNode;
  if (
    enclosingNode &&
    (enclosingNode.type === SyntaxType.CatchClause ||
      enclosingNode.type === SyntaxType.TryStatement ||
      enclosingNode.type === SyntaxType.TryWithResourcesStatement) &&
    followingNode?.isNamed
  ) {
    const block =
      followingNode.type === SyntaxType.CatchClause
        ? followingNode.bodyNode
        : followingNode.type === SyntaxType.FinallyClause
          ? followingNode.namedChildren[0]
          : null;
    if (!block) {
      return false;
    }
    const blockStatement = block.namedChildren.at(0);
    if (blockStatement) {
      util.addLeadingComment(blockStatement, commentNode);
    } else {
      util.addDanglingComment(block, commentNode, undefined);
    }
    return true;
  }
  return false;
}

function getMemberObject(
  node: ArrayAccessNode | FieldAccessNode | MethodInvocationNode
) {
  return node.type === SyntaxType.ArrayAccess
    ? node.arrayNode
    : node.objectNode;
}

// the operator in `A & B` and `A | B` is not printed as a node, so its comments
// go to the types around it
function handleTypeSeparatorComments(commentNode: CommentNode) {
  const { enclosingNode, start, end } = commentNode;
  if (!hasTypeSeparators(enclosingNode)) {
    return false;
  }
  const types: SyntaxNode[] =
    enclosingNode.type === SyntaxType.CastExpression
      ? enclosingNode.typeNodes
      : enclosingNode.namedChildren;
  const nextIndex = types.findIndex(type => type.start.index > start.index);
  if (nextIndex < 1) {
    return false;
  }

  const previousType = types[nextIndex - 1];
  const nextType = types[nextIndex];
  const separator = enclosingNode.children.find(
    child =>
      isBinaryOperator(child) &&
      child.start.index > previousType.start.index &&
      child.start.index < start.index
  );
  if (!separator) {
    util.addTrailingComment(previousType, commentNode);
    return true;
  }

  const offset = enclosingNode.start.index;
  const textBetween = enclosingNode.value.slice(
    separator.end.index - offset,
    start.index - offset
  );
  // a cast prints the operator at the end of the line, so only a line comment
  // right after it goes to the previous type, elsewhere all comments at the end
  // of a line do, to keep their order
  const belongsToNextType =
    enclosingNode.type === SyntaxType.CastExpression
      ? commentNode.type === SyntaxType.BlockComment ||
        !/^[ \t]*$/.test(textBetween)
      : end.row === nextType.start.row;
  if (belongsToNextType) {
    util.addLeadingComment(nextType, commentNode);
  } else {
    util.addTrailingComment(previousType, commentNode);
  }
  return true;
}

const binaryOperators = new Set([
  "<<",
  ">>",
  ">>>",
  "instanceof",
  "<=",
  ">=",
  "==",
  "-",
  "+",
  "&&",
  "&",
  "^",
  "!=",
  "||",
  "|",
  "*",
  "/",
  "%"
]);
function isBinaryOperator(node?: SyntaxNode) {
  return node !== undefined && binaryOperators.has(node.type);
}

const hasTypeSeparators = createTypeCheckFunction([
  SyntaxType.CastExpression,
  SyntaxType.CatchType,
  SyntaxType.TypeBound
]);

type PrettierIgnoreRange = {
  start: number;
  end: number;
};

function printLeadingComment(path: AstPath<CommentNode>) {
  const comment = path.node;
  const parts: Doc[] = [printComment(comment)];

  const originalText = path.root.value;
  const isBlock = comment.type === SyntaxType.BlockComment;

  // Leading block comments should see if they need to stay on the
  // same line or not.
  if (isBlock) {
    let lineBreak: Doc = " ";
    if (hasNewline(originalText, parser.locEnd(comment))) {
      if (
        hasNewline(originalText, parser.locStart(comment), { backwards: true })
      ) {
        lineBreak = hardline;
      } else {
        lineBreak = line;
      }
    }

    parts.push(lineBreak);
  } else {
    parts.push(hardline);
  }

  const index = skipNewline(
    originalText,
    skipSpaces(originalText, parser.locEnd(comment))
  );

  if (index !== false && hasNewline(originalText, index)) {
    parts.push(hardline);
  }

  return parts;
}

function printTrailingComment(
  path: AstPath<CommentNode>,
  previousComment?: { doc: Doc; isBlock: boolean; hasLineSuffix: boolean }
): NonNullable<typeof previousComment> {
  const comment = path.node;
  const printed = printComment(comment);

  const originalText = path.root.value;
  const isBlock = comment.type === SyntaxType.BlockComment;

  if (
    (previousComment?.hasLineSuffix && !previousComment?.isBlock) ||
    hasNewline(originalText, parser.locStart(comment), { backwards: true })
  ) {
    // This allows comments at the end of nested structures:
    // {
    //   1,
    //   2
    //   // A comment
    // }
    // Those kinds of comments are almost always leading comments, but
    // here it doesn't go "outside" the block and turns it into a
    // trailing comment for `2`. We can simulate the above by checking
    // if this a comment on its own line; normal trailing comments are
    // always at the end of another expression.

    const isLineBeforeEmpty = isPreviousLineEmpty(
      originalText,
      parser.locStart(comment)
    );

    return {
      doc: lineSuffix([hardline, isLineBeforeEmpty ? hardline : "", printed]),
      isBlock,
      hasLineSuffix: true
    };
  }

  if (!isBlock || previousComment?.hasLineSuffix) {
    return {
      doc: [lineSuffix([" ", printed]), breakParent],
      isBlock,
      hasLineSuffix: true
    };
  }

  return { doc: [" ", printed], isBlock, hasLineSuffix: false };
}

function printLeadingComments(path: NamedNodePath) {
  if (!hasChild(path, "comments")) {
    return [];
  }
  const docs: Doc[] = [];

  path.each(path => {
    const { node: comment } = path;
    if (!comment.leading) {
      return;
    }

    docs.push(printLeadingComment(path));
  }, "comments");

  return docs;
}

function printTrailingComments(path: NamedNodePath) {
  if (!hasChild(path, "comments")) {
    return [];
  }
  const docs: Doc[] = [];
  let printedTrailingComment:
    ReturnType<typeof printTrailingComment> | undefined;

  path.each(path => {
    const { node: comment } = path;
    if (!comment.trailing) {
      return;
    }

    printedTrailingComment = printTrailingComment(path, printedTrailingComment);

    docs.push(printedTrailingComment.doc);
  }, "comments");

  return docs;
}

export function printCommentsSeparately(path: NamedNodePath) {
  return {
    leading: printLeadingComments(path),
    trailing: printTrailingComments(path)
  };
}

export function printComments(path: NamedNodePath, doc: Doc) {
  const leading = printLeadingComments(path);
  const trailing = printTrailingComments(path);
  return leading.length || trailing.length ? [leading, doc, trailing] : doc;
}
