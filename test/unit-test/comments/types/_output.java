import java.io.* /* trailing */;
import java.util.*; // line

class Types<A extends B /* bound */ & C> {

  byte[/* 32 */] hash;
  int[/* rows */][/* columns */] grid;
  int[// line
  ] numbers;
  List<String> names = new ArrayList</* String */>();
  int[] initialized = new int[/* 2 */] { 1, 2 };

  void method(String[/* args */] args) {
    try {
      run();
    } catch (A /* first */ | B /* second */ e) {
      throw e;
    }
    run((A /* first */ & /* second */ B) args);
    run(
      (
        A
        // before
        & B
      ) args
    );
    run(
      (
        A &
        /* first */ // second
        B
      ) args
    );
    run(
      (
        A // first
        & /* second */ B
      ) args
    );
    run(
      (
        A &
        // own line
        B
      ) args
    );
  }

  void separators() {
    try {
      run();
    } catch (
      A
      // own line
      | B // end of line
      | /* block */ // line
      C |
      /* own line */
      D e
    ) {
      throw e;
    }
  }

  <
    T extends A // end of line
      & B
      // own line
      & C &
      /* own line */
      D
  > void bounds() {}
}
