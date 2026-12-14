import type { Pregunta } from "./types";

/**
 * Banco de Java (RA + traza). Sin nombres de demos del material (U0N / E0N).
 * Práctica: snippet en fences para CodigoVista. Teoría: RA conceptual.
 */
export const java: readonly Pregunta[] = [
  {
    id: "java-ut1-t-jdk",
    tema: "Entorno, JVM y JDK",
    tipo: "teoria",
    enunciado: "¿Qué instalas si vas a escribir y compilar programas Java?",
    opciones: [
      { id: "a", texto: "Solo la JVM: con ella basta para compilar." },
      { id: "b", texto: "El JDK, que incluye el compilador y también la JVM." },
      { id: "c", texto: "Un editor de texto. Java no necesita nada más instalado." },
      { id: "d", texto: "El JRE antiguo y, aparte, un compilador de C." },
    ],
    correcta: "b",
    explicacion:
      "El JDK es el kit de quien programa: javac y la JVM. La JVM sola ejecuta bytecode, no compila el .java. Un editor no sustituye al JDK, y el compilador de C no genera .class.",
  },
  {
    id: "java-ut1-t-jvm",
    tema: "Entorno, JVM y JDK",
    tipo: "teoria",
    enunciado: "¿Qué hace la JVM con un programa ya compilado?",
    opciones: [
      { id: "a", texto: "Ejecuta el bytecode y lo traduce para el sistema." },
      { id: "b", texto: "Edita el archivo .java mientras escribes." },
      { id: "c", texto: "Borra los comentarios y los guarda en otro archivo." },
      { id: "d", texto: "Convierte el programa en un .exe de Windows." },
    ],
    correcta: "a",
    explicacion:
      "La JVM ejecuta el bytecode del .class. No es el editor, no archiva comentarios y no fabrica un .exe. El mismo bytecode puede correr donde haya una JVM.",
  },
  {
    id: "java-ut1-t-main",
    tema: "Entorno, JVM y JDK",
    tipo: "teoria",
    enunciado: "¿Por dónde empieza a ejecutarse un programa Java de consola?",
    opciones: [
      { id: "a", texto: "Por la primera línea del archivo, aunque sea un comentario." },
      { id: "b", texto: "Por main: la JVM llama a ese método." },
      { id: "c", texto: "Por la línea package." },
      { id: "d", texto: "Por el primer System.out.println, esté donde esté." },
    ],
    correcta: "b",
    explicacion:
      "El punto de entrada es main. Los comentarios no se ejecutan. package solo organiza paquetes. println corre cuando el flujo llega a esa línea.",
  },
  {
    id: "java-ut1-p-nombre-clase",
    tema: "Entorno, JVM y JDK",
    tipo: "practica",
    enunciado: `El archivo se llama Hola.java y contiene esto. ¿Qué ocurre al compilar con javac Hola.java?

\`\`\`java
public class Adios {
    public static void main(String[] args) {
        System.out.println("Adios");
    }
}
\`\`\``,
    opciones: [
      { id: "a", texto: "Compila y genera Adios.class." },
      { id: "b", texto: "javac protesta: la clase pública debe llamarse igual que el archivo." },
      { id: "c", texto: "Compila si main está vacío." },
      { id: "d", texto: "Compila, y se ejecuta con java Hola.java." },
    ],
    correcta: "b",
    explicacion:
      "La clase pública y el .java tienen que coincidir. Un main vacío no lo arregla. Al ejecutar se usa el nombre de la clase, sin .java.",
  },
  {
    id: "java-ut1-p-hola",
    tema: "Entorno, JVM y JDK",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
System.out.println("Hola");
\`\`\``,
    opciones: [
      { id: "a", texto: "Hola mundo" },
      { id: "b", texto: "Hola" },
      { id: "c", texto: "\"Hola\"" },
      { id: "d", texto: "Nada: println no escribe en consola." },
    ],
    correcta: "b",
    explicacion:
      "println escribe exactamente el texto entre comillas, sin comillas extras. No añade «mundo» por su cuenta.",
  },
  {
    id: "java-ut1-t-string",
    tema: "Variables y tipos",
    tipo: "teoria",
    enunciado: "¿Cuál de estas declaraciones guarda el texto Hola?",
    opciones: [
      { id: "a", texto: "char saludo = \"Hola\";" },
      { id: "b", texto: "String saludo = \"Hola\";" },
      { id: "c", texto: "int saludo = \"Hola\";" },
      { id: "d", texto: "boolean saludo = \"Hola\";" },
    ],
    correcta: "b",
    explicacion:
      "String es el tipo del texto, entre comillas dobles. char guarda un solo carácter entre comillas simples. int y boolean no aceptan un texto.",
  },
  {
    id: "java-ut1-p-cast",
    tema: "Variables y tipos",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
double n = 3.1416;
System.out.println((int) n);
\`\`\``,
    opciones: [
      { id: "a", texto: "3.1416" },
      { id: "b", texto: "3" },
      { id: "c", texto: "4, porque redondea." },
      { id: "d", texto: "No compila: no se puede castear un double a int." },
    ],
    correcta: "b",
    explicacion:
      "(int) sobre un double corta los decimales. No redondea a 4, no deja el 3.1416 y el casteo sí está permitido.",
  },
  {
    id: "java-ut1-p-char",
    tema: "Variables y tipos",
    tipo: "practica",
    enunciado: `¿Qué representa (int) letra en este código?

\`\`\`java
char letra = 'A';
int codigo = (int) letra;
\`\`\``,
    opciones: [
      { id: "a", texto: "El texto \"A\"." },
      { id: "b", texto: "El código numérico de esa letra (ASCII/Unicode). No es el mismo que el de 'a'." },
      { id: "c", texto: "1, porque es la primera letra." },
      { id: "d", texto: "No compila: char y int no se relacionan." },
    ],
    correcta: "b",
    explicacion:
      "Un char pasado a int da su código. 'A' y 'a' no coinciden. No se convierte en el texto \"A\" ni en 1, y el casteo es legal.",
  },
  {
    id: "java-ut1-t-javadoc",
    tema: "Comentarios",
    tipo: "teoria",
    enunciado: "¿Cuál es el comentario JavaDoc?",
    opciones: [
      { id: "a", texto: "// Objetivo del método" },
      { id: "b", texto: "/* Objetivo del método */" },
      { id: "c", texto: "/** Objetivo del método */" },
      { id: "d", texto: "# Objetivo del método" },
    ],
    correcta: "c",
    explicacion:
      "El JavaDoc abre con /** y cierra con */. // es una sola línea. /* */ es el bloque, sin el segundo asterisco de apertura. La almohadilla no inicia un comentario en Java.",
  },
  {
    id: "java-ut1-t-linea",
    tema: "Comentarios",
    tipo: "teoria",
    enunciado: "¿Hasta dónde llega un comentario que empieza por //?",
    opciones: [
      { id: "a", texto: "Hasta el */ más cercano." },
      { id: "b", texto: "Hasta el final de esa línea." },
      { id: "c", texto: "Hasta el final del método." },
      { id: "d", texto: "Hasta la siguiente llave." },
    ],
    correcta: "b",
    explicacion:
      "// no tiene marca de cierre: acaba con la línea. */ cierra un bloque o un JavaDoc. No se extiende al resto del método ni hasta una llave.",
  },
  {
    id: "java-ut2-p-division",
    tema: "Operadores y básicos",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
int a = 17;
int b = 5;
System.out.println(a / b);
\`\`\``,
    opciones: [
      { id: "a", texto: "3" },
      { id: "b", texto: "3.4" },
      { id: "c", texto: "3.0" },
      { id: "d", texto: "2" },
    ],
    correcta: "a",
    explicacion:
      "Los dos operandos son int, así que / descarta los decimales y deja 3. 3.4 es a / (double) b. El resto 17 % 5 es 2, no el cociente.",
  },
  {
    id: "java-ut2-p-postfijo",
    tema: "Operadores y básicos",
    tipo: "practica",
    enunciado: `Tras ejecutar esto, ¿qué valor queda en n?

\`\`\`java
int n = 10;
n = n++;
\`\`\``,
    opciones: [
      { id: "a", texto: "11" },
      { id: "b", texto: "10" },
      { id: "c", texto: "9" },
      { id: "d", texto: "No compila." },
    ],
    correcta: "b",
    explicacion:
      "n++ entrega el valor antiguo, 10, y la asignación lo vuelve a guardar. El incremento se pierde. n = ++n sí dejaría 11. La sentencia es legal.",
  },
  {
    id: "java-ut2-t-radianes",
    tema: "Operadores y básicos",
    tipo: "teoria",
    enunciado: "Math.sin, Math.cos y Math.tan, ¿en qué unidad reciben el ángulo?",
    opciones: [
      { id: "a", texto: "En grados. Math.toRadians sobra." },
      { id: "b", texto: "En radianes. Math.toRadians pasa de grados a radianes." },
      { id: "c", texto: "En grados si importas java.lang.Math." },
      { id: "d", texto: "En enteros del 0 al 360. Un double no es válido." },
    ],
    correcta: "b",
    explicacion:
      "Esas tres funciones usan radianes. Math está en java.lang y no se importa. Aceptan double; el rango 0..360 en grados no es su entrada.",
  },
  {
    id: "java-ut2-t-if",
    tema: "Condicionales",
    tipo: "teoria",
    enunciado: "En un if (condicion), ¿qué tipo debe tener condicion?",
    opciones: [
      { id: "a", texto: "int: 0 es falso y cualquier otro valor es verdadero." },
      { id: "b", texto: "boolean (o una expresión que dé boolean)." },
      { id: "c", texto: "String: la cadena vacía es falsa." },
      { id: "d", texto: "Object: null es falso." },
    ],
    correcta: "b",
    explicacion:
      "En Java la condición de un if es boolean. No hay truthiness de enteros, cadenas ni null como en C o JavaScript.",
  },
  {
    id: "java-ut2-t-equals",
    tema: "Condicionales",
    tipo: "teoria",
    enunciado: "Para comparar el contenido de dos String, ¿qué usas?",
    opciones: [
      { id: "a", texto: "==, porque compara el texto." },
      { id: "b", texto: "equals, porque compara el contenido; == compara referencias." },
      { id: "c", texto: "compare, método estático de String." },
      { id: "d", texto: "===, como en JavaScript." },
    ],
    correcta: "b",
    explicacion:
      "equals compara el texto. == mira si es el mismo objeto en memoria. Java no tiene ===.",
  },
  {
    id: "java-ut2-p-switch",
    tema: "Condicionales",
    tipo: "practica",
    enunciado: `¿Qué imprime este switch clásico?

\`\`\`java
int n = 1;
switch (n) {
    case 1:
        System.out.print("a");
    case 2:
        System.out.print("b");
        break;
    default:
        System.out.print("c");
}
\`\`\``,
    opciones: [
      { id: "a", texto: "a" },
      { id: "b", texto: "ab" },
      { id: "c", texto: "abc" },
      { id: "d", texto: "No compila: falta break en case 1." },
    ],
    correcta: "b",
    explicacion:
      "Sin break en case 1 hay fall-through: imprime a y sigue a case 2 (b), luego break. default no corre. break no es obligatorio para compilar.",
  },
  {
    id: "java-ut2-p-while",
    tema: "Bucles",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
int n = 10;
while (n < 5) {
    System.out.print(n);
}
System.out.print("x");
\`\`\``,
    opciones: [
      { id: "a", texto: "10x" },
      { id: "b", texto: "x" },
      { id: "c", texto: "10" },
      { id: "d", texto: "Nada: el while no termina." },
    ],
    correcta: "b",
    explicacion:
      "while comprueba antes: 10 < 5 es falso, no entra al cuerpo. Después imprime x. Un do-while sí imprimiría 10.",
  },
  {
    id: "java-ut2-p-dowhile",
    tema: "Bucles",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
int n = 10;
do {
    System.out.print(n);
} while (n < 5);
\`\`\``,
    opciones: [
      { id: "a", texto: "10" },
      { id: "b", texto: "Nada" },
      { id: "c", texto: "1010" },
      { id: "d", texto: "5" },
    ],
    correcta: "a",
    explicacion:
      "do-while ejecuta el cuerpo una vez y luego comprueba. 10 < 5 es falso: no se repite. Un while no habría impreso nada.",
  },
  {
    id: "java-ut2-p-for-scope",
    tema: "Bucles",
    tipo: "practica",
    enunciado: `¿Compila este código?

\`\`\`java
for (int i = 0; i < 3; i++) {
    System.out.print(i);
}
System.out.print(i);
\`\`\``,
    opciones: [
      { id: "a", texto: "Sí: imprime 0123." },
      { id: "b", texto: "Sí: imprime 0122 (i vale 2 al salir)." },
      { id: "c", texto: "No: i no existe fuera del for." },
      { id: "d", texto: "Sí: imprime 0120." },
    ],
    correcta: "c",
    explicacion:
      "i declarada en la cabecera del for solo vive dentro del bucle. Usarla después no compila.",
  },
  {
    id: "java-ut2-p-for-print",
    tema: "Bucles",
    tipo: "practica",
    enunciado: `¿Qué imprime este bucle?

\`\`\`java
for (int i = 0; i < 3; i++) {
    System.out.print(i);
}
\`\`\``,
    opciones: [
      { id: "a", texto: "0123" },
      { id: "b", texto: "012" },
      { id: "c", texto: "123" },
      { id: "d", texto: "333" },
    ],
    correcta: "b",
    explicacion:
      "i recorre 0, 1 y 2. i < 3 corta antes del 3. No empieza en 1 ni imprime tres veces el 3.",
  },
  {
    id: "java-ut2-p-break",
    tema: "Bucles",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        break;
    }
    System.out.print(i);
}
\`\`\``,
    opciones: [
      { id: "a", texto: "1245" },
      { id: "b", texto: "12" },
      { id: "c", texto: "12345" },
      { id: "d", texto: "123" },
    ],
    correcta: "b",
    explicacion:
      "break sale del bucle. Cuando i es 3 no se imprime y no hay más vueltas. continue habría saltado solo el 3 (1245).",
  },
  {
    id: "java-ut2-p-continue",
    tema: "Bucles",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) {
        continue;
    }
    System.out.print(i);
}
\`\`\``,
    opciones: [
      { id: "a", texto: "24" },
      { id: "b", texto: "12345" },
      { id: "c", texto: "135" },
      { id: "d", texto: "1" },
    ],
    correcta: "c",
    explicacion:
      "continue salta el println en los pares. Quedan los impares 1, 3 y 5. No termina el bucle en el primer par.",
  },
  {
    id: "java-ut2-t-metodo",
    tema: "Métodos",
    tipo: "teoria",
    enunciado: "Un método static, ¿necesita una instancia de la clase para llamarlo?",
    opciones: [
      { id: "a", texto: "Sí: siempre new Demo() antes." },
      { id: "b", texto: "No: se llama con el nombre de la clase (o desde el mismo ámbito estático)." },
      { id: "c", texto: "Solo si devuelve void." },
      { id: "d", texto: "Solo si está en main." },
    ],
    correcta: "b",
    explicacion:
      "static pertenece a la clase. No hace falta instancia. El tipo de retorno no cambia eso.",
  },
  {
    id: "java-ut2-p-return",
    tema: "Métodos",
    tipo: "practica",
    enunciado: `Este método declara int como retorno. ¿Qué es correcto?

\`\`\`java
static int doble(int n) {
    System.out.println(n * 2);
}
\`\`\``,
    opciones: [
      { id: "a", texto: "Compila: println ya «devuelve» el número." },
      { id: "b", texto: "No compila: falta return de un int (o lanzar una excepción)." },
      { id: "c", texto: "Compila si el cuerpo está vacío." },
      { id: "d", texto: "Compila si return \"ok\"; al final." },
    ],
    correcta: "b",
    explicacion:
      "Hay que return un int en todos los caminos (o abortar con excepción). println no sustituye al return. El tipo debe coincidir.",
  },
  {
    id: "java-ut3-t-string-inmutable",
    tema: "Strings y envolventes",
    tipo: "teoria",
    enunciado: "¿Qué implica que String sea inmutable?",
    opciones: [
      { id: "a", texto: "No puedes crear más de un String en el programa." },
      { id: "b", texto: "Los métodos como toUpperCase no cambian el original: devuelven otro String." },
      { id: "c", texto: "Solo se puede concatenar con +." },
      { id: "d", texto: "equals no funciona con String." },
    ],
    correcta: "b",
    explicacion:
      "Inmutable: el objeto no cambia por dentro. Operaciones típicas devuelven una cadena nueva.",
  },
  {
    id: "java-ut3-p-equals",
    tema: "Strings y envolventes",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
String a = new String("si");
String b = new String("si");
System.out.print(a == b);
System.out.print(" ");
System.out.print(a.equals(b));
\`\`\``,
    opciones: [
      { id: "a", texto: "true true" },
      { id: "b", texto: "false true" },
      { id: "c", texto: "true false" },
      { id: "d", texto: "false false" },
    ],
    correcta: "b",
    explicacion:
      "new String crea dos objetos: == es false. equals compara el texto: true.",
  },
  {
    id: "java-ut4-t-array-length",
    tema: "Arrays",
    tipo: "teoria",
    enunciado: "En un array int[] a, ¿cómo obtienes el número de elementos?",
    opciones: [
      { id: "a", texto: "a.length()" },
      { id: "b", texto: "a.length (campo, sin paréntesis)" },
      { id: "c", texto: "a.size()" },
      { id: "d", texto: "Arrays.count(a)" },
    ],
    correcta: "b",
    explicacion:
      "En arrays length es un campo. length() es de String. size() es de colecciones como ArrayList.",
  },
  {
    id: "java-ut4-p-array-index",
    tema: "Arrays",
    tipo: "practica",
    enunciado: `¿Qué imprime este código?

\`\`\`java
int[] a = {10, 20, 30};
System.out.print(a[1]);
System.out.print(a.length);
\`\`\``,
    opciones: [
      { id: "a", texto: "103" },
      { id: "b", texto: "203" },
      { id: "c", texto: "2010" },
      { id: "d", texto: "No compila: length lleva paréntesis." },
    ],
    correcta: "b",
    explicacion:
      "El índice 1 es el segundo valor (20). length es 3. a[1] no es 10. length no lleva ().",
  },
  {
    id: "java-ut4-t-arraylist",
    tema: "ArrayList y mapas",
    tipo: "teoria",
    enunciado: "¿Qué ventaja principal tiene ArrayList frente a un array clásico?",
    opciones: [
      { id: "a", texto: "Ocupa siempre menos memoria que un array." },
      { id: "b", texto: "Crece (y puedes insertar/borrar) sin fijar el tamaño al crear." },
      { id: "c", texto: "Solo admite int." },
      { id: "d", texto: "No permite get por índice." },
    ],
    correcta: "b",
    explicacion:
      "ArrayList es redimensionable y tipado con genéricos. Sí tiene get por índice. No es solo int.",
  },
  {
    id: "java-ut4-p-map",
    tema: "ArrayList y mapas",
    tipo: "teoria",
    enunciado: "En un Map<String, Integer>, ¿qué identifica de forma única cada entrada?",
    opciones: [
      { id: "a", texto: "El orden de inserción siempre." },
      { id: "b", texto: "La clave (key)." },
      { id: "c", texto: "El valor (value), que no puede repetirse." },
      { id: "d", texto: "El índice numérico 0, 1, 2…" },
    ],
    correcta: "b",
    explicacion:
      "La clave identifica la entrada. Los valores sí pueden repetirse. HashMap no usa índice como un array.",
  },
  {
    id: "java-ut5-t-clase",
    tema: "POO básica",
    tipo: "teoria",
    enunciado: "¿Qué es una clase en Java?",
    opciones: [
      { id: "a", texto: "Solo un archivo .class en disco." },
      { id: "b", texto: "La plantilla de atributos y métodos a partir de la cual se crean objetos." },
      { id: "c", texto: "Sinónimo de método main." },
      { id: "d", texto: "Un tipo primitivo como int." },
    ],
    correcta: "b",
    explicacion:
      "La clase define el molde; new crea instancias. No es un primitivo ni solo main.",
  },
  {
    id: "java-ut5-t-encapsulacion",
    tema: "POO básica",
    tipo: "teoria",
    enunciado: "Encapsular un campo private y exponerlo con get/set, ¿para qué sirve?",
    opciones: [
      { id: "a", texto: "Para que el campo sea más rápido." },
      { id: "b", texto: "Para controlar el acceso y poder validar al leer o escribir." },
      { id: "c", texto: "Es obligatorio en todo campo de Java." },
      { id: "d", texto: "Solo sirve en interfaces." },
    ],
    correcta: "b",
    explicacion:
      "La encapsulación protege el estado y centraliza reglas. No es un requisito del compilador en cada campo.",
  },
  {
    id: "java-ut5-t-try",
    tema: "Excepciones",
    tipo: "teoria",
    enunciado: "¿Qué bloque se ejecuta casi siempre al salir de un try, haya o no excepción?",
    opciones: [
      { id: "a", texto: "catch" },
      { id: "b", texto: "finally" },
      { id: "c", texto: "throws" },
      { id: "d", texto: "default" },
    ],
    correcta: "b",
    explicacion:
      "finally corre al salir del try (salvo casos extremos como System.exit). catch solo si hay excepción del tipo adecuado.",
  },
  {
    id: "java-ut5-p-checked",
    tema: "Excepciones",
    tipo: "teoria",
    enunciado: "Una checked exception en un método, ¿qué obliga a hacer?",
    opciones: [
      { id: "a", texto: "Nada: Java las ignora." },
      { id: "b", texto: "Capturarla (try/catch) o declararla con throws." },
      { id: "c", texto: "Convertirla siempre en Error." },
      { id: "d", texto: "Usar solo RuntimeException." },
    ],
    correcta: "b",
    explicacion:
      "Las checked hay que manejarlas o propagarlas con throws. No se ignoran.",
  },
  {
    id: "java-ut6-t-herencia",
    tema: "Herencia",
    tipo: "teoria",
    enunciado: "La palabra extends en class B extends A indica…",
    opciones: [
      { id: "a", texto: "Que B es interfaz de A." },
      { id: "b", texto: "Que B hereda de A (A es la superclase)." },
      { id: "c", texto: "Que A y B son el mismo tipo." },
      { id: "d", texto: "Que B no puede tener métodos." },
    ],
    correcta: "b",
    explicacion:
      "extends enlaza herencia de clase. Las interfaces usan implements.",
  },
  {
    id: "java-ut7-t-jdbc",
    tema: "JDBC",
    tipo: "teoria",
    enunciado: "¿Para qué sirve JDBC en un programa Java?",
    opciones: [
      { id: "a", texto: "Para dibujar interfaces gráficas." },
      { id: "b", texto: "Para conectar y consultar bases de datos relacionales desde Java." },
      { id: "c", texto: "Para compilar el código a bytecode." },
      { id: "d", texto: "Para sustituir al recolector de basura." },
    ],
    correcta: "b",
    explicacion:
      "JDBC es la API de acceso a BD relacionales. No es GUI ni el compilador.",
  },
  {
    id: "java-ut9-t-lambda",
    tema: "Lambdas",
    tipo: "teoria",
    enunciado: "Una expresión lambda en Java representa sobre todo…",
    opciones: [
      { id: "a", texto: "Una clase abstracta con estado mutable obligatorio." },
      { id: "b", texto: "Una implementación breve de un método de una interfaz funcional." },
      { id: "c", texto: "Un sustituto de public static void main." },
      { id: "d", texto: "Un tipo primitivo nuevo." },
    ],
    correcta: "b",
    explicacion:
      "Las lambdas implementan interfaces funcionales (un método abstracto). No sustituyen a main ni son primitivos.",
  },
  {
    id: "java-ut9-t-stream",
    tema: "Streams",
    tipo: "teoria",
    enunciado: "En la API Stream, operaciones como map o filter son…",
    opciones: [
      { id: "a", texto: "Terminales: siempre cierran el stream al instante." },
      { id: "b", texto: "Intermedias: se encadenan y no se ejecutan del todo hasta una operación terminal." },
      { id: "c", texto: "Solo válidas sobre arrays de int." },
      { id: "d", texto: "Prohibidas junto a collect." },
    ],
    correcta: "b",
    explicacion:
      "map/filter son intermedias y perezosas; collect/forEach/count son terminales. Sirven con colecciones y más, no solo int[].",
  },
  {
    id: "java-ut9-p-optional",
    tema: "Optional",
    tipo: "teoria",
    enunciado: "¿Para qué se usa Optional en la API moderna de Java?",
    opciones: [
      { id: "a", texto: "Para sustituir todos los int por objetos." },
      { id: "b", texto: "Para expresar de forma explícita que un valor puede estar ausente, sin abusar de null." },
      { id: "c", texto: "Para crear hilos." },
      { id: "d", texto: "Para leer ficheros binarios." },
    ],
    correcta: "b",
    explicacion:
      "Optional comunica ausencia de valor. No es para hilos ni I/O binario genérico.",
  },
];
