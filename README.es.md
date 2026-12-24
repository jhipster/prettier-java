[English](README.md) | [Español](README.es.md)

[![Prettier Java Banner](https://raw.githubusercontent.com/jhipster/prettier-java/main/logo/prettier-java-banner-light.svg)](https://www.jhipster.tech/prettier-java/)

# Complemento de Prettier para Java

[![CI Status](https://img.shields.io/github/actions/workflow/status/jhipster/prettier-java/github-ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/jhipster/prettier-java/actions/workflows/github-ci.yml?query=branch%3Amain) [![npm version](https://img.shields.io/npm/v/prettier-plugin-java.svg?style=flat-square)](https://www.npmjs.com/package/prettier-plugin-java) [![weekly downloads from npm](https://img.shields.io/npm/dw/prettier-plugin-java.svg?style=flat-square)](https://www.npmjs.com/package/prettier-plugin-java) [![code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square)](https://github.com/prettier/prettier#badge)

## Introducción

Prettier es un formateador de código con criterios propios. Impone un estilo coherente analizando tu código y volviendo a imprimirlo con sus propias reglas, que tienen en cuenta la longitud máxima de línea y ajustan el código cuando es necesario.

Este complemento añade compatibilidad con el lenguaje Java a Prettier.

### Entrada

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

### Salida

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

### Entorno de pruebas

¡Puedes probar el complemento en nuestro [entorno de pruebas](https://www.jhipster.tech/prettier-java/playground)!

## Primeros pasos

### Instalación

npm:

```shell
npm install --save-dev --save-exact prettier prettier-plugin-java
```

Yarn:

```shell
yarn add --dev --exact prettier prettier-plugin-java
```

### Uso

npm:

```shell
npx prettier --plugin=prettier-plugin-java --write "**/*.java"
```

Yarn:

```shell
yarn exec prettier --plugin=prettier-plugin-java --write "**/*.java"
```

### Integración

- [Editores](docs/advanced_usage.md#ide-integrations)
- [Spotless](https://github.com/diffplug/spotless) te permite ejecutar Prettier desde [Gradle](https://github.com/diffplug/spotless/tree/main/plugin-gradle#prettier) o [Maven](https://github.com/diffplug/spotless/tree/main/plugin-maven#prettier)

## Contribuir

Consulta [CONTRIBUTING.es.md](CONTRIBUTING.es.md).
