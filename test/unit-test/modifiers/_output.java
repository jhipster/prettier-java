@AnnotationOne
@AnnotationTwo
@AnnotationThree
public static interface InterfaceWithModifiers {
  @AnnotationOne
  public static final String INTERFACE_CONSTANT = "abc";

  @AnnotationOne
  @AnnotationTwo
  public default @AnnotationThree String defaultMethod() {
    return INTERFACE_CONSTANT;
  }

  @AnnotationOne
  public static @AnnotationTwo String staticMethod() {
    return INTERFACE_CONSTANT;
  }

  public @AnnotationOne @AnnotationTwo void twoTrailingAnnotations();

  @AnnotationOne
  void onlyAnnotations();
}

@AnnotationOne
@AnnotationTwo
public abstract class AbstractClassWithModifiers {

  @Annotation
  private static volatile String field;

  @AnnotationOne
  @AnnotationTwo
  protected abstract synchronized @AnnotationThree String method();

  public @AnnotationOne @AnnotationTwo void twoTrailingAnnotations() {}

  @AnnotationOne
  void onlyAnnotations() {}
}

@AnnotationOne
@AnnotationTwo
public static final class ClassWithModifiers {

  @AnnotationOne
  @AnnotationTwo
  private static final transient String CONSTANT = "abc";

  @AnnotationOne
  @AnnotationTwo
  protected static final @AnnotationThree String CONSTANT_2 = "123";

  @AnnotationOne
  public static @AnnotationTwo String staticField;

  public @AnnotationOne @AnnotationTwo String twoTrailingAnnotations;

  @AnnotationOne
  String onlyAnnotations;

  @AnnotationOne
  @AnnotationTwo
  protected static final synchronized @AnnotationThree String method() {
    return CONSTANT;
  }

  public @AnnotationOne @AnnotationTwo void twoTrailingAnnotations() {}

  @AnnotationOne
  void onlyAnnotations() {}
}

class ClassWithCommentsBetweenModifiers {

  private /* final */ static int blockComment;

  /* moves with public */ public static int sortedBlockComment;

  public static int lineComment; // line comment

  public /* before annotation */ @AnnotationOne int annotation;

  public /* synchronized */ static void method(final /* parameter */ int a) {}
}
