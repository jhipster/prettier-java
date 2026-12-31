class OperatorPrecedence {

  boolean ternaryCondition(boolean a, boolean b, boolean c, boolean d) {
    return (a || b) ? c : d;
  }

  boolean ternaryConditionXor(boolean a, boolean b, boolean c, boolean d) {
    return (a ^ b) ? c : d;
  }

  boolean mixedConditionalOperators(boolean a, boolean b, boolean c) {
    boolean andOr = (a && b) || c;
    boolean orAnd = a || (b && c);
    boolean bitwiseAndLogical = (a & b) && c;
    boolean bitwiseOrLogical = (a | b) || c;
    boolean bitwiseXorLogical = (a ^ b) && c;
    boolean bitwiseMix = (a & b) | c;
    return (
      andOr &&
      orAnd &&
      bitwiseAndLogical &&
      bitwiseOrLogical &&
      bitwiseXorLogical &&
      bitwiseMix
    );
  }

  boolean negativeCases(boolean a, boolean b, boolean c, boolean d) {
    boolean branch = a ? b || c : d;
    boolean alternate = a ? b : c || d;
    boolean equality = a == b ? c : d;
    boolean single = a && b && c;
    return branch && alternate && equality && single;
  }

  boolean relationalCondition(int a, int b, boolean c, boolean d) {
    return a > b ? c : d;
  }

  boolean longTernaryCondition(
    boolean firstLongCondition,
    boolean secondLongCondition,
    boolean thirdLongCondition,
    boolean consequent,
    boolean alternate
  ) {
    return (firstLongCondition || secondLongCondition || thirdLongCondition)
      ? consequent
      : alternate;
  }

  int shiftAndArithmetic(int x, int y, int z) {
    int left = (x + y) << 2;
    int right = x << (y + z);
    int product = x * y + z;
    return left + right + product;
  }
}
