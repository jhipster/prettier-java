import java.io.* /* trailing */;
import java.util.* // line
;

class Types<A extends B /* bound */ & C> {
  byte[/* 32 */] hash;
  int[/* rows */][/* columns */] grid;
  int[ // line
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
  }
}
