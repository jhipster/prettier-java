[![Prettier Java Banner](https://raw.githubusercontent.com/jhipster/prettier-java/main/logo/prettier-java-banner-light.svg)](https://www.jhipster.tech/prettier-java/)

# Prettier Java 插件

[![CI Status](https://img.shields.io/github/actions/workflow/status/jhipster/prettier-java/github-ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/jhipster/prettier-java/actions/workflows/github-ci.yml?query=branch%3Amain) [![npm version](https://img.shields.io/npm/v/prettier-plugin-java.svg?style=flat-square)](https://www.npmjs.com/package/prettier-plugin-java) [![weekly downloads from npm](https://img.shields.io/npm/dw/prettier-plugin-java.svg?style=flat-square)](https://www.npmjs.com/package/prettier-plugin-java) [![code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square)](https://github.com/prettier/prettier#badge)

## 简介

Prettier 是一个有主张的代码格式化器。它通过解析你的代码并按自己的规则重新打印来强制执行一致的代码风格，同时考虑最大行宽，必要时换行。

本插件为 Prettier 增加 Java 语言支持。

### 输入

<!-- prettier-ignore -->
```java
public class HelloWorld {
public static void main(String[] args) {System.out.println("Hello World!");;;;;}

@Override
public String toString() {
  return "Hello World";
}
  public int sum(int argument1,int argument2,int argument3,int argument4,int argument5
  ) {
    return argument1+argument2+ argument3 +argument4  + argument5;
  }
}
```

### 输出

```java
public class HelloWorld {

  public static void main(String[] args) {
    System.out.println("Hello World!");
  }

  @Override
  public String toString() {
    return "Hello World";
  }

  public int sum(
    int argument1,
    int argument2,
    int argument3,
    int argument4,
    int argument5
  ) {
    return argument1 + argument2 + argument3 + argument4 + argument5;
  }
}
```

### 在线试用

你可以在我们的 [playground](https://www.jhipster.tech/prettier-java/playground) 中试用本插件！

## 开始使用

### 安装

npm：

```shell
npm install --save-dev --save-exact prettier prettier-plugin-java
```

Yarn：

```shell
yarn add --dev --exact prettier prettier-plugin-java
```

### 使用

npm：

```shell
npx prettier --plugin=prettier-plugin-java --write "**/*.java"
```

Yarn：

```shell
yarn exec prettier --plugin=prettier-plugin-java --write "**/*.java"
```

### 集成

- [编辑器](docs/advanced_usage.md#ide-integrations)
- [Spotless](https://github.com/diffplug/spotless) 让你可以从 [Gradle](https://github.com/diffplug/spotless/tree/main/plugin-gradle#prettier) 或 [Maven](https://github.com/diffplug/spotless/tree/main/plugin-maven#prettier) 运行 Prettier

## 贡献

参见 [CONTRIBUTING.md](CONTRIBUTING.md)。