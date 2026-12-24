# Contribuir a Prettier Java

Para empezar a trabajar, instala las dependencias y ejecuta la compilación completa:

```bash
yarn
yarn ci
```

También puedes consultar los demás scripts disponibles para los flujos de desarrollo:

```bash
yarn run
```

## Probar tus cambios

Si quieres comprobar el impacto de tus cambios en un código de ejemplo, edita el archivo scripts/single-printer-run/\_input.java y ejecuta

```bash
node scripts/update-test-output.js -single
```

El código formateado con Prettier se mostrará en scripts/single-printer-run/\_output.java.

También es posible formatear un repositorio entero con Prettier ejecutando el siguiente comando:

```bash
node scripts/update-test-output.js -repository relative/path/to/the/repository
```

El resultado se guardará dentro de test-samples/repository-name. La ruta tras -repository se resuelve desde scripts/; ../app es prettier-java/app, no un app hermano del repositorio.

> **Advertencia:** si `test-samples/repository-name` ya existe, el comando lo elimina recursivamente y lo sustituye por la copia nueva, así que guarda antes cualquier cambio local que quieras conservar (esto también ocurre si otro repositorio distinto tiene el mismo nombre). No pases como ruta de `-repository` el propio directorio de salida (por ejemplo, `../test-samples/repository-name`): la ruta de origen y la de destino coincidirían y el script borraría el origen antes de copiarlo.

Para comprobar la estabilidad del reformateo, puedes ejecutar Prettier varias veces con la opción `-times` (por ejemplo, 5 veces):

```bash
node scripts/update-test-output.js -single -times 5
```

Si ejecutas:

```bash
node scripts/update-test-output.js
```

Simplemente se actualizarán todas las pruebas ubicadas en la carpeta test/unit-test.

Si quieres ejecutar todas las pruebas, usa simplemente el siguiente comando:

```bash
yarn test
```

## Formato

El código fuente de prettier-java está formateado (como no podía ser de otra manera) con Prettier.
Asegúrate de formatear correctamente el código fuente antes de confirmar los cambios ejecutando:

```bash
yarn run format:fix
```

## Pruebas unitarias

Todas las pruebas unitarias de este proyecto están implementadas con el [framework de pruebas Mocha](https://mochajs.org/)
y la biblioteca de aserciones [Chai](https://www.chaijs.com/).
