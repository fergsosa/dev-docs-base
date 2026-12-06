# TypeScript

![TypeScript](../../src/img/portada/typescript.avif)

## ¿Qué es TypeScript?

TypeScript es un **superset de JavaScript** desarrollado por **Microsoft** que agrega **tipado estático** y **características avanzadas** al lenguaje.  
Esto significa que todo código JavaScript válido también es válido en TypeScript, pero con la ventaja de **detectar errores antes de ejecutar el programa** gracias a su sistema de tipos.

**Diferencias clave respecto a JavaScript:**

- **Tipado estático**: permite definir tipos para variables, parámetros y funciones.
- **Compilación**: el código TypeScript debe compilarse a JavaScript para ser ejecutado.
- **Mejor autocompletado** y **detección temprana de errores** en editores como VSCode.
- Soporte para **características modernas** de ECMAScript antes de que estén disponibles en todos los navegadores.

## 2. ¿Para qué se usa?

TypeScript se utiliza principalmente para **desarrollo a gran escala** donde la **mantenibilidad** y la **calidad del código** son esenciales.

**Contextos ideales:**

- Aplicaciones **web complejas** con frameworks como _React_, _Angular_, _Vue_.
- Proyectos **backend** con _Node.js_.
- Librerías o **SDKs** que serán usadas por otros desarrolladores.
- Sistemas con **equipos grandes** que requieren un código estandarizado y predecible.

## 3. ¿Qué puedo construir con TypeScript?

Con TypeScript puedes desarrollar prácticamente **todo lo que se puede hacer con JavaScript**, pero con mayor robustez y escalabilidad:

- **Aplicaciones web** modernas (SPA, PWA).
- **APIs y microservicios** usando Node.js y Express.
- **Aplicaciones móviles** mediante _React Native_ o _Ionic_.
- **Librerías y herramientas** para la comunidad.
- **Automatizaciones y scripts** con mejor control de errores.

## 4. ¿Cuándo es más conveniente usarlo?

TypeScript es especialmente útil en situaciones donde:

- El **proyecto crecerá con el tiempo** y se integrarán múltiples módulos.
- **Trabajas en equipo**, y el tipado ayuda a entender y documentar el código.
- Necesitas **detectar errores en tiempo de desarrollo**, antes de que lleguen a producción.
- Buscas **mayor productividad** mediante autocompletado, refactorización segura y documentación automática.

> ⚠️ _En proyectos pequeños, prototipos o scripts simples, puede ser excesivo usar TypeScript debido a la configuración y compilación necesarias._

## Buenas prácticas recomendadas

**Buenas prácticas**

- Usa **tipos explícitos** (`string`, `number`, `boolean`) para mayor claridad.
- Mantén una **estructura clara de carpetas** en el proyecto.
- Activa `"strict": true` en el `tsconfig.json` para aprovechar al máximo el tipado.
- Evita usar `any`, a menos que sea absolutamente necesario.
- Escribe **interfaces y tipos reutilizables** para mayor consistencia.
- Documenta el código usando _JSDoc_ o comentarios claros.

**Patrones recomendados**

- **Programación modular**: dividir el código en módulos y componentes reutilizables.
- Uso de **interfaces** para definir contratos entre módulos.
- **Inyección de dependencias** en proyectos grandes.
- Aplicar **principios SOLID** para mejorar la arquitectura.

---

## Resumen rápido

**✅ Fortalezas principales:**

- Tipado estático que reduce errores.
- Excelente integración con editores como VSCode.
- Compatible con librerías y frameworks populares.
- Escalable para proyectos grandes y equipos.

**⚠️ Debilidades principales:**

- Requiere un proceso de compilación.
- Curva de aprendizaje inicial.
- Puede ser excesivo para proyectos pequeños.

**🛠️ Cuándo usarlo:**

- Aplicaciones web o backend a gran escala.
- Proyectos con múltiples desarrolladores.
- Librerías y SDKs que otros usarán.

**🚫 Cuándo evitarlo:**

- Prototipos rápidos o pruebas pequeñas.
- Scripts sencillos donde el tipado no aporta valor.

---

## Conceptos relacionados

Antes de comenzar a trabajar con TypeScript, es importante comprender algunos conceptos clave que te ayudarán a sacarle el máximo provecho al lenguaje.

### 1. JavaScript

TypeScript es un **superset de JavaScript**, por lo que debes conocer:

- Tipos primitivos: `string`, `number`, `boolean`, `null`, `undefined`.
- Funciones y parámetros.
- Objetos y arreglos.
- Clases y herencia.
- Módulos (`import` y `export`).

> ⚠️ _Sin una base sólida de JavaScript, aprender TypeScript será más complicado._

### 2. Tipado Estático

El **tipado estático** es la base de TypeScript.  
Permite definir y **validar el tipo de datos** en tiempo de desarrollo.

Ejemplo:

```typescript copy
let edad: number = 25;
edad = "veinticinco"; // ❌ Error: no se puede asignar string a number
```

**Beneficios:**

- Detectar errores antes de ejecutar el programa.
- Mejor autocompletado y documentación.
- Código más legible y seguro.

### 3. Interfaces y Tipos

Permiten **definir la forma de objetos** y estructurar mejor el código.

Ejemplo con `interface`:

```typescript copy
interface Usuario {
  id: number;
  nombre: string;
  activo: boolean;
}

const user: Usuario = {
  id: 1,
  nombre: "Fernando",
  activo: true,
};
```

### 4. Orientación a Objetos (POO)

TypeScript tiene soporte completo para POO:

- Clases (`class`)
- Herencia (`extends`)
- Modificadores de acceso (`public`, `private`, `protected`)
- Abstract Classes y Interfaces

Ejemplo:

```typescript copy
class Animal {
  constructor(public nombre: string) {}

  hacerSonido(): void {
    console.log(`${this.nombre} hace un sonido`);
  }
}

class Perro extends Animal {
  hacerSonido(): void {
    console.log(`${this.nombre} ladra`);
  }
}

const miPerro = new Perro("Firulais");
miPerro.hacerSonido();
```

### 5. Compilación y Transpilación

TypeScript **no se ejecuta directamente** en el navegador o Node.js.  
Debe **compilarse a JavaScript** mediante el comando:

```bash copy
tsc archivo.ts
```

Esto genera un archivo `.js` listo para ejecutarse.

**Archivos importantes:**

- `tsconfig.json`: archivo de configuración principal.
- `.ts` (código fuente en TypeScript).
- `.js` (código compilado en JavaScript).

### 6. Módulos y Namespaces

Para organizar el código en archivos separados y reutilizables:

```typescript copy
// archivo saludo.ts
export function saludar(nombre: string): string {
  return `Hola, ${nombre}`;
}

// archivo app.ts
import { saludar } from "./saludo";

console.log(saludar("Fernando"));
```

---

## Herramientas recomendadas

Estas herramientas te ayudarán a trabajar de manera más eficiente y profesional con TypeScript.

### 1. Node.js + NPM

Permite ejecutar y gestionar proyectos de TypeScript.

- Descargar en: [https://nodejs.org](https://nodejs.org)
- Verificar instalación:
  ```bash copy
  node -v
  npm -v
  ```

### 2. TypeScript Compiler (tsc)

El compilador oficial de TypeScript.

```bash copy
npm install -g typescript   # Instalación global
tsc -v                      # Verificar versión
tsc index.ts                # Compilar un archivo
tsc --init                  # Inicializar proyecto con `tsconfig.json`
```

### 3. Visual Studio Code (VSCode)

El editor más popular para trabajar con TypeScript.

Extensiones recomendadas:

- **TypeScript Hero**\
  Mejora la organización de imports.
- **ESLint**\
  Mantiene un estilo de código consistente.
- **Prettier**\
  Formateo automático de código.
- **Error Lens**\
  Destaca errores directamente en el editor.

### 4. ts-node

Permite ejecutar archivos TypeScript directamente **sin compilar manualmente**.

```bash copy
npm install -g ts-node    # Instalación
ts-node app.ts            # Uso
```

### 5. ESLint + Prettier

Mantienen el código limpio y legible.

Instalación rápida:

```bash copy
npm install eslint prettier -D
```

Configura un archivo `.eslintrc.json` y `.prettierrc`.

### 6. Git + GitHub

Para control de versiones y colaboración.

Comandos básicos:

```bash copy
git init
git add .
git commit -m "Primer commit"
git push origin main
```

### 7. Frameworks y Librerías compatibles

- **React con TypeScript**\
  Interfaces y props tipadas.
- **Express con TypeScript**\
  Backend robusto y escalable.
- **NestJS**\
  Framework orientado a microservicios y POO.
- **TypeORM / Prisma**\
  Manejo tipado de bases de datos.

---

## Snippets rápidos

Fragmentos de código que se usan **frecuentemente** al trabajar con TypeScript.  
Ideales para copiar y pegar en proyectos.

### 1. Declaración de variables con tipos

```typescript copy
let nombre: string = "Fernando";
let edad: number = 30;
let activo: boolean = true;
```

### 2. Función con tipado en parámetros y retorno

```typescript copy
function sumar(a: number, b: number): number {
  return a + b;
}
```

### 3. Interface básica para un objeto

```typescript copy
interface Usuario {
  id: number;
  nombre: string;
  activo: boolean;
}

const user: Usuario = {
  id: 1,
  nombre: "Fernando",
  activo: true,
};
```

### 4. Clase con constructor y método

```typescript copy
class Persona {
  constructor(
    public nombre: string,
    public edad: number,
  ) {}

  saludar(): void {
    console.log(`Hola, soy ${this.nombre}`);
  }
}

const persona = new Persona("Carlos", 28);
persona.saludar();
```

### 5. Uso de `enum`

```typescript copy
enum EstadoPedido {
  Pendiente,
  EnProceso,
  Entregado,
}

let estado: EstadoPedido = EstadoPedido.Pendiente;
```

### 6. Tipos genéricos

```typescript copy
function identidad<T>(valor: T): T {
  return valor;
}

console.log(identidad<string>("Hola"));
console.log(identidad<number>(123));
```

### 7. Promesa tipada

```typescript copy
function obtenerDatos(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Datos recibidos"), 1000);
  });
}
```

### 8. Import y export

```typescript copy
// archivo operaciones.ts
export function sumar(a: number, b: number): number {
  return a + b;
}

// archivo app.ts
import { sumar } from "./operaciones";
console.log(sumar(5, 3));
```

---

## Comandos

Resumen de los **comandos y sintaxis principales** con ejemplos breves.

### 1. Inicializar proyecto TypeScript

Crea un archivo de configuración `tsconfig.json`:

```bash copy
tsc --init
```

### 2. Compilar un archivo TypeScript

Convierte `.ts` a `.js`:

```bash copy
tsc archivo.ts
```

### 3. Ejecutar código sin compilar (ts-node)

```bash copy
ts-node app.ts
```

### 4. Tipos básicos

```typescript copy
let texto: string = "Hola";
let numero: number = 100;
let esActivo: boolean = false;
```

### 5. Tipo `any` (evitar en lo posible)

```typescript copy
let variable: any = "Puede ser cualquier cosa";
variable = 42;
```

### 6. Union Types

Permite más de un tipo en una variable.

```typescript copy
let id: string | number;
id = "abc";
id = 123;
```

### 7. Tipado en funciones

```typescript copy
function multiplicar(a: number, b: number): number {
  return a * b;
}
```

### 8. Parámetros opcionales

```typescript copy
function saludar(nombre?: string) {
  console.log(`Hola ${nombre || "desconocido"}`);
}
```

### 9. Interfaces

```typescript copy
interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

const item: Producto = { id: 1, nombre: "Laptop", precio: 1500 };
```

### 10. Uso de `readonly` y `optional (?)`

```typescript copy
interface Config {
  readonly version: string;
  descripcion?: string;
}

const conf: Config = { version: "1.0.0" };
// conf.version = "2.0.0"; ❌ Error
```

### 11. Genéricos

```typescript copy
function identidad<T>(valor: T): T {
  return valor;
}
```

### 12. Modificadores de clase

```typescript copy
class Vehiculo {
  public marca: string;
  private motor: string;
  protected modelo: string;

  constructor(marca: string, motor: string, modelo: string) {
    this.marca = marca;
    this.motor = motor;
    this.modelo = modelo;
  }
}
```

### 13. Compilar y vigilar cambios en tiempo real

```bash copy
tsc --watch
```

### 14. Instalar dependencias en proyecto

```bash copy
npm install typescript -D
npm install ts-node -D
```

### 15. Ejecutar proyecto con nodemon y ts-node

```bash copy
npx nodemon --exec ts-node src/index.ts
```

---

## Conceptos Claves

### 🟢 Básico

**1. ¿Qué es TypeScript y en qué se diferencia de JavaScript?**

TypeScript es un **superset de JavaScript** desarrollado por Microsoft que agrega **tipado estático** y características avanzadas al lenguaje.  
La diferencia principal es que TypeScript permite detectar errores en tiempo de desarrollo y debe **compilarse a JavaScript** antes de ejecutarse.

**Resumen:**

- **JavaScript:** lenguaje dinámico, tipado en tiempo de ejecución.
- **TypeScript:** lenguaje con tipado estático y detección temprana de errores.

**2. Tipos primitivos en TypeScript**

| variable            |          tipo | valor                |
| ------------------- | ------------: | -------------------- |
| `let nombre:`       |    `string =` | `"Fernando";`        |
| `let edad:`         |    `number =` | `30;`                |
| `let activo:`       |   `boolean =` | `true;`              |
| `let valor:`        |      `null =` | `null;`              |
| `let indefinido:`   | `undefined =` | `undefined;`         |
| `let numeroGrande:` |    `bigint =` | `9007199254740991n;` |
| `let id:`           |    `symbol =` | `Symbol("id");`      |

```bash copy
let nombre: string = "Fernando";                 # string
let edad: number = 30;                           # number
let activo: boolean = true;                      # boolean
let valor: null = null;                          # null
let indefinido: undefined = undefined;           # undefined
let numeroGrande: bigint = 9007199254740991n;    # bigint
let id: symbol = Symbol("id");                   # symbol
```

**3. Interfaces vs Type Aliases**

- **Interfaces (`interface`):**\
  Definen la estructura de objetos y permiten herencia.
- **Type Aliases (`type`):**\
  Pueden representar objetos, uniones, funciones, etc.

**Ejemplo:**

```typescript copy
interface Usuario {
  id: number;
  nombre: string;
}

type Resultado = "success" | "error";
```

**4. Union Types vs Intersection Types**

- **Union Types (`|`):** Permite **uno u otro tipo**.

```typescript copy
let id: number | string;
id = 10;
id = "ABC123";
```

- **Intersection Types (`&`):** Combina múltiples tipos en uno solo.

```typescript copy
interface Persona {
  nombre: string;
}
interface Empleado {
  salario: number;
}

type PersonaEmpleado = Persona & Empleado;
const trabajador: PersonaEmpleado = { nombre: "Ana", salario: 5000 };
```

**5. Tipar función con objeto como parámetro y valor de retorno**

```typescript copy
function calcularTotal(producto: { precio: number; cantidad: number }): number {
  return producto.precio * producto.cantidad;
}

const total = calcularTotal({ precio: 10, cantidad: 2 }); // 20
```

---

### 🟡 Intermedio

**6. Generics y ejemplo práctico**

Los **Generics** permiten escribir código reutilizable y flexible, indicando el tipo como parámetro.

```typescript copy
function encontrarElemento<T>(
  arr: T[],
  predicado: (item: T) => boolean,
): T | undefined {
  return arr.find(predicado);
}

const numeros = [1, 2, 3, 4];
const resultado = encontrarElemento(numeros, (num) => num > 2); // 3
```

**7. Utility Types y ejemplo real**

**Utility Types** son tipos predefinidos que ayudan a manipular otros tipos.

**Ejemplo con `Partial`:**  
Hace que todas las propiedades de un tipo sean opcionales.

```typescript copy
interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

function actualizarUsuario(id: number, cambios: Partial<Usuario>) {
  // Solo se pasan los campos que se quieren actualizar
}

actualizarUsuario(1, { nombre: "Carlos" });
```

**8. Significado de noImplicitAny**

Habilitar `noImplicitAny` en `tsconfig.json` obliga a **definir explícitamente los tipos**.  
Esto evita que TypeScript asigne automáticamente `any` cuando no se especifica el tipo.

```typescript copy
// ❌ Sin noImplicitAny, esto sería válido:
function sumar(a, b) {
  return a + b;
}

// ✅ Con noImplicitAny habilitado, se requiere tipado:
function sumar(a: number, b: number): number {
  return a + b;
}
```

**9. Type Guards y ejemplo práctico**

**Type Guards** permiten validar el tipo en tiempo de ejecución.

```typescript copy
interface Perro {
  ladrar: () => void;
}
interface Gato {
  maullar: () => void;
}

function esPerro(animal: Perro | Gato): animal is Perro {
  return (animal as Perro).ladrar !== undefined;
}

function hacerSonido(animal: Perro | Gato) {
  if (esPerro(animal)) {
    animal.ladrar();
  } else {
    animal.maullar();
  }
}
```

**10. Tuples vs Arreglos**

- **Tuples:**\
  Longitud y tipos **fijos**.
- **Arreglos normales:**\
  Longitud y tipos variables.

**Ejemplo:**

```typescript copy
let coordenadas: [number, number] = [10, 20];
// coordenadas[0] = "hola"; ❌ Error

let lista: number[] = [1, 2, 3];
lista.push(4); // ✅ Válido
```

Se usan en casos como representar **pares clave-valor** o datos estructurados.

---

### 🔴 Avanzado

**11. Decorators y tipos**

Los **Decorators** añaden metadatos o modifican el comportamiento de clases y elementos.

- **Clase:**

```typescript copy
function Log(clase: Function) {
  console.log(`Clase creada: ${clase.name}`);
}

@Log
class Persona {}
```

- **Método:**

```typescript copy
function MedirTiempo(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const metodoOriginal = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.time("Tiempo");
    const resultado = metodoOriginal.apply(this, args);
    console.timeEnd("Tiempo");
    return resultado;
  };
}

class Calculadora {
  @MedirTiempo
  sumar(a: number, b: number) {
    return a + b;
  }
}
```

**12. Conditional Types**

Permiten **definir tipos según una condición**.

```typescript copy
type EsString<T> = T extends string ? "Es texto" : "No es texto";

type Caso1 = EsString<string>; // "Es texto"
type Caso2 = EsString<number>; // "No es texto"
```

Esto ayuda a **crear tipos dinámicos y reutilizables**.

**13. Uso del tipo `never`**

El tipo `never` se utiliza en funciones que **nunca retornan un valor**, como errores o loops infinitos.

```typescript copy
function lanzarError(mensaje: string): never {
  throw new Error(mensaje);
}
```

Se usa para indicar que la función no tiene un punto de retorno.

**14. Migración de JavaScript a TypeScript**

**Estrategia:**

1. Configurar `tsconfig.json` con `"allowJs": true` y `"checkJs": false`.
2. Renombrar archivos `.js` a `.ts` de forma progresiva.
3. Activar `"strict": true` gradualmente.
4. Usar `Partial`, `any` temporalmente en lugares complejos.
5. Agregar pruebas automáticas antes y después de la migración.

**Configuraciones clave:**

- `"strict": true`
- `"noImplicitAny": true`
- `"strictNullChecks": true`

**15. Manejo seguro de múltiples esquemas en una API**

Usar **discriminated unions** para garantizar que todos los casos sean manejados.

```typescript copy
type RespuestaAPI =
  | { type: "usuario"; data: { id: number; nombre: string } }
  | { type: "producto"; data: { id: number; precio: number } };

function procesarRespuesta(respuesta: RespuestaAPI) {
  switch (respuesta.type) {
    case "usuario":
      console.log(respuesta.data.nombre);
      break;
    case "producto":
      console.log(respuesta.data.precio);
      break;
    default:
      const exhaustivo: never = respuesta;
      return exhaustivo;
  }
}
```

> Esto asegura que **TypeScript te obligue a cubrir todos los casos**.
