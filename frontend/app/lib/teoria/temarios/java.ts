import { JAVA_EVALUACIONES } from "../javaEvaluaciones";
import type { TeoriaTemario } from "../types";

/**
 * Generado desde material/java (teoria) con
 * frontend/scripts/material-to-teoria-java.mjs. Corrige el .java fuente y regenera.
 */
export const temarioJava: TeoriaTemario = {
    slug: "java",
    titulo: "Java",
    descripcion:
        "Módulo Programación (código LOE 0485). EV1–EV3 y RA1–RA9: fundamentos, control de flujo, colecciones, POO, persistencia y programación funcional. Alineado con material/java.",
    evaluaciones: JAVA_EVALUACIONES,
    alcanceTitulo: "Temario de Java (LOE 0485)",
    alcanceLead:
        "Módulo Programación (LOE 0485), en tres evaluaciones (EV1–EV3) y resultados de aprendizaje RA1–RA9. Abajo, un resumen de cada bloque y cuánto material hay publicado.",
    temas: [
        {
            evaluacion: "EV1",
            unidad: "UT1 · Elementos de un programa",
            nivel: "Principiante",
            slug: "entorno-jvm-jdk",
            orden: 1,
            titulo: "Entorno, JVM y JDK",
            resumen: "Distinguir JVM y JDK al instalar Java, y comprobar el entorno con un\nprimer System.out.println.",
            lecturaMin: 16,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Programa 1",
                },
                {
                    kind: "p",
                    texto: "Distinguir JVM y JDK al instalar Java, y comprobar el entorno con un\nprimer System.out.println.",
                },
                {
                    kind: "p",
                    texto: "JVM (Java Virtual Machine): ejecuta el bytecode y lo adapta a tu sistema.",
                },
                {
                    kind: "p",
                    texto: "JDK (Java Development Kit): incluye el compilador y las herramientas para crear",
                },
                {
                    kind: "p",
                    texto: "Quien solo usa programas Java suele bastarle la JVM; nosotros necesitamos el JDK.",
                },
                {
                    kind: "code",
                    archivo: "U01_Programa1.java",
                    codigo: `public class U01_Programa1 {
    public static void main(String[] args) {
        System.out.println("¡Hola mundo! Esta es tu primera lección.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Programa 2",
                },
                {
                    kind: "p",
                    texto: "Reconocer las líneas mínimas de un programa Java (public class\ny public static void main) aunque aún no dominemos cada palabra.",
                },
                {
                    kind: "p",
                    texto: "public class U02_Programa2: la clase agrupa el código; su nombre debe",
                },
                {
                    kind: "p",
                    texto: "public static void main(String[] args): punto de entrada. Memoriza esta",
                },
                {
                    kind: "p",
                    texto: "System.out.println(...): escribe texto en la consola.",
                },
                {
                    kind: "code",
                    archivo: "U02_Programa2.java",
                    codigo: `public class U02_Programa2 {
    public static void main(String[] args) {
        System.out.println("¡Este es otro ejemplo de como imprimir mensajes!");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Programa 3",
                },
                {
                    kind: "p",
                    texto: "Ver que las llaves { } delimitan bloques y practicar varios\nSystem.out.println dentro del main.",
                },
                {
                    kind: "p",
                    texto: "CONTENIDO: Todo bloque tiene inicio y fin. En Java, { } abren y cierran el cuerpo de la clase y del main. Solo se ejecuta lo que está dentro; el JavaDoc y los comentarios no forman parte del bytecode. Puedes usar tantos println como necesites, cada uno en su línea.",
                },
                {
                    kind: "code",
                    archivo: "U03_Programa3.java",
                    codigo: `public class U03_Programa3 {
    public static void main(String[] args) {
        System.out.println("!Hola mundo!");
        System.out.println("!Mi nombre es Agustin!");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Compilar y Ejecutar Terminal",
                },
                {
                    kind: "p",
                    texto: "Compilar y ejecutar desde la terminal con javac y java,\ny reconocer errores típicos de principiante. El IDE lo hace con un botón; aquí\nvemos qué ocurre por debajo.",
                },
                {
                    kind: "p",
                    texto: "javac: compilador del JDK. Convierte .java en .class.",
                },
                {
                    kind: "p",
                    texto: "java: lanza la JVM. Necesita el nombre de la clase (con paquete), sin",
                },
                {
                    kind: "p",
                    texto: "CONTENIDO: Un .java es texto. La JVM no lo ejecuta directamente: primero se compila a bytecode (.class) y después se lanza.",
                },
                {
                    kind: "code",
                    archivo: "U04_CompilarYEjecutarTerminal.java",
                    codigo: `public class U04_CompilarYEjecutarTerminal {
    public static void main(String[] args) {
        /*
         * Si ves este mensaje en la terminal, significa que primero compilaste con javac
         * y después ejecutaste con java. El IDE hace los dos pasos con el botón de ejecutar.
         */
        System.out.println("Recuerda: javac compila el .java y java ejecuta la clase.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Mi Primer Programa",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Recuerda, hay que memorizar como escribir las primeras cuatro líneas de código\nque aprendimos en teoría aunque no entendamos por ahora que significan: te darán vida al programa.\nIntenta escribir / crear / declarar la clase Java aquí y él main.",
                    solucion: `public class E01_MiPrimerPrograma_Resuelto {
    public static void main(String[] args) {

    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Mi Segundo Programa",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Seguimos practicando escribir y declarar la clase y el main de memoria y\naprovechamos de imprimir mensajes y ejecutar el código para comprobar que el JVM y el JDK\nestán instalados y funcionan correctamente.",
                    solucion: `public class E02_MiSegundoPrograma_Resuelto {
    public static void main(String[] args) {
        /*
         * Imprimir mensajes de esta forma requiere usar la línea de código o instrucción que
         * trae Java por defecto para ello escribiendo el mensaje como se ve a continuación
         * dentro de comillas dobles y dentro del paréntesis de la instrucción.
         */
        System.out.println("Dentro de las comillas el mensaje que queremos imprimir.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Mi Tercer Programa",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ultima practica para memorizar como declarar una clase Java, escribir el main\ne imprimir mensajes. Muestra que puedes usar System.out.println tantas veces como quieras.\nIdeal para familiarizarte con el IDE y lo básico del lenguaje.",
                    solucion: `public class E03_MiTercerPrograma_Resuelto {
    public static void main(String[] args) {

        System.out.println("¡Hola mundo!");
        System.out.println("Podemos imprimir todo lo que queramos.");
        System.out.println("El System.out.println() siempre deja una linea (salto de linea)");
        System.out.println("Cada vez que se usa.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Mi Nombre Completo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime tu nombre completo y un saludo con dos System.out.println. Escribe la clase y el main de memoria, ejecuta el programa y comprueba el resultado en la consola.",
                    solucion: `public class E04_MiNombreCompleto_Resuelto {
    public static void main(String[] args) {
        System.out.println("¡Hola!");
        System.out.println("Me llamo Ana García López.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Presentacion Personal",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime cinco líneas que te describan: nombre, edad, ciudad, un hobby y por qué quieres aprender Java. Una línea por cada System.out.println.",
                    solucion: `public class E05_PresentacionPersonal_Resuelto {
    public static void main(String[] args) {
        System.out.println("Nombre: Ana García López");
        System.out.println("Edad: 17 años");
        System.out.println("Ciudad: Madrid");
        System.out.println("Hobby: escuchar música");
        System.out.println("Quiero aprender Java para crear mis propios programas.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Figura Con Println",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dibuja un triángulo de asteriscos de cuatro filas usando solo System.out.println. Cada fila es un println distinto; ajusta los espacios del principio para centrar la figura.",
                    solucion: `public class E06_FiguraConPrintln_Resuelto {
    public static void main(String[] args) {
        System.out.println("   *");
        System.out.println("  ***");
        System.out.println(" *****");
        System.out.println("*******");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Tabla del Cinco",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime la tabla de multiplicar del 5, del 5 x 1 al 5 x 10, con un System.out.println por línea. Escribe los resultados a mano dentro del texto; todavía no usamos operaciones ni bucles.",
                    solucion: `public class E07_TablaDelCinco_Resuelto {
    public static void main(String[] args) {
        System.out.println("5 x 1 = 5");
        System.out.println("5 x 2 = 10");
        System.out.println("5 x 3 = 15");
        System.out.println("5 x 4 = 20");
        System.out.println("5 x 5 = 25");
        System.out.println("5 x 6 = 30");
        System.out.println("5 x 7 = 35");
        System.out.println("5 x 8 = 40");
        System.out.println("5 x 9 = 45");
        System.out.println("5 x 10 = 50");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Llaves Faltantes",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa no compila porque faltan las llaves que abren y cierran la clase y el main. Compruébalo con el IDE o con javac y lee con atención el mensaje de error. Copia la idea en tu archivo, arréglala y haz que imprima el mensaje.\n\npublic class E08_LlavesFaltantes_Pendiente\n    public static void main(String[] args)\n        System.out.println(\"Mi programa tiene llaves\");\n\nPista: toda llave de apertura necesita su llave de cierre.",
                    solucion: `public class E08_LlavesFaltantes_Resuelto {
    public static void main(String[] args) {
        System.out.println("Mi programa tiene llaves");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Objetivos de Hoy",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime tres líneas con tus objetivos de aprendizaje de hoy, por ejemplo qué quieres entender o practicar. Un System.out.println por objetivo.",
                    solucion: `public class E09_ObjetivosDeHoy_Resuelto {
    public static void main(String[] args) {
        System.out.println("Objetivo 1: memorizar la clase y el main.");
        System.out.println("Objetivo 2: imprimir mensajes con println.");
        System.out.println("Objetivo 3: ejecutar mi programa sin errores.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Compilo y Ejecuto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Mini programa final de la unidad: imprime Compilé con javac y Ejecuté con java. Después compílalo y ejecútalo desde la terminal siguiendo los pasos de U04_CompilarYEjecutarTerminal.",
                    solucion: `public class E10_CompiloYEjecuto_Resuelto {
    public static void main(String[] args) {
        System.out.println("Compilé con javac");
        System.out.println("Ejecuté con java");
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT1 · Elementos de un programa",
            nivel: "Principiante",
            slug: "tipos-variables-conversion",
            orden: 2,
            titulo: "Variables y tipos",
            resumen: "Declarar los ocho tipos primitivos de Java mostrando el rango\nde los numericos (minimo y maximo) y un ejemplo de char y boolean.",
            lecturaMin: 17,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Datos Primitivos",
                },
                {
                    kind: "p",
                    texto: "Declarar los ocho tipos primitivos de Java mostrando el rango\nde los numericos (minimo y maximo) y un ejemplo de char y boolean.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, E01, E02 y E03.",
                },
                {
                    kind: "code",
                    archivo: "U01_DatosPrimitivos.java",
                    codigo: `public class U01_DatosPrimitivos {
    public static void main(String[] args) {
        // byte: de -128 a 127
        byte byteMin = -128;
        byte byteMax = 127;

        // short: de -32.768 a 32.767
        short shortMin = -32768;
        short shortMax = 32767;

        // int: de -2.147.483.648 a 2.147.483.647
        int intMin = -2147483648;
        int intMax = 2147483647;

        // long: entero muy grande; la L final evita que se lea como int
        long longMin = -9223372036854775808L;
        long longMax = 9223372036854775807L;

        // float: decimal de precision sencilla (lleva una f al final)
        float floatMin = -3.4028235E38f;
        float floatMax = 3.4028235E38f;

        // double: decimal de doble precision (el mas usado)
        double doubleMin = -1.7976931348623157E308;
        double doubleMax = 1.7976931348623157E308;

        // char: un solo simbolo (letra, numero, signo...); rango Unicode 0 a 65535
        char charMin = 0;
        char charMax = 65535;
        char unChar = 'A';

        // boolean: solo puede ser true (verdadero) o false (falso)
        boolean verdadero = true;
        boolean falso = false;

        System.out.print("" +
                "\\n¡Variables para números enteros!\\n" +
                "byte min: " + byteMin + "\\n" +
                "byte max: " + byteMax + "\\n" +
                "short min: " + shortMin + "\\n" +
                "short max: " + shortMax + "\\n" +
                "int min: " + intMin + "\\n" +
                "int max: " + intMax + "\\n" +
                "long min: " + longMin + "\\n" +
                "long max: " + longMax + "\\n" +
                "\\n¡Variables para números decimales!\\n" +
                "float min: " + floatMin + "\\n" +
                "float max: " + floatMax + "\\n" +
                "double min: " + doubleMin + "\\n" +
                "double max: " + doubleMax + "\\n" +
                "\\n¡Variables para caracteres/letras!\\n" +
                "char min: " + (int) charMin + "\\n" +
                "char max: " + (int) charMax + "\\n" +
                "char ejemplo: " + unChar + "\\n" +
                "\\n¡Variables logicas (verdadero o falso)!\\n" +
                "boolean true: " + verdadero + "\\n" +
                "boolean false: " + falso + "\\n" +
                "");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Datos Envolventes",
                },
                {
                    kind: "p",
                    texto: "Conocer las clases envolventes de los ocho primitivos\n(Byte, Short, Integer, Long, Float,\nDouble, Character y Boolean), que son objetos y no tipos\nprimitivos, y ver de pasada un String.",
                },
                {
                    kind: "p",
                    texto: "Todo lo de String (metodos, comparacion, inmutabilidad) se estudia con detalle en UT3; aqui solo se declara y se imprime.",
                },
                {
                    kind: "code",
                    archivo: "U02_DatosEnvolventes.java",
                    codigo: `public class U02_DatosEnvolventes {
    public static void main(String[] args) {
        Byte envolventeByte = 42;
        Short envolventeShort = 32000;
        Integer envolventeInteger = 123456;
        Long envolventeLong = 123456789L;
        Float envolventeFloat = 3.14f;
        Double envolventeDouble = 3.1415926535;
        Character envolventeCharacter = 'A';
        Boolean envolventeBoolean = true;
        String texto = "Hola, soy un texto";

        System.out.println("Byte: " + envolventeByte);
        System.out.println("Short: " + envolventeShort);
        System.out.println("Integer: " + envolventeInteger);
        System.out.println("Long: " + envolventeLong);
        System.out.println("Float: " + envolventeFloat);
        System.out.println("Double: " + envolventeDouble);
        System.out.println("Character: " + envolventeCharacter);
        System.out.println("Boolean: " + envolventeBoolean);

        /*
         * Las envolventes guardan constantes utiles, como el valor minimo y maximo
         * de cada tipo, sin tener que memorizar los numeros.
         */
        System.out.println("\\nInteger minimo: " + Integer.MIN_VALUE);
        System.out.println("Integer maximo: " + Integer.MAX_VALUE);

        /*
         * String NO es un primitivo ni una envolvente: es una clase de texto.
         * Se escribe entre comillas dobles. Su estudio completo esta en UT3.
         */
        System.out.println("\\nString: " + texto);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Casteo Primitivos",
                },
                {
                    kind: "p",
                    texto: "Convertir un tipo primitivo en otro con casteo (tipo) y ver que\nocurre (agregar decimales, truncar, desbordar o pasar de char a su codigo numerico).",
                },
                {
                    kind: "p",
                    texto: "Debes conocer ya los ocho primitivos (U01_DatosPrimitivos) y las envolventes (U02_DatosEnvolventes).",
                },
                {
                    kind: "code",
                    archivo: "U03_CasteoPrimitivos.java",
                    codigo: `public class U03_CasteoPrimitivos {
        public static void main(String[] args) {
                int edadProfesorEntero = 26;
                int alturaProfesorEntera;
                int letraEntera;
                int numeroGrande = 300;
                double alturaProfesorDecimal = 1.76;
                double edadProfesorDecimal;
                double letraDecimal;
                char letraCaracter = 'A';
                char siguienteLetra;
                byte numeroGrandeEnByte;
                byte edadProfesorByte;
                float alturaProfesorFloat;
                boolean esHumano = true;

                /*
                * Se lee de derecha a izquierda:
                * "Transforma edadProfesorEntero a double y guarda el resultado en
                * edadProfesorDecimal".
                */
                edadProfesorDecimal = (double) edadProfesorEntero;
                System.out.print("" +
                                "\\nConversion de INT a DOUBLE\\n" +
                                "- Edad profesor (int): " + edadProfesorEntero + "\\n" +
                                "- Edad profesor (double): " + edadProfesorDecimal + "\\n" +
                                "");

                /*
                * Cuando Java convierte un decimal en un entero NO redondea: ignora los
                * decimales y se queda solo con la parte entera.
                */
                alturaProfesorEntera = (int) alturaProfesorDecimal;
                System.out.print("" +
                                "\\nConversion de DOUBLE a INT\\n" +
                                "- Altura profesor (double): " + alturaProfesorDecimal + "\\n" +
                                "- Altura profesor (int): " + alturaProfesorEntera + "\\n" +
                                "");

                /*
                * Cada char tiene un numero asociado (codigo ASCII/Unicode).
                * https://elcodigoascii.com.ar
                */
                letraEntera = (int) letraCaracter;
                System.out.print("" +
                                "\\nConversion de CHAR a INT\\n" +
                                "- Letra (char): " + letraCaracter + "\\n" +
                                "- Letra (int): " + letraEntera + "\\n" +
                                "");

                /*
                * Al reves: un numero entero se convierte en el char de ese codigo.
                * Si a 'A' le sumas 1, el resultado es un int; hay que castear a char.
                */
                siguienteLetra = (char) (letraCaracter + 1);
                System.out.print("" +
                                "\\nConversion de INT a CHAR\\n" +
                                "- Letra (char): " + letraCaracter + "\\n" +
                                "- Siguiente letra (char): " + siguienteLetra + "\\n" +
                                "");

                /*
                * Letra a double: el mismo codigo, pero con .0 al final.
                */
                letraDecimal = (double) letraCaracter;
                System.out.print("" +
                                "\\nConversion de CHAR a DOUBLE\\n" +
                                "- Letra (double): " + letraDecimal + "\\n" +
                                "");

                /*
                * Casteo a un tipo mas pequeno (byte, float...). Si el valor cabe, no pasa
                * nada. Si no cabe (300 no entra en un byte: -128 a 127), el resultado se
                * desborda y da un numero inesperado.
                */
                edadProfesorByte = (byte) edadProfesorEntero;
                alturaProfesorFloat = (float) alturaProfesorDecimal;
                numeroGrandeEnByte = (byte) numeroGrande;
                System.out.print("" +
                                "\\nConversion a BYTE y a FLOAT\\n" +
                                "- Edad profesor (byte): " + edadProfesorByte + "\\n" +
                                "- Altura profesor (float): " + alturaProfesorFloat + "\\n" +
                                "- 300 (int) a byte: " + numeroGrandeEnByte + "\\n" +
                                "");

                /*
                * boolean NO se puede castear a numero ni a char (ni al reves).
                */
                System.out.print("" +
                                "\\nBoolean no admite casteo\\n" +
                                "- Es humano? (boolean): " + esHumano + "\\n" +
                                "");
        }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Casteo Envolventes",
                },
                {
                    kind: "p",
                    texto: "Pasar entre primitivos y envolventes (valueOf, autoboxing y\nunboxing) y convertir texto en numeros con parseInt, parseDouble y\nparseBoolean. Tambien sacar el valor primitivo de una envolvente con\nintValue y doubleValue.",
                },
                {
                    kind: "p",
                    texto: "Aqui los textos son valores fijos escritos en el codigo. La lectura desde teclado y los errores de formato (NumberFormatException) se ven mas adelante; el detalle de String esta en UT3.",
                },
                {
                    kind: "code",
                    archivo: "U04_CasteoEnvolventes.java",
                    codigo: `public class U04_CasteoEnvolventes {
        public static void main(String[] args) {
                int numeroPrimitivo = 25;
                Integer numeroEnvuelto;
                Integer numeroAutoboxing;
                int numeroDesenvuelto;
                int numeroDesdeMetodo;
                double decimalDesdeMetodo;
                Double alturaEnvuelta = 1.76;
                String textoEntero = "123";
                String textoDecimal = "3.14";
                String textoLogico = "true";
                int enteroParseado;
                double decimalParseado;
                boolean logicoParseado;
                Integer enteroValueOf;

                /*
                 * valueOf crea la envolvente a partir de un primitivo.
                 */
                numeroEnvuelto = Integer.valueOf(numeroPrimitivo);

                /*
                 * Autoboxing: Java envuelve el primitivo solo, sin escribir valueOf.
                 * Unboxing: Java saca el primitivo de la envolvente, tambien solo.
                 */
                numeroAutoboxing = numeroPrimitivo;
                numeroDesenvuelto = numeroAutoboxing;
                System.out.print("" +
                                "\\nPrimitivo <-> envolvente\\n" +
                                "- valueOf: " + numeroEnvuelto + "\\n" +
                                "- Autoboxing: " + numeroAutoboxing + "\\n" +
                                "- Unboxing: " + numeroDesenvuelto + "\\n" +
                                "");

                /*
                 * intValue y doubleValue devuelven el valor primitivo de una envolvente.
                 * intValue sobre un Double trunca los decimales igual que (int).
                 */
                numeroDesdeMetodo = alturaEnvuelta.intValue();
                decimalDesdeMetodo = alturaEnvuelta.doubleValue();
                System.out.print("" +
                                "\\nintValue y doubleValue\\n" +
                                "- Altura (Double): " + alturaEnvuelta + "\\n" +
                                "- intValue: " + numeroDesdeMetodo + "\\n" +
                                "- doubleValue: " + decimalDesdeMetodo + "\\n" +
                                "");

                /*
                 * parseInt, parseDouble y parseBoolean convierten un texto en primitivo.
                 * Un String no se castea con (int): hay que usar parse.
                 */
                enteroParseado = Integer.parseInt(textoEntero);
                decimalParseado = Double.parseDouble(textoDecimal);
                logicoParseado = Boolean.parseBoolean(textoLogico);
                enteroValueOf = Integer.valueOf(textoEntero);
                System.out.print("" +
                                "\\nTexto a numero\\n" +
                                "- parseInt(\\"123\\"): " + enteroParseado + "\\n" +
                                "- parseDouble(\\"3.14\\"): " + decimalParseado + "\\n" +
                                "- parseBoolean(\\"true\\"): " + logicoParseado + "\\n" +
                                "- Integer.valueOf(\\"123\\"): " + enteroValueOf + "\\n" +
                                "");
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Ocho Primitivos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara e imprime un byte 42, un short 32000,\nun char A, un int 123456, un long 123456789, un float 3.14,\nun double 3.1415926535 y un boolean true. Una linea por valor.",
                    solucion: `public class E01_OchoPrimitivos_Resuelto {
    public static void main(String[] args) {
        byte unByte = 42;
        short unShort = 32000;
        char unChar = 'A';
        int unInt = 123456;
        long unLong = 123456789L;
        float unFloat = 3.14f;
        double unDouble = 3.1415926535;
        boolean unBoolean = true;

        System.out.println(unByte);
        System.out.println(unShort);
        System.out.println(unChar);
        System.out.println(unInt);
        System.out.println(unLong);
        System.out.println(unFloat);
        System.out.println(unDouble);
        System.out.println(unBoolean);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Rangos Enteros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara el minimo y el maximo de los cuatro enteros: byte\n(-128 y 127), short (-32768 y 32767), int (-2147483648 y 2147483647) y\nlong (-9223372036854775808 y 9223372036854775807). Imprime los ocho valores,\nuno por linea.",
                    solucion: `public class E02_RangosEnteros_Resuelto {
    public static void main(String[] args) {
        byte byteMinimo = -128;
        byte byteMaximo = 127;
        short shortMinimo = -32768;
        short shortMaximo = 32767;
        int intMinimo = -2147483648;
        int intMaximo = 2147483647;
        long longMinimo = -9223372036854775808L;
        long longMaximo = 9223372036854775807L;

        System.out.println(byteMinimo);
        System.out.println(byteMaximo);
        System.out.println(shortMinimo);
        System.out.println(shortMaximo);
        System.out.println(intMinimo);
        System.out.println(intMaximo);
        System.out.println(longMinimo);
        System.out.println(longMaximo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Char y Boolean",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara un char con la letra Z, otro char con el\nnumero 66 (Java lo muestra como letra), un boolean con valor true y otro con\nvalor false. Imprime los cuatro, uno por linea.",
                    solucion: `public class E03_CharYBoolean_Resuelto {
    public static void main(String[] args) {
        char letraZeta = 'Z';
        char letraPorCodigo = 66;
        boolean esVerdadero = true;
        boolean esFalso = false;

        System.out.println(letraZeta);
        System.out.println(letraPorCodigo);
        System.out.println(esVerdadero);
        System.out.println(esFalso);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Envolventes Basicas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara un Integer 123456, un Double 3.1415926535,\nun Character A, un Boolean true y un String con el texto\nHola, soy un texto. Imprime los cinco, uno por linea.",
                    solucion: `public class E04_EnvolventesBasicas_Resuelto {
    public static void main(String[] args) {
        Integer numeroEntero = 123456;
        Double numeroDecimal = 3.1415926535;
        Character letra = 'A';
        Boolean esVerdadero = true;
        String texto = "Hola, soy un texto";

        System.out.println(numeroEntero);
        System.out.println(numeroDecimal);
        System.out.println(letra);
        System.out.println(esVerdadero);
        System.out.println(texto);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Constantes Envolventes",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Sin escribir ningun numero a mano, imprime con las constantes de las\nenvolventes el maximo de Byte, el minimo de Short, el maximo de\nInteger, el maximo de Long y el maximo de Double. Usa el formato\nClase.MAX_VALUE o Clase.MIN_VALUE.",
                    solucion: `public class E05_ConstantesEnvolventes_Resuelto {
    public static void main(String[] args) {
        System.out.println(Byte.MAX_VALUE);
        System.out.println(Short.MIN_VALUE);
        System.out.println(Integer.MAX_VALUE);
        System.out.println(Long.MAX_VALUE);
        System.out.println(Double.MAX_VALUE);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Casteo Ampliacion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el int 14, el byte 42 y el char A ya\ndeclarados, convierte el 14 a double, el 14 a long, el 42 a int\ny la A a int. Imprime los cuatro resultados, uno por linea.",
                    solucion: `public class E06_CasteoAmpliacion_Resuelto {
    public static void main(String[] args) {
        int diaFavorito = 14;
        byte edadPequena = 42;
        char letraFavorita = 'A';
        double diaComoDecimal;
        long diaComoLong;
        int edadComoEntero;
        int letraComoEntero;

        diaComoDecimal = (double) diaFavorito;
        diaComoLong = (long) diaFavorito;
        edadComoEntero = (int) edadPequena;
        letraComoEntero = (int) letraFavorita;

        System.out.println(diaComoDecimal);
        System.out.println(diaComoLong);
        System.out.println(edadComoEntero);
        System.out.println(letraComoEntero);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Casteo Estrechamiento",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el double 9.99, el int 300 y el double 2.5\nya declarados, convierte el 9.99 a int, el 300 a byte y el 2.5 a\nfloat. Imprime los tres resultados e indica en un comentario cual pierde\ninformacion y por que.",
                    solucion: `public class E07_CasteoEstrechamiento_Resuelto {
    public static void main(String[] args) {
        double precioConDecimales = 9.99;
        int numeroGrande = 300;
        double mediaDecimal = 2.5;
        int precioTruncado;
        byte numeroEnByte;
        float mediaEnFloat;

        precioTruncado = (int) precioConDecimales;
        numeroEnByte = (byte) numeroGrande;
        mediaEnFloat = (float) mediaDecimal;

        System.out.println(precioTruncado);
        System.out.println(numeroEnByte);
        System.out.println(mediaEnFloat);

        // Pierden informacion el int (se pierden los decimales) y el byte (300 no cabe y se desborda)
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Casteo Char",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el char a y el int 100 ya declarados, obten el\ncodigo numerico de la a, el char que corresponde al 100, la letra siguiente a la a\ny la a en mayuscula. Para la mayuscula resta 32 al codigo. Imprime los cuatro resultados,\nuno por linea.",
                    solucion: `public class E08_CasteoChar_Resuelto {
    public static void main(String[] args) {
        char letraMinuscula = 'a';
        int codigoCien = 100;
        int codigoLetra;
        char letraDelCodigo;
        char letraSiguiente;
        char letraMayuscula;

        codigoLetra = (int) letraMinuscula;
        letraDelCodigo = (char) codigoCien;
        letraSiguiente = (char) (letraMinuscula + 1);
        letraMayuscula = (char) (letraMinuscula - 32);

        System.out.println(codigoLetra);
        System.out.println(letraDelCodigo);
        System.out.println(letraSiguiente);
        System.out.println(letraMayuscula);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Autoboxing Value Of",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el int 25 y el Double 7.9 ya declarados, crea un\nInteger con valueOf, otro Integer por autoboxing, vuelve a sacar un\nint por unboxing y obten con intValue y doubleValue los primitivos\ndel Double. Imprime los cinco resultados, uno por linea.",
                    solucion: `public class E09_AutoboxingValueOf_Resuelto {
    public static void main(String[] args) {
        int numeroPrimitivo = 25;
        Double precioEnvuelto = 7.9;
        Integer envueltoConValueOf;
        Integer envueltoPorAutoboxing;
        int desenvueltoPorUnboxing;
        int precioEntero;
        double precioDecimal;

        envueltoConValueOf = Integer.valueOf(numeroPrimitivo);
        envueltoPorAutoboxing = numeroPrimitivo;
        desenvueltoPorUnboxing = envueltoPorAutoboxing;
        precioEntero = precioEnvuelto.intValue();
        precioDecimal = precioEnvuelto.doubleValue();

        System.out.println(envueltoConValueOf);
        System.out.println(envueltoPorAutoboxing);
        System.out.println(desenvueltoPorUnboxing);
        System.out.println(precioEntero);
        System.out.println(precioDecimal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Parse Textos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con los textos \"2026\", \"19.95\", \"true\", \"20\" y \"22\" ya declarados,\nconviertelos con parseInt, parseDouble y parseBoolean. Despues\nsuma los textos \"20\" y \"22\" ya convertidos a numero. Imprime el entero, el decimal, el\nlogico y la suma, uno por linea.",
                    solucion: `public class E10_ParseTextos_Resuelto {
    public static void main(String[] args) {
        String textoAnio = "2026";
        String textoPrecio = "19.95";
        String textoActivo = "true";
        String textoPrimerSumando = "20";
        String textoSegundoSumando = "22";
        int anio;
        double precio;
        boolean activo;
        int sumaTotal;

        anio = Integer.parseInt(textoAnio);
        precio = Double.parseDouble(textoPrecio);
        activo = Boolean.parseBoolean(textoActivo);
        sumaTotal = Integer.parseInt(textoPrimerSumando) + Integer.parseInt(textoSegundoSumando);

        System.out.println(anio);
        System.out.println(precio);
        System.out.println(activo);
        System.out.println(sumaTotal);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT1 · Elementos de un programa",
            nivel: "Principiante",
            slug: "comentarios",
            orden: 3,
            titulo: "Comentarios y estilo",
            resumen: "Existen tres tipos de comentarios en Java. Los comentarios como este se llaman JavaDoc: empiezan con una barra diagonal \"/\" seguida de dos asteriscos y cada lin",
            lecturaMin: 10,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Comentarios",
                },
                {
                    kind: "p",
                    texto: "Existen tres tipos de comentarios en Java. Los comentarios como este se llaman JavaDoc: empiezan con una barra diagonal \"/\" seguida de dos asteriscos y cada linea de texto despues de la marca de inicio lleva un asterisco. Marcamos el final con un asterisco seguido de una barra diagonal \"/\".",
                },
                {
                    kind: "p",
                    texto: "Este mismo comentario es un ejemplo: se usa para documentar los fragmentos de codigo mas importantes de un programa.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, de E01 a E10.",
                },
                {
                    kind: "code",
                    archivo: "U01_Comentarios.java",
                    codigo: `public class U01_Comentarios {
    public static void main(String[] args) {
        /*
        El otro tipo de comentario es el de bloque. Empieza con barra inclinada "/"
        seguida de un asterisco.
        
        Termina con un asterisco seguido de una barra inclinada "/". Siendo este
        comentario el ejemplo, entre el inicio y el final puedo escribir todas
        las lineas que quiera, con menos peso documental que el JavaDoc.
        */

        // Finalmente existen los comentarios de una sola linea.

        // Se escriben con doble barra inclinada "//" y ocupan una sola linea.

        // Se usan para notas muy breves y no pueden ocupar mas de una linea.

        // Solo tienen inicio: el final es el propio final de la linea.
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Comentarios Estilo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe los tres comentarios de Java: uno de linea con //,\nuno de bloque con /* y un JavaDoc sobre main. El programa imprime Listo.",
                    solucion: `public class E01_ComentariosEstilo_Resuelto {

    /**
     * Punto de entrada. Este bloque es un comentario JavaDoc.
     */
    public static void main(String[] args) {
        /*
         * Comentario de bloque: ocupa varias lineas y no se ejecuta.
         */
        // Comentario de una sola linea.
        System.out.println("Listo");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Comentario Linea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara tres enteros al inicio de main: numeroA, numeroB\ny sumaTotal. Asigna 7 y 5 a los dos primeros, calcula la suma y muestra\n\"La suma es 12\". Usa comentarios de una linea con // encima de cada paso\ny uno al final de la linea de la suma.",
                    solucion: `public class E02_ComentarioLinea_Resuelto {
    public static void main(String[] args) {
        int numeroA;
        int numeroB;
        int sumaTotal;

        // Asignamos los dos sumandos
        numeroA = 7;
        numeroB = 5;

        // Calculamos la suma
        sumaTotal = numeroA + numeroB; // 7 + 5

        // Mostramos el resultado
        System.out.println("La suma es " + sumaTotal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Comentario Bloque",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe al principio de main un comentario de bloque de varias lineas\nque explique que hace el programa (nombre, descripcion y que muestra por pantalla).\nDespues declara nombrePrograma con el valor \"Bienvenida\" y muestra\n\"Programa: Bienvenida\".",
                    solucion: `public class E03_ComentarioBloque_Resuelto {
    public static void main(String[] args) {
        String nombrePrograma = "Bienvenida";

        /*
         * Programa: Bienvenida.
         * Descripcion: guarda el nombre del programa en una variable.
         * Salida: una linea con el nombre del programa.
         */
        System.out.println("Programa: " + nombrePrograma);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Java Doc Basico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe un JavaDoc sobre main con una descripcion de una frase y la\netiqueta @param args. Dentro del texto cita el nombre del metodo con la\nmarca inline {@code}. El programa muestra \"Documentado\".",
                    solucion: `public class E04_JavaDocBasico_Resuelto {

    /**
     * Punto de entrada: {@code main} muestra un mensaje por pantalla.
     *
     * @param args argumentos de linea de comandos (no se usan)
     */
    public static void main(String[] args) {
        System.out.println("Documentado");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Codigo Desactivado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe tres println con los textos \"Uno\", \"Dos\" y \"Tres\". Desactiva\nel segundo con un comentario de linea // y el tercero con un comentario de\nbloque. Al ejecutar solo debe verse \"Uno\".",
                    solucion: `public class E05_CodigoDesactivado_Resuelto {
    public static void main(String[] args) {
        System.out.println("Uno");
        // System.out.println("Dos");
        /*
        System.out.println("Tres");
        */
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 No Comentar Lo Obvio",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Calcula el precio final de un producto de 50.0 euros con IVA del 21 por ciento.\nDeclara precioBase, porcentajeIva y precioFinal al inicio y\nmuestra \"Precio final: 60.5\". Comenta solo el porque del 21 por ciento y no escribas\ncomentarios que repitan lo que ya dice el codigo.",
                    solucion: `public class E06_NoComentarLoObvio_Resuelto {
    public static void main(String[] args) {
        double precioBase;
        double porcentajeIva;
        double precioFinal;

        precioBase = 50.0;
        // Tipo general del IVA en Espana
        porcentajeIva = 0.21;
        precioFinal = precioBase + precioBase * porcentajeIva;

        System.out.println("Precio final: " + precioFinal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Nombres Descriptivos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara al inicio nombreAlumno con \"Lucia\", edadAlumno con 17 y\nnotaFinal con 8.5. Usa nombres descriptivos en camelCase (nada de\na, x ni i) y muestra \"Lucia tiene 17 anios y nota 8.5\".",
                    solucion: `public class E07_NombresDescriptivos_Resuelto {
    public static void main(String[] args) {
        String nombreAlumno = "Lucia";
        int edadAlumno = 17;
        double notaFinal = 8.5;

        System.out.println(nombreAlumno + " tiene " + edadAlumno + " anios y nota " + notaFinal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Variables al Inicio",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Calcula el area de un rectangulo de base 6 y altura 4. Declara las tres\nvariables baseRectangulo, alturaRectangulo y areaRectangulo\ntodas juntas al inicio de main, justo debajo de la firma, y asigna los\nvalores despues. Muestra \"Area: 24\".",
                    solucion: `public class E08_VariablesAlInicio_Resuelto {
    public static void main(String[] args) {
        int baseRectangulo;
        int alturaRectangulo;
        int areaRectangulo;

        baseRectangulo = 6;
        alturaRectangulo = 4;
        areaRectangulo = baseRectangulo * alturaRectangulo;

        System.out.println("Area: " + areaRectangulo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Scanner Teclado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Pide el nombre por teclado con un Scanner llamado teclado y\nmuestra \"Hola, \" seguido del nombre. Declara teclado y nombreAlumno\nal inicio de main, no cierres el Scanner y explica con un\ncomentario de linea por que el nombre de la variable es teclado.",
                    solucion: `import java.util.Scanner;

public class E09_ScannerTeclado_Resuelto {
    public static void main(String[] args) {
        // Se llama teclado porque su origen de datos es el teclado (System.in)
        Scanner teclado = new Scanner(System.in);
        String nombreAlumno;

        System.out.println("Escribe tu nombre:");
        nombreAlumno = teclado.nextLine();

        System.out.println("Hola, " + nombreAlumno);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Comentarios Estilo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Repaso del subtema. Escribe un JavaDoc sobre main, declara al inicio\nnombreCurso con \"Programacion\" y horasSemana con 6, y usa un comentario\nde bloque y uno de linea con sentido (sin comentar lo obvio). Muestra con un solo\nprintln y saltos \\n, sin banners de inicio ni fin:\nuna linea en blanco, \"Curso: Programacion\" y \"Horas por semana: 6\".",
                    solucion: `public class E10_RepasoComentariosEstilo_Resuelto {

    /**
     * Muestra los datos de un curso en tres lineas.
     *
     * @param args argumentos de linea de comandos (no se usan)
     */
    public static void main(String[] args) {
        String nombreCurso = "Programacion";
        int horasSemana = 6;

        /*
         * Repaso: JavaDoc sobre main, variables al inicio, nombres descriptivos
         * y una sola salida con saltos de linea.
         */
        // El \\n del principio deja una linea en blanco sin usar banners
        System.out.println("\\nCurso: " + nombreCurso + "\\nHoras por semana: " + horasSemana);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT2 · Control de flujo y métodos",
            nivel: "Principiante",
            slug: "operadores-y-basicos",
            orden: 4,
            titulo: "Operadores y básicos",
            resumen: "recorrer los operadores que vas a usar antes de los\ncondicionales: aritméticos, comparación, lógicos y ternario.",
            lecturaMin: 22,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Operadores Basicos",
                },
                {
                    kind: "p",
                    texto: "recorrer los operadores que vas a usar antes de los\ncondicionales: aritméticos, comparación, lógicos y ternario.",
                },
                {
                    kind: "p",
                    texto: "Una expresión es cualquier trozo de código que produce un valor (3 + 4, a > b, a = 5). Una sentencia termina en ; y ejecuta algo. Por eso se puede escribir a = b = 7: la asignación también es una expresión y vale lo que acaba de guardar.",
                },
                {
                    kind: "p",
                    texto: "Java no tiene operador sizeof: cada primitivo ocupa un tamaño fijo (int 32 bits, double 64 bits). La coma como operador general tampoco existe; solo puedes usarla en la cabecera de un for.",
                },
                {
                    kind: "p",
                    texto: "Ejercicios de esta parte: E01 a E10 (aritméticos, comparación, lógicos y ternario).",
                },
                {
                    kind: "code",
                    archivo: "U01_OperadoresBasicos.java",
                    codigo: `public class U01_OperadoresBasicos {

    public static void main(String[] args) {
        int a, b, total, personas, unidades, minutos, horas, minutosRestantes, numero, nota, x, y, mayor, menor, p, q, izquierda, derecha;
        double precio;
        boolean mayorDeEdad, tieneEntrada;

        /*
        PRIMERA PARTE - Operadores aritmeticos con enteros.
          + suma    - resta    * producto    / cociente    % resto (modulo)
          Si los dos operandos son int, / descarta los decimales.
        */
        System.out.println("\\nPRIMERA PARTE: Aritmeticos (int)\\n");

        a = 17;
        b = 5;
        System.out.println("a = " + a + ", b = " + b);
        System.out.println("Suma:     " + a + " + " + b + " = " + (a + b));
        System.out.println("Resta:    " + a + " - " + b + " = " + (a - b));
        System.out.println("Producto: " + a + " * " + b + " = " + (a * b));
        System.out.println("Division: " + a + " / " + b + " = " + (a / b) + "  (entera)");
        System.out.println("Modulo:   " + a + " % " + b + " = " + (a % b) + "  (resto)");
        System.out.println();

        /*
        SEGUNDA PARTE - Division entera y division decimal.
          Basta con que un operando sea double para que / conserve los decimales.
          El + con un String concatena: "2" + 3 da el texto "23".
        */
        System.out.println("\\nSEGUNDA PARTE: Entera frente a decimal\\n");

        total = 10;
        personas = 3;
        System.out.println("Repartir " + total + " galletas entre " + personas + " personas:");
        System.out.println("  Entera:  " + (total / personas) + " galletas por persona");
        System.out.println("  Decimal: " + (total / (double) personas) + " galletas por persona");

        precio = 7.50;
        unidades = 4;
        System.out.println("Precio " + precio + " x " + unidades + " = " + (precio * unidades) + " euros");
        System.out.println("\\"2\\" + 3 concatena y da " + ("2" + 3));
        System.out.println("2 + 3 suma y da " + (2 + 3));
        System.out.println();

        /*
        TERCERA PARTE - Modulo en situaciones reales.
          % devuelve el resto. Sirve para paridad, multiplos y partir cantidades.
          En Java el signo del resto es el del dividendo: -7 % 4 vale -3.
        */
        System.out.println("\\nTERCERA PARTE: Modulo\\n");

        minutos = 127;
        horas = minutos / 60;
        minutosRestantes = minutos % 60;
        System.out.println(minutos + " minutos = " + horas + " h y " + minutosRestantes + " min");

        numero = 14;
        System.out.println(numero + " es par? " + (numero % 2 == 0));
        numero = 7;
        System.out.println(numero + " es par? " + (numero % 2 == 0));
        System.out.println("-7 % 4 = " + (-7 % 4));
        System.out.println();

        /*
        CUARTA PARTE - Comparacion.
          ==  !=  <  >  <=  >=  producen un boolean (true o false).
          == compara valores. Para textos, == compara referencias; equals()
          compara el contenido (lo veras con String).
        */
        System.out.println("\\nCUARTA PARTE: Comparacion\\n");

        nota = 7;
        System.out.println("nota >= 5  -> " + (nota >= 5));
        System.out.println("nota == 10 -> " + (nota == 10));
        System.out.println("nota != 0  -> " + (nota != 0));
        System.out.println("3 > 2      -> " + (3 > 2));
        System.out.println();

        /*
        QUINTA PARTE - Logicos y cortocircuito.
          &&  AND: true solo si las dos partes lo son. Si la izquierda es false, no evalua la derecha.
          ||  OR:  true si alguna parte lo es. Si la izquierda es true, no evalua la derecha.
          !   NOT: invierte el boolean.
        */
        System.out.println("\\nQUINTA PARTE: Logicos\\n");

        mayorDeEdad = true;
        tieneEntrada = false;
        System.out.println("entra al concierto? " + (mayorDeEdad && tieneEntrada));
        System.out.println("puede pasar alguien? " + (mayorDeEdad || tieneEntrada));
        System.out.println("sin entrada? " + (!tieneEntrada));

        // Cortocircuito: si la izquierda ya decide, Java no mira la derecha.
        System.out.println("false && true  -> " + (false && true)
                + "  (con false a la izquierda, la derecha no se evalua)");
        System.out.println("true  || false -> " + (true || false)
                + "  (con true a la izquierda, la derecha no se evalua)");
        System.out.println();

        /*
        SEXTA PARTE - Ternario: un if-else que elige entre dos VALORES.
          condicion ? valorSiTrue : valorSiFalse
          Encadenarlo mucho lo hace dificil de leer.
        */
        System.out.println("\\nSEXTA PARTE: Ternario\\n");

        System.out.println("Nota " + nota + ": " + (nota >= 5 ? "Aprobado" : "Suspenso"));
        x = 12;
        y = 20;
        mayor = x > y ? x : y;
        menor = x < y ? x : y;
        System.out.println("Entre " + x + " y " + y + " el mayor es " + mayor + " y el menor es " + menor);
        System.out.println();

        /*
        SEPTIMA PARTE - La asignacion es una expresion.
          a = b = 7  guarda 7 en b y ese mismo 7 en a.
        */
        System.out.println("\\nSEPTIMA PARTE: Expresiones\\n");

        p = q = 7;
        System.out.println("p = " + p + ", q = " + q);
        System.out.println("(p = 10) vale " + (p = 10));
        System.out.println();

        /*
        OCTAVA PARTE - La coma solo en el for.
          Aqui izquierda sube de 3 en 3 y derecha baja de 3 en 3 hasta cruzarse.
        */
        System.out.println("\\nOCTAVA PARTE: Coma en el for\\n");

        for (izquierda = 0, derecha = 10; izquierda < derecha; izquierda += 3, derecha -= 3) {
            System.out.println("izquierda = " + izquierda + ", derecha = " + derecha);
        }
        System.out.println("\\nSiguiente: asignacion compuesta e incremento (U02), precedencia (U03).");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Asignacion E Incremento",
                },
                {
                    kind: "p",
                    texto: "usar la asignación compuesta (+=, -=,\n*=, /=, %=) y distinguir el incremento prefijo\n(++x) del postfijo (x++).",
                },
                {
                    kind: "p",
                    texto: "Como sentencia suelta, x++ y ++x hacen lo mismo: suman 1. Dentro de otra expresión, el prefijo suma antes de usar el valor y el postfijo usa el valor antiguo y suma después.",
                },
                {
                    kind: "p",
                    texto: "En Java el orden de evaluación está definido (de izquierda a derecha), pero n = n++ sigue siendo confuso: el incremento se pierde porque la asignación vuelve a guardar el valor antiguo. Una modificación por línea.",
                },
                {
                    kind: "p",
                    texto: "Ejercicios de esta parte: E11 a E20 (asignación e incremento).",
                },
                {
                    kind: "code",
                    archivo: "U02_AsignacionEIncremento.java",
                    codigo: `public class U02_AsignacionEIncremento {

    public static void main(String[] args) {
        int valor, segundos, contador, x, y, copia, n, doble, pares, sumaPares, numero, vidas, suma;
        double saldo;

        /*
        PRIMERA PARTE - Asignacion compuesta.
          x += 5   equivale a   x = x + 5
          Lo mismo con  -=  *=  /=  %=
        */
        System.out.println("\\nPRIMERA PARTE: Asignacion compuesta\\n");

        valor = 20;
        System.out.println("valor inicial: " + valor);
        valor += 5;
        System.out.println("valor += 5  -> " + valor);
        valor -= 3;
        System.out.println("valor -= 3  -> " + valor);
        valor *= 2;
        System.out.println("valor *= 2  -> " + valor);
        valor /= 4;
        System.out.println("valor /= 4  -> " + valor);
        valor %= 4;
        System.out.println("valor %= 4  -> " + valor);

        saldo = 1000.0, *= 1.05;
        System.out.println("saldo con un 5% de interes: " + saldo);

        segundos = 125, %= 60;
        System.out.println("125 segundos, resto al pasar a minutos: " + segundos);
        System.out.println();

        /*
        SEGUNDA PARTE - ++ y -- como sentencia.
          Tres incrementos y un decremento. Prefijo y postfijo coinciden
          cuando la linea no usa el valor para otra cosa.
        */
        System.out.println("\\nSEGUNDA PARTE: ++ y -- sueltos\\n");

        contador = 0;
        contador++;
        contador++;
        ++contador;
        System.out.println("contador tras tres incrementos: " + contador);
        contador--;
        System.out.println("contador tras un decremento: " + contador);
        System.out.println();

        /*
        TERCERA PARTE - Prefijo frente a postfijo.
          y = x++  -> y recibe el valor antiguo y despues x sube.
          y = ++x  -> x sube primero y y recibe el valor nuevo.
        */
        System.out.println("\\nTERCERA PARTE: Prefijo y postfijo\\n");

        x = 5;
        y = x++;
        System.out.println("y = x++  -> y = " + y + ", x = " + x);

        x = 5;
        y = ++x;
        System.out.println("y = ++x  -> y = " + y + ", x = " + x);

        copia = 3;
        System.out.println("println de copia++: " + (copia++));
        System.out.println("despues copia vale: " + copia);
        System.out.println("println de ++copia: " + (++copia));
        System.out.println();

        /*
        CUARTA PARTE - Una modificacion por linea.
          n = n++ guarda el valor de antes del incremento y anula la subida.
          n = ++n si deja el valor nuevo. Escribelo en dos lineas y se lee solo.
        */
        System.out.println("\\nCUARTA PARTE: Evitar mezclar\\n");

        n = 10, = n++;
        System.out.println("n = n++ deja n en " + n);

        n = 10, = ++n;
        System.out.println("n = ++n deja n en " + n);

        n = 10;
        n++;
        doble = n * 2;
        System.out.println("tras n++ en su linea: n = " + n + ", doble = " + doble);
        System.out.println();

        /*
        QUINTA PARTE - Contador y acumulador.
          CONTADOR:    cuenta cuantas veces ocurre algo     -> pares++
          ACUMULADOR:  va sumando valores                   -> suma += numero
        */
        System.out.println("\\nQUINTA PARTE: Contador y acumulador\\n");

        pares = 0;
        sumaPares = 0;
        for (numero = 1; numero <= 10; numero++) {
            if (numero % 2 == 0) {
                pares++;
                sumaPares += numero;
            }
        }
        System.out.println("Entre 1 y 10 hay " + pares + " pares y suman " + sumaPares);

        vidas = 3;
        System.out.print("Vidas restantes: ");
        while (vidas > 0) {
            System.out.print(vidas + " ");
            vidas--;
        }
        System.out.println("(game over)");

        suma = 0;
        for (numero = 1; numero <= 5; numero++) {
            suma += numero;
        }
        System.out.println("Suma del 1 al 5: " + suma);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Expresiones y Precedencia",
                },
                {
                    kind: "p",
                    texto: "saber en qué orden Java agrupa los operadores\n(precedencia) y cuándo hace falta un paréntesis.",
                },
                {
                    kind: "p",
                    texto: "De mayor a menor precedencia, lo que más vas a usar:",
                },
                {
                    kind: "p",
                    texto: "() [] . x++ x-- ++x --x +x -x ! ~ (tipo) * / % + - << >> >>> < <= > >= == != & ^ | && || ? : = += -= *= /= %=",
                },
                {
                    kind: "p",
                    texto: "Ejercicios de esta parte: E21 a E30 (precedencia).",
                },
                {
                    kind: "code",
                    archivo: "U03_ExpresionesYPrecedencia.java",
                    codigo: `public class U03_ExpresionesYPrecedencia {

  public static void main(String[] args) {
    int a;
    int b;
    int c;
    int media;
    boolean p;
    boolean q;
    boolean r;
    int flags;
    boolean encendido;
    int fahrenheit;
    int celsius;
    int malCelsius;
    int horasTotales;
    int dias;
    int horasSobrantes;

    /*
    PRIMERA PARTE - * y / van antes que + y -.
      2 + 3 * 4  se lee  2 + (3 * 4)  = 14
    */
    System.out.println("\\nPRIMERA PARTE: Aritmetica\\n");

    System.out.println("2 + 3 * 4     = " + (2 + 3 * 4));
    System.out.println("(2 + 3) * 4   = " + ((2 + 3) * 4));
    System.out.println("[10] - 6 / 2    = " + (10 - 6 / 2));
    System.out.println("[10] - 4 - 3    = " + (10 - 4 - 3) + "  (izquierda a derecha)");
    System.out.println("100 / 5 / 2   = " + (100 / 5 / 2));
    System.out.println("-3 * 2        = " + (-3 * 2));
    System.out.println("7 % 4 * 2     = " + (7 % 4 * 2) + "  (% y * empatan)");
    System.out.println();

    /*
    SEGUNDA PARTE - Asociatividad.
      a = b = c = 4  se lee de derecha a izquierda.
    */
    System.out.println("\\nSEGUNDA PARTE: Asociatividad\\n");

    a = b = c = 4;
    System.out.println("a = b = c = 4 -> a=" + a + " b=" + b + " c=" + c);
    System.out.println("2 * 3 % 4 = " + (2 * 3 % 4) + "  ((2*3)%4)");

    media = (8 + 6 + 10) / 3;
    System.out.println("Media de 8, 6 y 10 = " + media);
    System.out.println();

    /*
    TERCERA PARTE - Comparar y combinar.
      La aritmetica se resuelve antes que la comparacion.
      && se agrupa antes que ||:
          p || q && r    equivale a    p || (q && r)
      Escribe los parentesis para que quien lea no tenga que recordarlo.
    */
    System.out.println("\\nTERCERA PARTE: Logica\\n");

    p = true;
    q = false;
    r = false;
    System.out.println("p || (q && r) = " + (p || (q && r)));
    System.out.println("(p || q) && r = " + ((p || q) && r));
    System.out.println("!p || q       = " + (!p || q));
    System.out.println("5 + 3 > 2 * 3 = " + (5 + 3 > 2 * 3));
    System.out.println();

    /*
    CUARTA PARTE - Bits y comparacion.
      & tiene menos precedencia que ==, pero en Java hay que parentizar
      porque el tipo boolean no se mezcla con el int.
    */
    System.out.println("\\nCUARTA PARTE: & y ==\\n");

    flags = 4;
    encendido = (flags & 4) == 4;
    System.out.println("(flags & 4) == 4 -> " + encendido);
    System.out.println();

    /*
    QUINTA PARTE - El casteo llega cuando lo escribes.
      (double) (7 / 2)  parte de la division entera 3 y luego la convierte.
      (double) 7 / 2   convierte el 7 antes de dividir.
    */
    System.out.println("\\nQUINTA PARTE: Casteo dentro de la expresion\\n");

    System.out.println("7 / 2           = " + (7 / 2));
    System.out.println("7 / 2.0         = " + (7 / 2.0));
    System.out.println("7.0 / 2         = " + (7.0 / 2));
    System.out.println("(double) (7 / 2) = " + ((double) (7 / 2)));
    System.out.println("(double) 7 / 2   = " + ((double) 7 / 2));

    fahrenheit = 98;
    celsius = (fahrenheit - 32) * 5 / 9;
    malCelsius = fahrenheit - 32 * 5 / 9;
    System.out.println("(98 - 32) * 5 / 9 = " + celsius);
    System.out.println("[98] - 32 * 5 / 9   = " + malCelsius);

    horasTotales = 47;
    dias = horasTotales / 24;
    horasSobrantes = horasTotales % 24;
    System.out.println(horasTotales + " horas = " + dias + " dia y " + horasSobrantes + " horas");
  }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Operadores Bit a Bit",
                },
                {
                    kind: "p",
                    texto: "leer un entero en binario y usar &, |,\n^, ~, <<, >> y >>>.",
                },
                {
                    kind: "p",
                    texto: "& AND: 1 solo si los dos bits son 1. Apaga y comprueba.",
                },
                {
                    kind: "p",
                    texto: "| OR: 1 si alguno es 1. Enciende.",
                },
                {
                    kind: "p",
                    texto: "^ XOR: 1 si los bits son distintos. Invierte el bit elegido.",
                },
                {
                    kind: "code",
                    archivo: "U04_OperadoresBitABit.java",
                    codigo: `public class U04_OperadoresBitABit {

    /** Leer. */
    private static final int PERMISO_LEER = 1 << 0;

    /** Escribir. */
    private static final int PERMISO_ESCRIBIR = 1 << 1;

    /** Ejecutar. */
    private static final int PERMISO_EJECUTAR = 1 << 2;

    public static void main(String[] args) {
        int numero;
        int otro;
        int izq;
        int der;
        int x;
        int v;
        int w;
        int permisos;
        String bits;
        int bit;
        int valorBits;

        /*
        PRIMERA PARTE - Ocho bits, el mas significativo a la izquierda.
          Se arma el texto bit a bit (del 7 al 0) para leer el byte.
        */
        System.out.println("\\nPRIMERA PARTE: Binario\\n");

        numero = 45;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((numero >> bit) & 1);
        }
        System.out.println(numero + " en binario = " + bits);

        otro = 12;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((otro >> bit) & 1);
        }
        System.out.println(otro + " en binario = " + bits);
        System.out.println();

        /*
        SEGUNDA PARTE - &  |  ^  ~
          Se muestra solo el byte de la derecha para poder leerlo.
        */
        System.out.println("\\nSEGUNDA PARTE: &, |, ^, ~\\n");

        izq = 45;
        der = 12;

        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((izq >> bit) & 1);
        }
        System.out.println("a     = " + bits + " (" + izq + ")");

        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((der >> bit) & 1);
        }
        System.out.println("b     = " + bits + " (" + der + ")");

        valorBits = izq & der;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("a & b = " + bits + " (" + valorBits + ")");

        valorBits = izq | der;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("a | b = " + bits + " (" + valorBits + ")");

        valorBits = izq ^ der;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("a ^ b = " + bits + " (" + valorBits + ")");

        valorBits = (~izq) & 0xFF;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("~a    = " + bits + " (" + valorBits + " en 8 bits)");
        System.out.println();

        /*
        TERCERA PARTE - Desplazamientos.
          << y >> sobre positivos coinciden con * y / por potencias de 2.
          >>> rellena con ceros: en un negativo se ve la diferencia con >>.
        */
        System.out.println("\\nTERCERA PARTE: << >> >>>\\n");

        x = 5;
        System.out.println(x + " << 1 = " + (x << 1));
        System.out.println(x + " << 3 = " + (x << 3) + "  (5 * 8)");
        System.out.println("40 >> 1 = " + (40 >> 1));
        System.out.println("40 >> 3 = " + (40 >> 3) + "  (40 / 8)");
        System.out.println("1 << 10 = " + (1 << 10) + "  (2 elevado a 10)");
        System.out.println("-8 >> 1  = " + (-8 >> 1) + "  (conserva el signo)");
        System.out.println("-8 >>> 1 = " + (-8 >>> 1) + "  (rellena con ceros)");
        System.out.println();

        /*
        CUARTA PARTE - Mascaras: un bit concreto.
          ENCENDER el bit n:   valor |= (1 << n)
          APAGAR el bit n:     valor &= ~(1 << n)
          INVERTIR el bit n:   valor ^= (1 << n)
          COMPROBAR el bit n:  (valor >> n) & 1
        */
        System.out.println("\\nCUARTA PARTE: Mascaras\\n");

        v = 0;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("inicial    : " + bits);

        v |= (1 << 3);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("encender 3 : " + bits);

        v |= (1 << 0);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("encender 0 : " + bits);

        v ^= (1 << 3);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("invertir 3 : " + bits);

        v &= ~(1 << 0);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("apagar 0   : " + bits);

        w = 0x25;
        System.out.println("bit 5 de 0x25 = " + ((w >> 5) & 1) + ", bit 4 = " + ((w >> 4) & 1));
        System.out.println();

        /*
        QUINTA PARTE - Varias opciones en un solo entero.
          Cada permiso ocupa un bit. Es la idea de los permisos rwx.
        */
        System.out.println("\\nQUINTA PARTE: Permisos\\n");

        permisos = PERMISO_LEER | PERMISO_ESCRIBIR;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((permisos >> bit) & 1);
        }
        System.out.println("permisos = " + permisos + "  " + bits);
        System.out.println("puede leer?     " + ((permisos & PERMISO_LEER) != 0 ? "si" : "no"));
        System.out.println("puede ejecutar? " + ((permisos & PERMISO_EJECUTAR) != 0 ? "si" : "no"));

        permisos |= PERMISO_EJECUTAR;
        permisos &= ~PERMISO_ESCRIBIR;
        System.out.println("tras cambios: leer=" + ((permisos & PERMISO_LEER) != 0 ? "si" : "no")
                + " escribir=" + ((permisos & PERMISO_ESCRIBIR) != 0 ? "si" : "no")
                + " ejecutar=" + ((permisos & PERMISO_EJECUTAR) != 0 ? "si" : "no"));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Biblioteca Math",
                },
                {
                    kind: "p",
                    texto: "usar  para raíces, potencias, redondeos,\ntrigonometría y logaritmos, y  para un entero en un rango.",
                },
                {
                    kind: "p",
                    texto: "Math está en java.lang: no hace falta importarla. Los ángulos de sin, cos y tan van en radianes; pasa de grados a radianes.",
                },
                {
                    kind: "p",
                    texto: "Math.random() devuelve un double en [0.0, 1.0). Random con una semilla fija repite siempre la misma serie: útil en clase. Un dado del 1 al 6 es 1 + aleatorio.nextInt(6).",
                },
                {
                    kind: "p",
                    texto: "Ejercicios de esta parte: E41 a E50 (Math y Random).",
                },
                {
                    kind: "code",
                    archivo: "U05_BibliotecaMath.java",
                    codigo: `import java.util.Random;

public class U05_BibliotecaMath {

  public static void main(String[] args) {
    double precio;
    double aDosDecimales;
    double grados;
    double radianes;
    Random fijo;
    Random variable;
    int dado1;
    int dado2;
    int dado3;
    int dado;
    double x1;
    double y1;
    double x2;
    double y2;
    double distancia;

    /*
    PRIMERA PARTE - Raiz y potencia.
      sqrt(x) raiz cuadrada     pow(x, y) x elevado a y
      cbrt(x) raiz cubica       hypot(a, b) raiz(a*a + b*b)
      Todas trabajan con double.
    */
    System.out.println("\\nPRIMERA PARTE: sqrt y pow\\n");

    System.out.println("sqrt(144)   = " + Math.sqrt(144));
    System.out.println("pow(2, 10)  = " + Math.pow(2, 10));
    System.out.println("pow(9, 0.5) = " + Math.pow(9, 0.5));
    System.out.println("cbrt(27)    = " + Math.cbrt(27));
    System.out.println("hypot(3, 4) = " + Math.hypot(3, 4));
    System.out.println();

    /*
    SEGUNDA PARTE - Redondeos.
      floor  hacia -infinito          
      ceil   hacia +infinito
      round  al entero mas cercano    (int)  quita los decimales (hacia 0)
      Math.round(double) devuelve long.
      Con .5, round(2.5) da 3 y round(-2.5) da -2: suma 0.5 y aplica floor.
    */
    System.out.println("\\nSEGUNDA PARTE: Redondeos\\n");

    System.out.println("    x   floor   ceil  round  (int)");
    System.out.printf("%5.1f %6.0f %6.0f %6d %6d%n",
        -2.5, Math.floor(-2.5), Math.ceil(-2.5), Math.round(-2.5), (int) -2.5);
    System.out.printf("%5.1f %6.0f %6.0f %6d %6d%n",
        2.5, Math.floor(2.5), Math.ceil(2.5), Math.round(2.5), (int) 2.5);
    System.out.printf("%5.1f %6.0f %6.0f %6d %6d%n",
        2.4, Math.floor(2.4), Math.ceil(2.4), Math.round(2.4), (int) 2.4);
    System.out.println("abs(-7.25) = " + Math.abs(-7.25) + " | abs(-7) = " + Math.abs(-7));

    precio = 3.14159;
    aDosDecimales = Math.round(precio * 100) / 100.0;
    System.out.printf("%.5f redondeado a 2 decimales = %.2f%n", precio, aDosDecimales);
    System.out.println();

    /*
    TERCERA PARTE - Trigonometria en radianes.
    */
    System.out.println("\\nTERCERA PARTE: Trigonometria\\n");

    grados = 30.0;
    radianes = Math.toRadians(grados);
    System.out.printf("sin(%.0f grados) = %.3f%n", grados, Math.sin(radianes));
    System.out.printf("cos(%.0f grados) = %.3f%n", grados, Math.cos(radianes));
    System.out.printf("tan(45 grados)  = %.3f%n", Math.tan(Math.toRadians(45)));
    System.out.printf("atan(1) en grados = %.1f%n", Math.toDegrees(Math.atan(1)));
    System.out.println();

    /*
    CUARTA PARTE - Logaritmos y exponencial.
      log     neperiano (base e)     log10  base 10     exp  e elevado a x
      El numero de cifras de un entero positivo es floor(log10(n)) + 1.
    */
    System.out.println("\\nCUARTA PARTE: log y exp\\n");

    System.out.println("log10(1000) = " + Math.log10(1000));
    System.out.println("log(e)      = " + Math.log(Math.E));
    System.out.println("Cifras de 123456 = " + ((int) Math.log10(123456) + 1));
    System.out.println();

    /*
    QUINTA PARTE - Aleatorios.
      Semilla fija: la serie no cambia entre ejecuciones.
      nextInt(6) devuelve 0, 1, 2, 3, 4 o 5. Sumar 1 lo lleva a 1..6.
    */
    System.out.println("\\nQUINTA PARTE: Random\\n");

    fijo = new Random(12345);
    dado1 = fijo.nextInt(6) + 1;
    dado2 = fijo.nextInt(6) + 1;
    dado3 = fijo.nextInt(6) + 1;
    System.out.println("Tres dados con semilla 12345: " + dado1 + " " + dado2 + " " + dado3);

    variable = new Random();
    dado = variable.nextInt(6) + 1;
    System.out.println("Dado de esta ejecucion (1..6): " + dado);
    System.out.println("Math.random() en [0.0, 1.0): " + Math.random());
    System.out.println();

    /*
    SEXTA PARTE - Distancia entre dos puntos.
      d = raiz( (x2-x1)^2 + (y2-y1)^2 )
    */
    System.out.println("\\nSEXTA PARTE: Distancia\\n");

    x1 = 1;
    y1 = 2;
    x2 = 4;
    y2 = 6;
    distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    System.out.printf("Distancia entre (%.0f,%.0f) y (%.0f,%.0f) = %.2f%n", x1, y1, x2, y2, distancia);
  }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Sumar Numeros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos enteros, asígnales valores y muestra su suma.",
                    solucion: `public class E01_SumarNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 8, b = 5;

        System.out.println(a + b);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Restar Numeros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos enteros, asígnales valores y muestra su resta.",
                    solucion: `public class E02_RestarNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 12, b = 7;

        System.out.println(a - b);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Multiplicar Numeros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos enteros, asígnales valores y muestra su producto.",
                    solucion: `public class E03_MultiplicarNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 6, b = 4;

        System.out.println(a * b);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Dividir Numeros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos enteros y muestra la división entera y la división real.",
                    solucion: `public class E04_DividirNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 17, b = 5;

        System.out.println(a / b);
        System.out.println(a / (double) b);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Modulo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos enteros y muestra el resto de la división.",
                    solucion: `public class E05_Modulo_Resuelto {
    public static void main(String[] args) {
        int a = 17, b = 5;

        System.out.println(a % b);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Operaciones Con Variables",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos enteros y muestra su suma, resta, producto,\ncociente entero y resto.",
                    solucion: `public class E06_OperacionesConVariables_Resuelto {
    public static void main(String[] args) {
        int a = 17, b = 5;

        System.out.println(a + b);
        System.out.println(a - b);
        System.out.println(a * b);
        System.out.println(a / b);
        System.out.println(a % b);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Comparaciones",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con a = 12 y b = 20, muestra el resultado de ==,\n!=, <, >, <= y >=.",
                    solucion: `public class E07_Comparaciones_Resuelto {
    public static void main(String[] args) {
        int a = 12, b = 20;

        System.out.println("a == b -> " + (a == b));
        System.out.println("a != b -> " + (a != b));
        System.out.println("a < b  -> " + (a < b));
        System.out.println("a > b  -> " + (a > b));
        System.out.println("a <= b -> " + (a <= b));
        System.out.println("a >= b -> " + (a >= b));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Operadores Logicos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con mayorDeEdad = true, tieneEntrada = false y\nesSocio = true, muestra mayorDeEdad && tieneEntrada,\nmayorDeEdad || tieneEntrada, !tieneEntrada y\ntieneEntrada || esSocio.",
                    solucion: `public class E08_OperadoresLogicos_Resuelto {
    public static void main(String[] args) {
        boolean mayorDeEdad = true, tieneEntrada = false, esSocio = true;

        System.out.println("mayorDeEdad && tieneEntrada -> " + (mayorDeEdad && tieneEntrada));
        System.out.println("mayorDeEdad || tieneEntrada -> " + (mayorDeEdad || tieneEntrada));
        System.out.println("!tieneEntrada               -> " + (!tieneEntrada));
        System.out.println("tieneEntrada || esSocio     -> " + (tieneEntrada || esSocio));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Mayor de Tres Ternario",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con los enteros 8, 15 y 3, muestra el mayor y el menor\nusando solo el operador ternario.",
                    solucion: `public class E09_MayorDeTresTernario_Resuelto {
    public static void main(String[] args) {
        int a = 8, b = 15, c = 3, mayor, menor;

        mayor = a > b ? a : b, = mayor > c ? mayor : c;
        menor = a < b ? a : b, = menor < c ? menor : c;
        System.out.println(mayor);
        System.out.println(menor);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Aprobado o Suspenso",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lee una nota entera por teclado y muestra «Aprobado» si es 5 o más\ny «Suspenso» si no, usando el operador ternario.",
                    solucion: `import java.util.Scanner;

public class E10_AprobadoOSuspenso_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota;
        String resultado;

        System.out.print("Nota: ");
        nota = teclado.nextInt();
        resultado = nota >= 5 ? "Aprobado" : "Suspenso";
        System.out.println(resultado);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT2 · Control de flujo y métodos",
            nivel: "Principiante",
            slug: "condicionales",
            orden: 5,
            titulo: "Condicionales",
            resumen: "ejecutar un bloque solo cuando se cumple una condicion booleana.\nCinco ejemplos seguidos sin menu: numeros, booleanos, char y String.",
            lecturaMin: 17,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 If",
                },
                {
                    kind: "p",
                    texto: "ejecutar un bloque solo cuando se cumple una condicion booleana.\nCinco ejemplos seguidos sin menu: numeros, booleanos, char y String.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, del E01 al E10.",
                },
                {
                    kind: "code",
                    archivo: "U01_If.java",
                    codigo: `public class U01_If {

    public static void main(String[] args) {
        int nota;
        double altura;
        boolean hoyLunes;
        char letra;
        String nombre;

        System.out.println("\\nDemo 1: nota >= 5");
        nota = 7;
        if (nota >= 5) {
            System.out.println("Aprobado con " + nota);
        }

        System.out.println("\\nDemo 2: altura minima en atraccion (>= 1.40 m)");
        altura = 1.38;
        if (altura >= 1.40) {
            System.out.println("Puedes subir a la atraccion");
        } else {
            System.out.println("Altura " + altura + " m: no alcanza el minimo");
        }

        System.out.println("\\nDemo 3: boolean hoyLunes");
        hoyLunes = true;
        if (hoyLunes) {
            System.out.println("Hoy toca clase de Java");
        }

        System.out.println("\\nDemo 4: comparar char");
        letra = 'A';
        if (letra == 'A') {
            System.out.println("Letra A: excelente");
        }

        System.out.println("\\nDemo 5: comparar String con equals");
        nombre = "Agustin";
        if (nombre.equals("Agustin")) {
            System.out.println("Hola, " + nombre);
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 If Else",
                },
                {
                    kind: "p",
                    texto: "elegir entre dos caminos segun una condicion.\nCinco ejemplos if/else sin menu.",
                },
                {
                    kind: "code",
                    archivo: "U02_IfElse.java",
                    codigo: `public class U02_IfElse {

    public static void main(String[] args) {
        int edad;
        double altura;
        boolean hoyLunes;
        char letra;
        String nombre;

        System.out.println("\\nDemo 1: edad >= 18");
        edad = 17;
        if (edad >= 18) {
            System.out.println("Mayor de edad");
        } else {
            System.out.println("Menor de edad");
        }

        System.out.println("\\nDemo 2: altura atraccion");
        altura = 1.45;
        if (altura >= 1.40) {
            System.out.println("Acceso permitido");
        } else {
            System.out.println("Acceso denegado");
        }

        System.out.println("\\nDemo 3: hoyLunes");
        hoyLunes = false;
        if (hoyLunes) {
            System.out.println("Es lunes");
        } else {
            System.out.println("No es lunes");
        }

        System.out.println("\\nDemo 4: letra A u otra");
        letra = 'B';
        if (letra == 'A') {
            System.out.println("Nota A");
        } else {
            System.out.println("Otra letra: " + letra);
        }

        System.out.println("\\nDemo 5: nombre Agustin u otro");
        nombre = "Dani";
        if (nombre.equals("Agustin")) {
            System.out.println("Profesor local");
        } else {
            System.out.println("Hola, " + nombre);
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Switch",
                },
                {
                    kind: "p",
                    texto: "comparar una expresion con varios valores constantes (casos)\nsin encadenar muchos if-else. Cada case termina en break.",
                },
                {
                    kind: "p",
                    texto: "Primero menu int con suma, resta y multiplicacion; luego menu char con las mismas operaciones.",
                },
                {
                    kind: "code",
                    archivo: "U03_Switch.java",
                    codigo: `public class U03_Switch {

    public static void main(String[] args) {
        int opcionEntera;
        int numeroA;
        int numeroB;
        int resultadoEntero;
        char opcionChar;

        numeroA = 12;
        numeroB = 4;

        System.out.println("\\nSwitch int: [1] Sumar [2] Restar [3] Multiplicar");
        opcionEntera = 2;
        switch (opcionEntera) {
        case 1:
            resultadoEntero = numeroA + numeroB;
            System.out.println(numeroA + " + " + numeroB + " = " + resultadoEntero);
            break;
        case 2:
            resultadoEntero = numeroA - numeroB;
            System.out.println(numeroA + " - " + numeroB + " = " + resultadoEntero);
            break;
        case 3:
            resultadoEntero = numeroA * numeroB;
            System.out.println(numeroA + " * " + numeroB + " = " + resultadoEntero);
            break;
        default:
            System.out.println("Opcion int no valida");
            break;
        }

        System.out.println("\\nSwitch char: a sumar, b restar, c multiplicar");
        opcionChar = 'c';
        switch (opcionChar) {
        case 'a':
            resultadoEntero = numeroA + numeroB;
            System.out.println("Suma: " + resultadoEntero);
            break;
        case 'b':
            resultadoEntero = numeroA - numeroB;
            System.out.println("Resta: " + resultadoEntero);
            break;
        case 'c':
            resultadoEntero = numeroA * numeroB;
            System.out.println("Multiplicacion: " + resultadoEntero);
            break;
        default:
            System.out.println("Letra no valida");
            break;
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Switch Expresion",
                },
                {
                    kind: "p",
                    texto: "contrastar dias del mes con break y con flechas que devuelven\nun valor. Sin bloques yield.",
                },
                {
                    kind: "code",
                    archivo: "U04_SwitchExpresion.java",
                    codigo: `public class U04_SwitchExpresion {

    public static void main(String[] args) {
        int mes;
        int diasClasico;
        int diasExpresion;

        mes = 2;

        diasClasico = 0;
        switch (mes) {
        case 2:
            diasClasico = 28;
            break;
        case 4:
        case 6:
        case 9:
        case 11:
            diasClasico = 30;
            break;
        default:
            diasClasico = 31;
            break;
        }

        diasExpresion = switch (mes) {
        case 1, 3, 5, 7, 8, 10, 12 -> 31;
        case 4, 6, 9, 11 -> 30;
        case 2 -> 28;
        default -> -1;
        };

        System.out.println("Clasico mes " + mes + ": " + diasClasico + " dias");
        System.out.println("Expresion mes " + mes + ": " + diasExpresion + " dias");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Repaso",
                },
                {
                    kind: "p",
                    texto: "practicar if, if-else, switch clasico y switch expresion en un solo programa.\nCada opcion delega en un metodo.",
                },
                {
                    kind: "code",
                    archivo: "U05_Repaso.java",
                    codigo: `import java.util.Scanner;

public class U05_Repaso {

    public static void demoIfNota() {
        int nota;

        nota = 6;
        if (nota >= 5) {
            System.out.println("Nota " + nota + ": aprobado");
        } else {
            System.out.println("Nota " + nota + ": suspenso");
        }
    }

    public static void demoIfElseEdad() {
        int edad;

        edad = 20;
        if (edad >= 18) {
            System.out.println("Edad " + edad + ": mayor de edad");
        } else {
            System.out.println("Edad " + edad + ": menor de edad");
        }
    }

    public static void demoSwitchDia() {
        int dia;

        dia = 3;
        switch (dia) {
        case 1:
            System.out.println("Lunes");
            break;
        case 2:
            System.out.println("Martes");
            break;
        case 3:
            System.out.println("Miercoles");
            break;
        default:
            System.out.println("Otro dia de la semana");
            break;
        }
    }

    public static void demoSwitchMes() {
        int mes;
        int dias;

        mes = 4;
        dias = switch (mes) {
        case 2 -> 28;
        case 4, 6, 9, 11 -> 30;
        default -> 31;
        };
        System.out.println("Mes " + mes + " tiene " + dias + " dias");
    }

    public static void mostrarMenu() {
        System.out.println("\\n¡Opciones del menu!\\n"
                + "[1] - If con nota\\n"
                + "[2] - If-else con edad\\n"
                + "[3] - Switch int dia de la semana\\n"
                + "[4] - Switch expresion dias del mes\\n"
                + "[0] - Salir");
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            mostrarMenu();
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoIfNota();
                break;
            case 2:
                demoIfElseEdad();
                break;
            case 3:
                demoSwitchDia();
                break;
            case 4:
                demoSwitchMes();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Numero Positivo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el entero 8, usa un if para mostrar Es positivo si es mayor que 0.",
                    solucion: `public class E01_NumeroPositivo_Resuelto {
    public static void main(String[] args) {
        int numero = 8;
        if (numero > 0) {
            System.out.println("Es positivo");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Mayor de Edad",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con la edad 20, usa un if para mostrar Mayor de edad si es 18 o mas.",
                    solucion: `public class E02_MayorDeEdad_Resuelto {
    public static void main(String[] args) {
        int edad = 20;
        if (edad >= 18) {
            System.out.println("Mayor de edad");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Multiplo de Cinco",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el entero 35, usa un if para mostrar Multiplo de 5 si el resto al dividir entre 5 es 0.",
                    solucion: `public class E03_MultiploDeCinco_Resuelto {
    public static void main(String[] args) {
        int numero = 35;
        if (numero % 5 == 0) {
            System.out.println("Multiplo de 5");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Nota Minima",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con la nota 5.0, usa un if para mostrar Aprobado si es 5 o mas.",
                    solucion: `public class E04_NotaMinima_Resuelto {
    public static void main(String[] args) {
        double nota = 5.0;
        if (nota >= 5) {
            System.out.println("Aprobado");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Caracter Vocal",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el caracter e, pasalo a minuscula y usa un if para mostrar Es vocal si es a, e, i, o o u.",
                    solucion: `public class E05_CaracterVocal_Resuelto {
    public static void main(String[] args) {
        char c = 'e';
        c = Character.toLowerCase(c);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            System.out.println("Es vocal");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Numero en Rango",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el entero 14, usa un if para mostrar Esta en rango si esta entre 10 y 20, incluidos.",
                    solucion: `public class E06_NumeroEnRango_Resuelto {
    public static void main(String[] args) {
        int numero = 14;
        if (numero >= 10 && numero <= 20) {
            System.out.println("Esta en rango");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Cadena No Vacia",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el texto Java, usa un if para mostrar Cadena con contenido si no esta vacio.",
                    solucion: `public class E07_CadenaNoVacia_Resuelto {
    public static void main(String[] args) {
        String texto = "Java";
        if (!texto.isEmpty()) {
            System.out.println("Cadena con contenido");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Bisiesto Simple",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el anio 2024, usa un if para mostrar Puede ser bisiesto si es divisible entre 4.",
                    solucion: `public class E08_BisiestoSimple_Resuelto {
    public static void main(String[] args) {
        int anio = 2024;
        if (anio % 4 == 0) {
            System.out.println("Puede ser bisiesto");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Numero Par",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con el entero 12, usa un if para mostrar Es par si el resto al dividir entre 2 es 0.",
                    solucion: `public class E09_NumeroPar_Resuelto {
    public static void main(String[] args) {
        int numero = 12;
        if (numero % 2 == 0) {
            System.out.println("Es par");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Contrasena Larga",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con la contrasena abc12345, usa un if para mostrar Longitud valida si tiene 8 caracteres o mas.",
                    solucion: `public class E10_ContrasenaLarga_Resuelto {
    public static void main(String[] args) {
        String pass = "abc12345";
        if (pass.length() >= 8) {
            System.out.println("Longitud valida");
        }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT2 · Control de flujo y métodos",
            nivel: "Intermedio",
            slug: "bucles",
            orden: 6,
            titulo: "Bucles",
            resumen: "repetir un bloque mientras se cumpla una condicion.\nTres bloques: contador 0..5, tabla con teclado y while con switch de continuar.",
            lecturaMin: 16,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 While",
                },
                {
                    kind: "p",
                    texto: "repetir un bloque mientras se cumpla una condicion.\nTres bloques: contador 0..5, tabla con teclado y while con switch de continuar.",
                },
                {
                    kind: "code",
                    archivo: "U01_While.java",
                    codigo: `import java.util.Scanner;

public class U01_While {

    public static void main(String[] args) {
        Scanner teclado;
        int numero;
        int tabla;
        int multiplicador;
        boolean continuar;
        int opcionMenu;

        System.out.println("\\nBloque 1: numero de 0 a 5");
        numero = 0;
        while (numero <= 5) {
            System.out.println(numero);
            numero++;
        }

        teclado = new Scanner(System.in);
        System.out.print("\\nBloque 2: tabla del numero que indiques: ");
        tabla = teclado.nextInt();
        multiplicador = 1;
        while (multiplicador <= 10) {
            System.out.println(tabla + " x " + multiplicador + " = " + (tabla * multiplicador));
            multiplicador++;
        }

        System.out.println("\\nBloque 3: while con switch para seguir o salir");
        continuar = true;
        while (continuar) {
            System.out.println("¡Opciones del menu!\\n[1] - Seguir\\n[2] - Salir");
            System.out.print("Opcion: ");
            opcionMenu = teclado.nextInt();
            switch (opcionMenu) {
            case 1:
                System.out.println("Seguimos una vuelta mas");
                break;
            case 2:
                System.out.println("Salimos del bucle");
                continuar = false;
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Do While",
                },
                {
                    kind: "p",
                    texto: "comparar while y do-while con continuar en false\ny un menu do-while tipico de examen.",
                },
                {
                    kind: "code",
                    archivo: "U02_DoWhile.java",
                    codigo: `import java.util.Scanner;

public class U02_DoWhile {

    public static void main(String[] args) {
        Scanner teclado;
        boolean continuar;
        int opcion;

        System.out.println("\\nComparacion: while vs do-while con continuar = false al inicio");
        continuar = false;
        System.out.println("--- while ---");
        while (continuar) {
            System.out.println("El while no entra");
        }
        System.out.println("--- do-while ---");
        do {
            System.out.println("El do-while se ejecuta al menos una vez");
            continuar = true;
        } while (!continuar);

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n[1] - Saludo\\n[2] - Creditos\\n[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.println("Hola desde do-while");
                break;
            case 2:
                System.out.println("Material de Agustin Marquez");
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 For",
                },
                {
                    kind: "p",
                    texto: "tabla de multiplicar (7 fija o leida) y tablas anidadas del 1 al 5.",
                },
                {
                    kind: "code",
                    archivo: "U03_For.java",
                    codigo: `import java.util.Scanner;

public class U03_For {

    public static void main(String[] args) {
        Scanner teclado;
        int tabla;
        int multiplicador;
        int fila;
        int columna;

        teclado = new Scanner(System.in);
        System.out.print("\\nTabla del numero (Enter para usar 7): ");
        if (teclado.hasNextInt()) {
            tabla = teclado.nextInt();
        } else {
            tabla = 7;
            teclado.nextLine();
        }
        for (multiplicador = 1; multiplicador <= 10; multiplicador++) {
            System.out.println(tabla + " x " + multiplicador + " = " + (tabla * multiplicador));
        }

        System.out.println("\\nTablas del 1 al 5 con for anidado");
        for (fila = 1; fila <= 5; fila++) {
            for (columna = 1; columna <= 10; columna++) {
                System.out.print(fila + "x" + columna + "=" + (fila * columna) + "\\t");
            }
            System.out.println();
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso de bucles con menu do-while.",
                },
                {
                    kind: "code",
                    archivo: "U04_Repaso.java",
                    codigo: `import java.util.Scanner;

public class U04_Repaso {

    public static void demoWhile() {
        int numero;

        numero = 0;
        while (numero <= 5) {
            System.out.println("while: " + numero);
            numero++;
        }
    }

    public static void demoDoWhileMenu() {
        int opcion;

        do {
            System.out.println("\\nMini menu\\n[1] - Hola\\n[0] - Salir");
            System.out.print("Opcion: ");
            opcion = 0;
            System.out.println("Simulamos salir en la primera vuelta");
        } while (opcion != 0);
    }

    public static void demoForTabla() {
        int tabla;
        int multiplicador;

        tabla = 3;
        for (multiplicador = 1; multiplicador <= 5; multiplicador++) {
            System.out.println(tabla + " x " + multiplicador + " = " + (tabla * multiplicador));
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - While 0..5\\n"
                    + "[2] - Do-while menu minimo\\n"
                    + "[3] - For tabla\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoWhile();
                break;
            case 2:
                demoDoWhileMenu();
                break;
            case 3:
                demoForTabla();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Validar Entrada Scanner",
                },
                {
                    kind: "p",
                    texto: "Validacion de entrada con Scanner: enteros, doubles y bucle hasta dato valido.",
                },
                {
                    kind: "code",
                    archivo: "U05_ValidarEntradaScanner.java",
                    codigo: `import java.util.Scanner;

public class U05_ValidarEntradaScanner {

    public static void main(String[] args) {
        Scanner teclado;
        int edad;
        double precio;
        String lineaLimpia;
        boolean edadValida;

        teclado = new Scanner(System.in);

        System.out.println("\\nBloque 1: hasNextInt y rango de edad");
        edadValida = false;
        while (!edadValida) {
            System.out.print("Edad (0-120): ");
            if (teclado.hasNextInt()) {
                edad = teclado.nextInt();
                if (edad >= 0 && edad <= 120) {
                    System.out.println("Edad aceptada: " + edad);
                    edadValida = true;
                } else {
                    System.out.println("Fuera de rango");
                }
            } else {
                System.out.println("No es un entero");
                lineaLimpia = teclado.nextLine();
            }
        }

        System.out.println("\\nBloque 2: hasNextDouble para precio");
        System.out.print("Precio: ");
        if (teclado.hasNextDouble()) {
            precio = teclado.nextDouble();
            System.out.println("Precio leido: " + precio);
        } else {
            System.out.println("Precio no valido");
            teclado.nextLine();
        }

        System.out.println("\\nBloque 3: nextLine limpia tras error (simulado)");
        System.out.print("Escribe la palabra SI: ");
        lineaLimpia = teclado.nextLine();
        while (!lineaLimpia.equals("SI")) {
            System.out.println("No coincide, prueba otra vez");
            System.out.print("Escribe la palabra SI: ");
            lineaLimpia = teclado.nextLine();
        }
        System.out.println("Correcto");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Numeros 1 A10",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para mostrar los numeros del 1 al 10, uno por linea.",
                    solucion: `public class E01_Numeros1A10_Resuelto {
    public static void main(String[] args) {
        int numero = 1;
        while (numero <= 10) {
            System.out.println(numero);
            numero++;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Pares 2 A20",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para mostrar los numeros pares del 2 al 20, uno por linea.",
                    solucion: `public class E02_Pares2A20_Resuelto {
    public static void main(String[] args) {
        int numero = 2;
        while (numero <= 20) {
            System.out.println(numero);
            numero += 2;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Cuenta Atras",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para mostrar una cuenta atras del 10 al 1, uno por linea.",
                    solucion: `public class E03_CuentaAtras_Resuelto {
    public static void main(String[] args) {
        int numero = 10;
        while (numero >= 1) {
            System.out.println(numero);
            numero--;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Suma 1 A100",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para sumar los numeros del 1 al 100 y muestra Suma: con el resultado.",
                    solucion: `public class E04_Suma1A100_Resuelto {
    public static void main(String[] args) {
        int numero = 1, suma = 0;
        while (numero <= 100) {
            suma += numero;
            numero++;
        }
        System.out.println("Suma: " + suma);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Tabla del 5",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para mostrar la tabla de multiplicar del 5, del 1 al 10, con el formato 5 x numero = resultado.",
                    solucion: `public class E05_TablaDel5_Resuelto {
    public static void main(String[] args) {
        int numero = 1;
        while (numero <= 10) {
            System.out.println("5 x " + numero + " = " + (5 * numero));
            numero++;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Potencias de 2",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para mostrar las potencias de 2 desde 1 hasta 1024, una por linea.",
                    solucion: `public class E06_PotenciasDe2_Resuelto {
    public static void main(String[] args) {
        int valor = 1;
        while (valor <= 1024) {
            System.out.println(valor);
            valor *= 2;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Contar Digitos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para contar los digitos de 98765 y muestra Digitos: con el total.",
                    solucion: `public class E07_ContarDigitos_Resuelto {
    public static void main(String[] args) {
        int numero = 98765, digitos = 0;
        while (numero > 0) {
            numero /= 10;
            digitos++;
        }
        System.out.println("Digitos: " + digitos);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Invertir Numero",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para invertir el numero 1234 y muestra Invertido: con el resultado.",
                    solucion: `public class E08_InvertirNumero_Resuelto {
    public static void main(String[] args) {
        int numero = 1234, invertido = 0, resto;
        while (numero > 0) {
            resto = numero % 10;
            invertido = invertido * 10 + resto;
            numero /= 10;
        }
        System.out.println("Invertido: " + invertido);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Divisores de 30",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para mostrar los divisores de 30, uno por linea.",
                    solucion: `public class E09_DivisoresDe30_Resuelto {
    public static void main(String[] args) {
        int limite = 30, numero = 1;
        while (numero <= limite) {
            if (limite % numero == 0) {
                System.out.println(numero);
            }
            numero++;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Suma Hasta 100",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa un while para sumar 1, 2, 3... hasta que la suma supere 100. Muestra Suma final: con el resultado.",
                    solucion: `public class E10_SumaHasta100_Resuelto {
    public static void main(String[] args) {
        int suma = 0, contador = 1;
        while (suma <= 100) {
            suma += contador;
            contador++;
        }
        System.out.println("Suma final: " + suma);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT2 · Control de flujo y métodos",
            nivel: "Intermedio",
            slug: "metodos",
            orden: 7,
            titulo: "Métodos",
            resumen: "crear metodos que ejecutan una accion pero no devuelven ningun valor.",
            lecturaMin: 24,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Metodos Void",
                },
                {
                    kind: "p",
                    texto: "crear metodos que ejecutan una accion pero no devuelven ningun valor.",
                },
                {
                    kind: "p",
                    texto: "Sin parametros: mostrarMensaje() no necesita datos externos.",
                },
                {
                    kind: "p",
                    texto: "Con parametros: saludar(String nombre) recibe el nombre para personalizar el saludo.",
                },
                {
                    kind: "p",
                    texto: "Sin return: el metodo termina al llegar a la ultima linea o con return; vacio (salida anticipada).",
                },
                {
                    kind: "code",
                    archivo: "U01_MetodosVoid.java",
                    codigo: `import java.util.Scanner;

public class U01_MetodosVoid {

    public static void mostrarMensaje() {
        System.out.println("Hola desde un metodo void");
    }

    public static void saludar(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static void mostrarSeparador() {
        System.out.println("");
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre;
        mostrarSeparador();
        mostrarMensaje();
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        saludar(nombre);
        mostrarSeparador();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Metodos Return",
                },
                {
                    kind: "p",
                    texto: "escribir metodos que calculan un resultado y lo devuelven al codigo que los llama.",
                },
                {
                    kind: "p",
                    texto: "int: numeros enteros (sumar, contarDigitos).",
                },
                {
                    kind: "p",
                    texto: "double: numeros decimales (calcularAreaCirculo).",
                },
                {
                    kind: "p",
                    texto: "String: cadenas de texto (obtenerMensaje).",
                },
                {
                    kind: "code",
                    archivo: "U02_MetodosReturn.java",
                    codigo: `public class U02_MetodosReturn {

    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static double calcularAreaCirculo(double radio) {
        return Math.PI * radio * radio;
    }

    public static String obtenerMensaje(String asignatura) {
        return "Estudiando " + asignatura;
    }

    public static boolean esPar(int numero) {
        return numero % 2 == 0;
    }

    public static char primeraLetra(String texto) {
        return texto.charAt(0);
    }

    public static void main(String[] args) {
        int suma;
        double area;
        String mensaje;
        boolean par;
        char inicial;
        suma = sumar(7, 5);
        area = calcularAreaCirculo(3);
        mensaje = obtenerMensaje("Programacion");
        par = esPar(14);
        inicial = primeraLetra(mensaje);
        System.out.println("Suma: " + suma);
        System.out.println("Area: " + area);
        System.out.println(mensaje);
        System.out.println("Es par: " + par);
        System.out.println("Inicial: " + inicial);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Metodos Parametros",
                },
                {
                    kind: "p",
                    texto: "pasar datos a un metodo para que trabaje con informacion distinta en cada llamada.",
                },
                {
                    kind: "p",
                    texto: "Los parametros son variables locales que reciben valores al invocar el metodo. En la declaracion se indica el tipo y el nombre; en la llamada se envian los valores (argumentos). Ejemplo: calcularMedia(7.0, 8.5, 6.0) copia 7.0, 8.5 y 6.0 a los tres parametros.",
                },
                {
                    kind: "p",
                    texto: "Paso por valor: en Java los tipos primitivos (int, double, boolean, etc.) se copian al metodo. Si cambias el parametro dentro del metodo, la variable original en main no se modifica.",
                },
                {
                    kind: "p",
                    texto: "Orden de los parametros: deben coincidir en tipo y posicion al llamar al metodo. mostrarFicha(\"Ana\", 20) solo es valido si el metodo espera (String, int) en ese orden.",
                },
                {
                    kind: "code",
                    archivo: "U03_MetodosParametros.java",
                    codigo: `public class U03_MetodosParametros {

    public static double calcularMedia(double notaUno, double notaDos, double notaTres) {
        double suma, media;
        suma = notaUno + notaDos + notaTres;
        media = suma / 3.0;
        return media;
    }

    public static void mostrarFicha(String nombre, int edad) {
        System.out.println("Nombre: " + nombre + ", edad: " + edad);
    }

    public static void demostrarPasoPorValor(int numero) {
        numero = numero + 10;
        System.out.println("Dentro del metodo: " + numero);
    }

    public static void main(String[] args) {
        int valorOriginal;
        double media;
        valorOriginal = 5;
        media = calcularMedia(7.0, 8.5, 6.0);
        System.out.println("Media: " + media);
        mostrarFicha("Carlos", 19);
        System.out.println("Antes de llamar: " + valorOriginal);
        demostrarPasoPorValor(valorOriginal);
        System.out.println("Despues de llamar: " + valorOriginal);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Metodos Estructuras",
                },
                {
                    kind: "p",
                    texto: "combinar metodos con condicionales y bucles para resolver problemas mas completos.",
                },
                {
                    kind: "p",
                    texto: "if / else: devolver distintos resultados segun una condicion.",
                },
                {
                    kind: "p",
                    texto: "for / while / do-while: repetir calculos (sumar 1..n, tablas, contadores).",
                },
                {
                    kind: "p",
                    texto: "switch: elegir un resultado entre varias opciones fijas (dia de la semana, menu).",
                },
                {
                    kind: "code",
                    archivo: "U04_MetodosEstructuras.java",
                    codigo: `public class U04_MetodosEstructuras {

    public static String calificarNota(double nota) {
        if (nota >= 5) {
            return "Aprobado";
        }
        return "Suspenso";
    }

    public static int sumarDelUnoAlN(int limite) {
        int suma, numero;
        suma = 0;
        for (numero = 1; numero <= limite; numero++) {
            suma += numero;
        }
        return suma;
    }

    public static String nombreDia(int dia) {
        switch (dia) {
            case 1:
                return "Lunes";
            case 2:
                return "Martes";
            case 3:
                return "Miercoles";
            case 4:
                return "Jueves";
            case 5:
                return "Viernes";
            case 6:
                return "Sabado";
            case 7:
                return "Domingo";
            default:
                return "Invalido";
        }
    }

    public static String resumenNumero(int numero) {
        String paridad;
        int suma;
        suma = sumarDelUnoAlN(numero);
        paridad = (numero % 2 == 0) ? "par" : "impar";
        return "Numero " + numero + ", " + paridad + ", suma 1..n = " + suma;
    }

    public static void main(String[] args) {
        System.out.println(calificarNota(6.5));
        System.out.println(calificarNota(4.0));
        System.out.println("Suma 1..10: " + sumarDelUnoAlN(10));
        System.out.println(nombreDia(3));
        System.out.println(resumenNumero(8));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Metodos Sobrecarga",
                },
                {
                    kind: "p",
                    texto: "definir varios metodos con el mismo nombre pero distintos parametros.",
                },
                {
                    kind: "p",
                    texto: "Java distingue las versiones por la firma: numero y tipo de parametros. El tipo de retorno por si solo no basta para sobrecargar.",
                },
                {
                    kind: "p",
                    texto: "Java elige la version segun los argumentos de la llamada: maximo(3, 7) usa la version con int y maximo(3.5, 2.1) la version con double.",
                },
                {
                    kind: "p",
                    texto: "Cuando usar sobrecarga: la misma operacion con distintos tipos o cantidades de datos (imprimir, calcular, formatear) sin inventar nombres distintos (maximoEntero, maximoDecimal).",
                },
                {
                    kind: "code",
                    archivo: "U05_MetodosSobrecarga.java",
                    codigo: `public class U05_MetodosSobrecarga {

    public static int maximo(int primero, int segundo) {
        return primero >= segundo ? primero : segundo;
    }

    public static double maximo(double primero, double segundo) {
        return primero >= segundo ? primero : segundo;
    }

    public static int maximo(int primero, int segundo, int tercero) {
        int mayor;
        mayor = maximo(primero, segundo);
        return maximo(mayor, tercero);
    }

    public static void imprimir(String texto) {
        System.out.println("[INFO] " + texto);
    }

    public static void imprimir(String texto, int veces) {
        int contador;
        for (contador = 0; contador < veces; contador++) {
            System.out.println("[INFO] " + texto);
        }
    }

    public static void main(String[] args) {
        System.out.println("Max int: " + maximo(3, 7));
        System.out.println("Max double: " + maximo(3.5, 2.1));
        System.out.println("Max tres: " + maximo(3, 7, 5));
        imprimir("Hola");
        imprimir("Repetido", 3);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso de metodos: void, return, parametros, condicionales y sobrecarga.",
                },
                {
                    kind: "code",
                    archivo: "U06_Repaso.java",
                    codigo: `import java.util.Scanner;

public class U06_Repaso {

    public static void saludoVoid() {
        System.out.println("Hola desde void");
    }

    public static int sumar(int a, int b) {
        return a + b;
    }

    public static void saludarNombre(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static String calificar(int nota) {
        String resultado;

        if (nota >= 5) {
            resultado = "Aprobado";
        } else {
            resultado = "Suspenso";
        }
        return resultado;
    }

    public static int doble(int valor) {
        return valor * 2;
    }

    public static double doble(double valor) {
        return valor * 2.0;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        String nombre;
        int nota;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Void saludo\\n"
                    + "[2] - Return suma\\n"
                    + "[3] - Parametro saludar\\n"
                    + "[4] - If dentro de metodo calificar\\n"
                    + "[5] - Sobrecarga doble int/double\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                saludoVoid();
                break;
            case 2:
                System.out.println("4 + 6 = " + sumar(4, 6));
                break;
            case 3:
                teclado.nextLine();
                System.out.print("Nombre: ");
                nombre = teclado.nextLine();
                saludarNombre(nombre);
                break;
            case 4:
                System.out.print("Nota: ");
                nota = teclado.nextInt();
                System.out.println(calificar(nota));
                break;
            case 5:
                System.out.println("doble(5)=" + doble(5));
                System.out.println("doble(2.5)=" + doble(2.5));
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Metodo Bienvenida",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo void mostrarBienvenida, sin parametros, que imprima Bienvenido al\nprograma. Llamalo desde main.",
                    solucion: `public class E01_MetodoBienvenida_Resuelto {
    public static void mostrarBienvenida() {
        System.out.println("Bienvenido al programa");
    }

    public static void main(String[] args) {
        mostrarBienvenida();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Llamar Varias Veces",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo void mostrarLinea, que imprima 20 guiones. Llamalo tres veces desde\nmain, intercalando dos textos entre las lineas.",
                    solucion: `public class E02_LlamarVariasVeces_Resuelto {
    public static void mostrarLinea() {
        System.out.println("");
    }

    public static void main(String[] args) {
        mostrarLinea();
        System.out.println("Titulo del programa");
        mostrarLinea();
        System.out.println("Contenido principal");
        mostrarLinea();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Orden de Llamadas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea tres metodos void, paso1, paso2 y paso3, que impriman Paso 1, Paso 2 y Paso 3. En\nmain llama a paso1, paso2, paso3 y otra vez paso2.",
                    solucion: `public class E03_OrdenDeLlamadas_Resuelto {
    public static void paso3() {
        System.out.println("Paso 3: mostrar resultado");
    }

    public static void paso1() {
        System.out.println("Paso 1: leer datos");
    }

    public static void paso2() {
        System.out.println("Paso 2: calcular");
    }

    public static void main(String[] args) {
        paso1();
        paso2();
        paso3();
        paso2();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Sumar Dos Enteros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo int sumar, con dos int, que devuelva la suma. En main lee dos enteros\ncon teclado e imprime Suma: con el resultado.",
                    solucion: `import java.util.Scanner;

public class E04_SumarDosEnteros_Resuelto {
    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero, segundo, resultado;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        resultado = sumar(primero, segundo);
        System.out.println("Suma: " + resultado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Doble en Println",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo int doble, que reciba un entero y devuelva su doble. En main lee un\nnumero e imprime El doble es: llamando al metodo dentro del println.",
                    solucion: `import java.util.Scanner;

public class E05_DobleEnPrintln_Resuelto {
    public static int doble(int numero) {
        return numero * 2;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        System.out.println("El doble es: " + doble(numero));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Cuadrado Guardado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo int cuadrado, que reciba un entero y devuelva su cuadrado. En main lee\nun numero, guarda el resultado en una variable e imprimela.",
                    solucion: `import java.util.Scanner;

public class E06_CuadradoGuardado_Resuelto {
    public static int cuadrado(int numero) {
        return numero * numero;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero, resultado;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        resultado = cuadrado(numero);
        System.out.println("Cuadrado: " + resultado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Metodo Llama a Metodo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea los metodos void mostrarTitulo y mostrarOpciones, y un tercero mostrarMenu que\nllame a los dos anteriores. Desde main llama solo a mostrarMenu.",
                    solucion: `public class E07_MetodoLlamaAMetodo_Resuelto {
    public static void mostrarTitulo() {
        System.out.println("MENU PRINCIPAL");
    }

    public static void mostrarOpciones() {
        System.out.println("[1] - Sumar");
        System.out.println("[2] - Restar");
        System.out.println("[0] - Salir");
    }

    public static void mostrarMenu() {
        mostrarTitulo();
        mostrarOpciones();
    }

    public static void main(String[] args) {
        mostrarMenu();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Perimetro Rectangulo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo double calcularPerimetro, que reciba base y altura y devuelva el\nperimetro de un rectangulo. En main lee los dos datos e imprime el resultado.",
                    solucion: `import java.util.Scanner;

public class E08_PerimetroRectangulo_Resuelto {
    public static double calcularPerimetro(double base, double altura) {
        return 2 * (base + altura);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double base, altura, perimetro;
        System.out.print("Base: ");
        base = teclado.nextDouble();
        System.out.print("Altura: ");
        altura = teclado.nextDouble();
        perimetro = calcularPerimetro(base, altura);
        System.out.println("Perimetro: " + perimetro);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Mayor de Edad Modular",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el metodo boolean esMayorDeEdad, que reciba la edad, y el metodo void\nmostrarResultado, que reciba un boolean e imprima Mayor de edad o Menor de edad. main solo lee,\nllama e imprime.",
                    solucion: `import java.util.Scanner;

public class E09_MayorDeEdadModular_Resuelto {
    public static boolean esMayorDeEdad(int edad) {
        return edad >= 18;
    }

    public static void mostrarResultado(boolean mayor) {
        if (mayor) {
            System.out.println("Mayor de edad");
        } else {
            System.out.println("Menor de edad");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad;
        System.out.print("Edad: ");
        edad = teclado.nextInt();
        mostrarResultado(esMayorDeEdad(edad));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Calculadora Modular",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea los metodos int sumar, restar y multiplicar, con dos enteros cada uno, y el\nmetodo void mostrarResultados, que reciba los tres resultados e imprima uno por linea. En main\nlee dos enteros y llama a todos.",
                    solucion: `import java.util.Scanner;

public class E10_CalculadoraModular_Resuelto {
    public static int sumar(int primero, int segundo) {
        return primero + segundo;
    }

    public static int restar(int primero, int segundo) {
        return primero - segundo;
    }

    public static int multiplicar(int primero, int segundo) {
        return primero * segundo;
    }

    public static void mostrarResultados(int suma, int resta, int producto) {
        System.out.println("Suma: " + suma);
        System.out.println("Resta: " + resta);
        System.out.println("Producto: " + producto);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero, segundo;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        mostrarResultados(sumar(primero, segundo), restar(primero, segundo), multiplicar(primero, segundo));
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT2 · Control de flujo y métodos",
            nivel: "Intermedio",
            slug: "repaso-control-flujo",
            orden: 8,
            titulo: "Repaso de control de flujo",
            resumen: "Repaso UT2: calculadora con menu y dos operandos double.",
            lecturaMin: 12,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Calculadora",
                },
                {
                    kind: "p",
                    texto: "Repaso UT2: calculadora con menu y dos operandos double.",
                },
                {
                    kind: "code",
                    archivo: "U01_Calculadora.java",
                    codigo: `import java.util.Scanner;

public class U01_Calculadora {

    public static double leerDouble(Scanner teclado, String mensaje) {
        double valor;

        System.out.print(mensaje);
        valor = teclado.nextDouble();
        return valor;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        double operandoA;
        double operandoB;
        double resultado;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Sumar\\n"
                    + "[2] - Restar\\n"
                    + "[3] - Multiplicar\\n"
                    + "[4] - Dividir\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            if (opcion >= 1 && opcion <= 4) {
                operandoA = leerDouble(teclado, "Primer numero: ");
                operandoB = leerDouble(teclado, "Segundo numero: ");
            }
            switch (opcion) {
            case 1:
                resultado = operandoA + operandoB;
                System.out.println("Resultado: " + resultado);
                break;
            case 2:
                resultado = operandoA - operandoB;
                System.out.println("Resultado: " + resultado);
                break;
            case 3:
                resultado = operandoA * operandoB;
                System.out.println("Resultado: " + resultado);
                break;
            case 4:
                if (operandoB != 0) {
                    resultado = operandoA / operandoB;
                    System.out.println("Resultado: " + resultado);
                } else {
                    System.out.println("No se puede dividir entre cero");
                }
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Notas Curso",
                },
                {
                    kind: "p",
                    texto: "Repaso UT2: media de notas leidas una a una sin usar arrays.",
                },
                {
                    kind: "code",
                    archivo: "U02_NotasCurso.java",
                    codigo: `import java.util.Scanner;

public class U02_NotasCurso {

    public static double calcularMedia(double suma, int cantidad) {
        double media;

        media = suma / cantidad;
        return media;
    }

    public static String calificar(double media) {
        String mensaje;

        if (media >= 5) {
            mensaje = "Aprobado";
        } else {
            mensaje = "Suspenso";
        }
        return mensaje;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int cantidadNotas;
        int contador;
        double nota;
        double suma;
        double media;
        String resultado;

        teclado = new Scanner(System.in);
        System.out.print("Cuantas notas vas a introducir? ");
        cantidadNotas = teclado.nextInt();
        suma = 0;
        contador = 1;
        while (contador <= cantidadNotas) {
            System.out.print("Nota " + contador + ": ");
            nota = teclado.nextDouble();
            suma = suma + nota;
            contador++;
        }
        media = calcularMedia(suma, cantidadNotas);
        resultado = calificar(media);
        System.out.printf("Media %.2f -> %s%n", media, resultado);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Tablas Menu",
                },
                {
                    kind: "p",
                    texto: "Repaso UT2: tablas de multiplicar con menu (una tabla o bloque 1..5).",
                },
                {
                    kind: "code",
                    archivo: "U03_TablasMenu.java",
                    codigo: `import java.util.Scanner;

public class U03_TablasMenu {

    public static void tablaDe(int numero) {
        int multiplicador;

        for (multiplicador = 1; multiplicador <= 10; multiplicador++) {
            System.out.println(numero + " x " + multiplicador + " = " + (numero * multiplicador));
        }
    }

    public static void tablasUnoACinco() {
        int fila;
        int columna;

        for (fila = 1; fila <= 5; fila++) {
            System.out.println("\\nTabla del " + fila);
            for (columna = 1; columna <= 10; columna++) {
                System.out.println(fila + " x " + columna + " = " + (fila * columna));
            }
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        int numeroTabla;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Tabla de un numero\\n"
                    + "[2] - Tablas del 1 al 5\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.print("Numero de la tabla: ");
                numeroTabla = teclado.nextInt();
                tablaDe(numeroTabla);
                break;
            case 2:
                tablasUnoACinco();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 For Con If",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Recorre del 1 al 30 con un for y muestra solo los multiplos de 3.",
                    solucion: `public class E01_ForConIf_Resuelto {

    public static void main(String[] args) {
        int numero;

        for (numero = 1; numero <= 30; numero++) {
            if (numero % 3 == 0) {
                System.out.println(numero);
            }
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 While Con If Else",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un while cuenta del 1 al 20 y muestra si cada numero es PAR o IMPAR con if-else.",
                    solucion: `public class E02_WhileConIfElse_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 1;
        while (numero <= 20) {
            if (numero % 2 == 0) {
                System.out.println(numero + " PAR");
            } else {
                System.out.println(numero + " IMPAR");
            }
            numero++;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 For Con Switch",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un for recorre del 1 al 7 y muestra el nombre del dia de la semana con switch (1 = Lunes).",
                    solucion: `public class E03_ForConSwitch_Resuelto {

    public static void main(String[] args) {
        int dia;

        for (dia = 1; dia <= 7; dia++) {
            switch (dia) {
                case 1 -> System.out.println("Lunes"), 2 -> System.out.println("Martes"), 3 -> System.out.println("Miercoles"), 4 -> System.out.println("Jueves"), 5 -> System.out.println("Viernes"), 6 -> System.out.println("Sabado"), 7 -> System.out.println("Domingo");
                default -> System.out.println("Dia invalido");
            }
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Do While Con If",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un do-while cuenta del 10 al 1 y muestra solo los numeros mayores que 5.",
                    solucion: `public class E04_DoWhileConIf_Resuelto {

    public static void main(String[] args) {
        int numero;

        numero = 10;
        do {
            if (numero > 5) {
                System.out.println(numero);
            }
            numero--;
        } while (numero >= 1);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 For Con If Else",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un for recorre del 1 al 15 y muestra si cada numero es mayor que 8 o menor o igual que 8 con if-else.",
                    solucion: `public class E05_ForConIfElse_Resuelto {

    public static void main(String[] args) {
        int numero;

        for (numero = 1; numero <= 15; numero++) {
            if (numero > 8) {
                System.out.println(numero + " mayor que 8");
            } else {
                System.out.println(numero + " menor o igual que 8");
            }
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 While Con Switch",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un while recorre los meses 1..12 y muestra el nombre de cada mes con switch.",
                    solucion: `public class E06_WhileConSwitch_Resuelto {

    public static void main(String[] args) {
        int mes;

        mes = 1;
        while (mes <= 12) {
            switch (mes) {
                case 1 -> System.out.println("Enero"), 2 -> System.out.println("Febrero"), 3 -> System.out.println("Marzo"), 4 -> System.out.println("Abril"), 5 -> System.out.println("Mayo"), 6 -> System.out.println("Junio"), 7 -> System.out.println("Julio"), 8 -> System.out.println("Agosto"), 9 -> System.out.println("Septiembre"), 10 -> System.out.println("Octubre"), 11 -> System.out.println("Noviembre"), 12 -> System.out.println("Diciembre");
                default -> System.out.println("Mes invalido");
            }
            mes++;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Do While Con If Else",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un do-while recorre del 1 al 12; en cada vuelta calcula la nota simulada 4 + (numero % 7) y muestra Aprobado si es 5 o mas, o Suspenso si no, con if-else.",
                    solucion: `public class E07_DoWhileConIfElse_Resuelto {

    public static void main(String[] args) {
        int numero, nota;

        numero = 1;
        do {
            nota = 4 + (numero % 7);
            if (nota >= 5) {
                System.out.println("Nota " + nota + ": Aprobado");
            } else {
                System.out.println("Nota " + nota + ": Suspenso");
            }
            numero++;
        } while (numero <= 12);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 For Con If Vocales",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Recorre con un for el String \"programacion\", cuenta las vocales con if y muestra el total.",
                    solucion: `public class E08_ForConIfVocales_Resuelto {

    public static void main(String[] args) {
        String texto;
        int vocales, posicion;
        char letra;

        texto = "programacion";
        vocales = 0;

        for (posicion = 0; posicion < texto.length(); posicion++) {
            letra = Character.toLowerCase(texto.charAt(posicion));
            if (letra == 'a' || letra == 'e' || letra == 'i' || letra == 'o' || letra == 'u') {
                vocales++;
            }
        }
        System.out.println("Vocales: " + vocales);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 While Con If Positivos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un while recorre el array {3, -1, 0, 7, -4, 2} y muestra solo los valores positivos con if.",
                    solucion: `public class E09_WhileConIfPositivos_Resuelto {

    public static void main(String[] args) {
        int[] valores;
        int posicion;

        valores = new int[] {3, -1, 0, 7, -4, 2};
        posicion = 0;

        while (posicion < valores.length) {
            if (valores[posicion] > 0) {
                System.out.println(valores[posicion]);
            }
            posicion++;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Do While Con Switch Menu",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con un do-while simula las opciones 1..4 de un menu (Alta, Baja, Consulta, Salir) con switch.",
                    solucion: `public class E10_DoWhileConSwitchMenu_Resuelto {

    public static void main(String[] args) {
        int opcion;

        opcion = 1;
        do {
            switch (opcion) {
                case 1 -> System.out.println("Alta"), 2 -> System.out.println("Baja"), 3 -> System.out.println("Consulta"), 4 -> System.out.println("Salir");
                default -> System.out.println("Opcion invalida");
            }
            opcion++;
        } while (opcion <= 4);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT2 · Control de flujo y métodos",
            nivel: "Intermedio",
            slug: "depuracion-aserciones",
            orden: 9,
            titulo: "Depuración y aserciones",
            resumen: "encontrar y prevenir errores durante el desarrollo usando\nassert y mensajes por consola (System.out).",
            lecturaMin: 10,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Depuracion Aserciones",
                },
                {
                    kind: "p",
                    texto: "encontrar y prevenir errores durante el desarrollo usando\nassert y mensajes por consola (System.out).",
                },
                {
                    kind: "p",
                    texto: "Sintaxis simple: assert condicion;",
                },
                {
                    kind: "p",
                    texto: "Sintaxis con mensaje: assert condicion : \"mensaje si falla\";",
                },
                {
                    kind: "p",
                    texto: "Si la condicion es true, no pasa nada y el programa sigue.",
                },
                {
                    kind: "code",
                    archivo: "U01_DepuracionAserciones.java",
                    codigo: `public class U01_DepuracionAserciones {

    /**
     * Divide dos enteros. Precondicion: el divisor no puede ser cero.
     *
     * @param dividendo numero a dividir
     * @param divisor numero por el que se divide
     * @return el cociente entero
     */
    public static int dividir(int dividendo, int divisor) {
        assert divisor != 0 : "El divisor no puede ser cero";
        return dividendo / divisor;
    }

    /**
     * Calcula el area de un rectangulo con precondicion y postcondicion.
     *
     * @param base base del rectangulo
     * @param altura altura del rectangulo
     * @return el area
     */
    public static int areaRectangulo(int base, int altura) {
        int area;

        assert base > 0 && altura > 0 : "Base y altura deben ser positivas", area > 0 : "El area debe ser positiva";
        area = base * altura;
        return area;
    }

    public static void main(String[] args) {
        System.out.println("\\n1. Estan activadas las aserciones?");
        demoAsercionesActivas();

        System.out.println("\\n2. assert que se cumple");
        demoAssertBasico();

        System.out.println("\\n3. assert que falla (con -ea) o error normal (sin -ea)");
        demoAssertFalla();

        System.out.println("\\n4. Precondicion y postcondicion");
        demoPrePost();

        System.out.println("\\n5. Error comun: off-by-one");
        demoOffByOne();

        System.out.println("\\n6. Error comun: punto y coma tras el if");
        demoPuntoYComa();

        System.out.println("\\n7. Error comun: division entera");
        demoDivisionEntera();

        System.out.println("\\n8. Error comun: desbordamiento");
        demoDesbordamiento();

        System.out.println("\\n9. Depuracion basica con System.out");
        demoTrazaPrintln();
    }

    /**
     * Truco clasico: la asignacion dentro del assert solo se ejecuta si hay -ea.
     */
    public static void demoAsercionesActivas() {
        boolean activas = false;

        assert activas = true;
        if (activas) {
            System.out.println("Aserciones ACTIVADAS (ejecutando con -ea)");
        } else {
            System.out.println("Aserciones DESACTIVADAS (ejecucion normal, sin -ea)");
        }
    }

    /**
     * Un assert cuya condicion es true: el programa sigue sin avisar.
     */
    public static void demoAssertBasico() {
        int edad = 17;

        assert edad >= 0 : "La edad no puede ser negativa";
        System.out.println("edad = " + edad + " (la asercion se cumple)");
    }

    /**
     * Dividir entre cero: con -ea salta AssertionError (con nuestro mensaje);
     * sin -ea salta ArithmeticException (mensaje de Java).
     */
    public static void demoAssertFalla() {
        int resultado;

        try {
            resultado = dividir(10, 0);
            System.out.println("resultado = " + resultado);
        } catch (AssertionError error) {
            System.out.println("AssertionError: " + error.getMessage());
        } catch (ArithmeticException error) {
            System.out.println("ArithmeticException: " + error.getMessage());
        }
    }

    /**
     * Metodo con precondicion y postcondicion llamado con datos validos.
     */
    public static void demoPrePost() {
        int area;

        area = areaRectangulo(4, 5);
        System.out.println("area = " + area);
    }

    /**
     * Off-by-one: {@code <=} con {@code length} recorre una posicion de mas.
     */
    public static void demoOffByOne() {
        int[] notas = {7, 5, 9};
        int suma = 0, indice;

        for (indice = 0; indice < notas.length; indice++) {
            suma += notas[indice];
        }
        System.out.println("Con < la suma es correcta: " + suma);

        suma = 0;
        try {
            for (indice = 0; indice <= notas.length; indice++) {
                suma += notas[indice];
            }
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println("Con <= falla: " + error.getMessage());
        }
    }

    /**
     * Un punto y coma tras el if cierra la sentencia: el bloque siguiente se ejecuta siempre.
     */
    public static void demoPuntoYComa() {
        int nota = 3;

        if (nota >= 5); {
            System.out.println("MAL: este mensaje sale siempre, aunque la nota es " + nota);
        }
    }

    /**
     * Entero entre entero da entero. Para decimales, al menos un operando debe ser double.
     */
    public static void demoDivisionEntera() {
        int dividendo = 7, divisor = 2;

        System.out.println("7 / 2 = " + (dividendo / divisor));
        System.out.println("7 / 2.0 = " + ((double) dividendo / divisor));
    }

    /**
     * Al pasarse del maximo, el int da la vuelta y se vuelve negativo, sin avisar.
     */
    public static void demoDesbordamiento() {
        int maximo = Integer.MAX_VALUE, siguiente;

        siguiente = maximo + 1;
        System.out.println("MAX_VALUE = " + maximo);
        System.out.println("MAX_VALUE + 1 = " + siguiente);
    }

    /**
     * Traza: imprimir variables clave en cada vuelta para ver que pasa realmente.
     */
    public static void demoTrazaPrintln() {
        int limite = 4, acumulado = 0, numero;

        for (numero = 1; numero <= limite; numero++) {
            acumulado += numero;
            System.out.println("[TRAZA] numero=" + numero + " acumulado=" + acumulado);
        }
        System.out.println("Suma de 1 a " + limite + " = " + acumulado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Aserciones Basicas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: La variable n vale 5. Añade una aserción con mensaje que compruebe que n es\npositivo e imprime \"n = \" seguido de su valor. Ejecuta con -ea y cambia n a -1 para ver\nel AssertionError.",
                    solucion: `public class E01_AsercionesBasicas_Resuelto {
    public static void main(String[] args) {
        int n = 5;

        assert n > 0 : "n debe ser positivo";
        System.out.println("n = " + n);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Asercion Precondicion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: El método calcularMedia divide la suma entre la cantidad de notas. Añade dentro\ndel método una aserción (precondición) que compruebe que cantidad es mayor que cero, con\nun mensaje claro. Después prueba con -ea llamando con cantidad 0.",
                    solucion: `public class E02_AsercionPrecondicion_Resuelto {

    public static double calcularMedia(int suma, int cantidad) {
        assert cantidad > 0 : "La cantidad de notas debe ser mayor que cero";
        return (double) suma / cantidad;
    }

    public static void main(String[] args) {
        int sumaNotas = 24, numeroNotas = 3;
        double media;

        media = calcularMedia(sumaNotas, numeroNotas);
        System.out.println("Media = " + media);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Asercion Pre Post",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: El método aplicarDescuento calcula el precio final. Añade una precondición\n(precio mayor que cero y porcentaje entre 0 y 100) y una postcondición (el precio final\nno es negativo ni supera al precio original). Usa mensajes claros en cada aserción.",
                    solucion: `public class E03_AsercionPrePost_Resuelto {

    public static double aplicarDescuento(double precio, int porcentaje) {
        double precioFinal;

        assert precio > 0 : "El precio debe ser mayor que cero", porcentaje >= 0 && porcentaje <= 100 : "El porcentaje debe estar entre 0 y 100", precioFinal >= 0 && precioFinal <= precio : "El precio final no tiene sentido";
        precioFinal = precio - precio * porcentaje / 100;
        return precioFinal;
    }

    public static void main(String[] args) {
        double precioOriginal = 80.0, precioFinal;
        int porcentajeDescuento = 25;

        precioFinal = aplicarDescuento(precioOriginal, porcentajeDescuento);
        System.out.println("Precio final = " + precioFinal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Bug Maximo Negativos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa debería imprimir el máximo del array (-2), pero imprime otro\nvalor. Ejecútalo, encuentra el bug lógico y corrígelo. Después añade una aserción que\ncompruebe que el máximo es -2.",
                    solucion: `public class E04_BugMaximoNegativos_Resuelto {
    public static void main(String[] args) {
        int[] valores = {-5, -2, -9};
        int maximo = valores[0], indice;

        for (indice = 1; indice < valores.length; indice++) {
            if (valores[indice] > maximo) {
                maximo = valores[indice];
            }
        }
        assert maximo == -2 : "El maximo deberia ser -2 y es " + maximo;
        System.out.println("Maximo = " + maximo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Off By One Suma",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa debería sumar los elementos del array (resultado 30), pero se\ndetiene con una excepción. Ejecútalo, lee el mensaje de error, localiza el off-by-one\nen el bucle y corrígelo.",
                    solucion: `public class E05_OffByOneSuma_Resuelto {
    public static void main(String[] args) {
        int[] numeros = {3, 6, 9, 12};
        int suma = 0, indice;

        for (indice = 0; indice < numeros.length; indice++) {
            suma += numeros[indice];
        }
        System.out.println("Suma = " + suma);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Off By One Multiplos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa debería contar los múltiplos de 3 entre 1 y 30, ambos incluidos\n(son 10), pero cuenta uno menos. Encuentra el off-by-one y corrígelo. Después añade una\naserción que compruebe que el total es 10.",
                    solucion: `public class E06_OffByOneMultiplos_Resuelto {
    public static void main(String[] args) {
        int limite = 30, contadorMultiplos = 0, numero;

        for (numero = 1; numero <= limite; numero++) {
            if (numero % 3 == 0) {
                contadorMultiplos++;
            }
        }
        assert contadorMultiplos == 10 : "Deberian ser 10 multiplos y hay " + contadorMultiplos;
        System.out.println("Multiplos de 3 hasta " + limite + ": " + contadorMultiplos);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Traza Suma Pares",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa suma los números pares del 1 al 10 (resultado 30). Añade dentro\ndel bucle una traza con System.out.println que muestre, en cada vuelta, el valor de\nnumero y de acumulado, con el prefijo [TRAZA]. Fíjate en qué vueltas cambia acumulado.",
                    solucion: `public class E07_TrazaSumaPares_Resuelto {
    public static void main(String[] args) {
        int limite = 10, acumulado = 0, numero;

        for (numero = 1; numero <= limite; numero++) {
            if (numero % 2 == 0) {
                acumulado += numero;
            }
            System.out.println("[TRAZA] numero=" + numero + " acumulado=" + acumulado);
        }
        assert acumulado == 30 : "La suma de pares deberia ser 30";
        System.out.println("Suma de pares = " + acumulado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Traza Factorial",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa debería calcular el factorial de 5 (120), pero imprime otro\nvalor. Añade una traza con System.out.println dentro del bucle (contador y acumulado),\núsala para descubrir el bug y corrígelo. Cuando funcione, borra la traza.",
                    solucion: `public class E08_TrazaFactorial_Resuelto {
    public static void main(String[] args) {
        int numero = 5, acumulado = 1, contador;

        for (contador = 1; contador <= numero; contador++) {
            acumulado *= contador;
            // System.out.println("[TRAZA] contador=" + contador + " acumulado=" + acumulado);
        }
        assert acumulado == 120 : "El factorial de 5 deberia ser 120";
        System.out.println("Factorial de " + numero + " = " + acumulado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Bug Punto y Coma If",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Este programa imprime \"Aprobado\" aunque la nota es 3. Encuentra el error de\nsintaxis que cambia el significado del if y corrígelo. Debe imprimir \"Suspenso\" cuando\nla nota es menor que 5.",
                    solucion: `public class E09_BugPuntoYComaIf_Resuelto {
    public static void main(String[] args) {
        int nota = 3;

        if (nota >= 5) {
            System.out.println("Aprobado");
        }
        if (nota < 5) {
            System.out.println("Suspenso");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Bug Division Entera",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: La media de 7 y 8 debería ser 7.5, pero el programa imprime 7.0. Encuentra el\nbug lógico (división entera) y corrígelo. Después añade una aserción que compruebe que\nla media está entre el valor mínimo y el máximo de las dos notas.",
                    solucion: `public class E10_BugDivisionEntera_Resuelto {
    public static void main(String[] args) {
        int notaUno = 7, notaDos = 8;
        double media;

        media = (notaUno + notaDos) / 2.0;
        assert media >= notaUno && media <= notaDos : "La media debe estar entre las dos notas";
        System.out.println("Media = " + media);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV1",
            unidad: "UT3 · Strings y envolventes",
            nivel: "Intermedio",
            slug: "strings-y-envolventes",
            orden: 10,
            titulo: "Strings y envolventes",
            resumen: "Teoria: inmutabilidad de .",
            lecturaMin: 19,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 String Inmutabilidad",
                },
                {
                    kind: "p",
                    texto: "Teoria: inmutabilidad de .",
                },
                {
                    kind: "code",
                    archivo: "U01_StringInmutabilidad.java",
                    codigo: `public class U01_StringInmutabilidad {

    public static void main(String[] args) {
        String original;
        String referenciaMisma;
        String concatenado;
        String conMas;
        String nombre1;
        String nombre2;
        String literalA;
        String literalB;
        String conNew;

        original = "Hola";
        referenciaMisma = original;
        concatenado = original.concat(" mundo");
        conMas = original + "!";
        System.out.println("original: " + original);
        System.out.println("concatenado: " + concatenado);
        System.out.println("con +: " + conMas);

        nombre1 = "Daniel";
        nombre2 = "Agustin";
        nombre1 += " Masso";
        System.out.println("tras +=: " + nombre1);
        nombre2.concat(" Pina");
        System.out.println("concat sin asignar: " + nombre2);
        nombre2 = nombre2.concat(" Pina");
        System.out.println("concat asignado: " + nombre2);

        literalA = "Ana";
        literalB = "Ana";
        conNew = new String("Ana");
        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA == conNew: " + (literalA == conNew));
        System.out.println("literalA.equals(conNew): " + literalA.equals(conNew));
        System.out.println("original == referenciaMisma: " + (original == referenciaMisma));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Metodos String",
                },
                {
                    kind: "p",
                    texto: "usar length, charAt, substring, indexOf,\ncontains, trim, replace, startsWith,\nendsWith y compareTo / compareToIgnoreCase. El resultado de\ncompareTo es negativo, cero o positivo segun el orden lexicografico.",
                },
                {
                    kind: "p",
                    texto: "Bloque anterior: . Siguiente: . Practica del bloque en ejercicios/pendientes y ejercicios/resueltos, del E11 al E20.",
                },
                {
                    kind: "code",
                    archivo: "U02_MetodosString.java",
                    codigo: `import java.util.Scanner;

public class U02_MetodosString {

    public static void main(String[] args) {
        /*
         * Posiciones => [0][1][2][3][4][5][6][7][8][9][10][11]
         * Valores    => [D][a][n][i][e][l][ ][M][a][s][s][o]
         * length     => 12
         */
        String nombreCompleto;
        String nombre;
        String apellido;
        String texto;
        String sucio;
        String x;
        String y;
        String a;
        String b;
        String leido;
        int orden;
        int posicion;
        Scanner teclado;

        nombreCompleto = "Daniel Masso";
        texto = "Programacion";
        sucio = "   Programacion en Java   ";
        x = "casa";
        y = "caso";
        a = "Java";
        b = "java";
        teclado = new Scanner(System.in);

        System.out.println("length: " + nombreCompleto.length());
        System.out.println("charAt(0) nombre: " + nombreCompleto.charAt(0));
        System.out.println("charAt(7) apellido: " + nombreCompleto.charAt(7));

        // substring(inicio, fin): fin exclusivo
        nombre = nombreCompleto.substring(0, 6);
        apellido = nombreCompleto.substring(7);
        System.out.println("substring nombre: " + nombre);
        System.out.println("substring apellido: " + apellido);
        System.out.println("Programacion substring(0, 7): " + texto.substring(0, 7));
        System.out.println("Programacion substring(7):    " + texto.substring(7));

        // indexOf devuelve -1 si no encuentra; contains devuelve boolean
        System.out.println("indexOf('a'): " + texto.indexOf('a'));
        System.out.println("indexOf(\\"gram\\"): " + texto.indexOf("gram"));
        System.out.println("contains(\\"ramac\\"): " + texto.contains("ramac"));

        // trim y replace devuelven un String nuevo
        System.out.println("trim: [" + sucio.trim() + "]");
        System.out.println("replace: " + sucio.trim().replace("Java", "Python"));

        System.out.println("startsWith(\\"Prog\\"): " + texto.startsWith("Prog"));
        System.out.println("endsWith(\\"cion\\"): " + texto.endsWith("cion"));

        // equals distingue mayusculas; equalsIgnoreCase no
        System.out.println("equals: " + a.equals(b));
        System.out.println("equalsIgnoreCase: " + a.equalsIgnoreCase(b));

        // compareTo: <0 si this va antes, 0 si iguales, >0 si this va despues
        orden = x.compareTo(y);
        System.out.println("compareTo(\\"casa\\", \\"caso\\"): " + orden);
        if (orden < 0) {
            System.out.println("\\"casa\\" va antes que \\"caso\\"");
        } else if (orden > 0) {
            System.out.println("\\"casa\\" va despues que \\"caso\\"");
        } else {
            System.out.println("Son iguales en orden");
        }
        System.out.println("compareToIgnoreCase(\\"Java\\", \\"java\\"): " + a.compareToIgnoreCase(b));

        // indexOf + Scanner: partir nombre y apellido por el primer espacio
        System.out.print("Introduce tu nombre completo --> ");
        leido = teclado.nextLine();
        posicion = leido.indexOf(' ');
        if (posicion >= 0) {
            System.out.println("Nombre: " + leido.substring(0, posicion));
            System.out.println("Apellido: " + leido.substring(posicion + 1));
        } else {
            System.out.println("Sin espacio; cadena completa: " + leido);
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 String Builder",
                },
                {
                    kind: "code",
                    archivo: "U03_StringBuilder.java",
                    codigo: `public class U03_StringBuilder {

    public static void main(String[] args) {
        StringBuilder constructor;
        StringBuilder editable;
        StringBuilder enBucle;
        String conMas;
        int numero;

        constructor = new StringBuilder();
        editable = new StringBuilder("Hola mundo");
        enBucle = new StringBuilder();
        conMas = "";

        constructor.append("Hola").append(' ').append("mundo").append('!');
        System.out.println("StringBuilder: " + constructor);

        editable.insert(4, " bello");
        editable.delete(4, 10);
        editable.setCharAt(0, 'h');
        editable.replace(5, 10, "Java");
        editable.deleteCharAt(editable.length() - 1);
        editable.reverse();
        System.out.println("editable final: " + editable);

        for (numero = 1; numero <= 5; numero++) {
            conMas += numero;
            if (numero < 5) {
                conMas += ", ";
            }
        }
        System.out.println("Con += (String): " + conMas);

        enBucle.append("Numeros: ");
        for (numero = 1; numero <= 5; numero++) {
            enBucle.append(numero);
            if (numero < 5) {
                enBucle.append(", ");
            }
        }
        System.out.println("Con StringBuilder: " + enBucle);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Envolventes",
                },
                {
                    kind: "p",
                    texto: "Teoria: envolventes y conversion desde .",
                },
                {
                    kind: "code",
                    archivo: "U04_Envolventes.java",
                    codigo: `import java.util.Scanner;

public class U04_Envolventes {

    public static void main(String[] args) {
        String textoEntero;
        String textoDecimal;
        String cadena;
        int entero;
        int parteEntera;
        int primitivo;
        double decimal;
        double leido;
        Integer envolvente;
        Integer otro;
        Integer caja;
        Scanner teclado;

        textoEntero = "42";
        textoDecimal = "3.14";
        primitivo = 10;
        teclado = new Scanner(System.in);

        entero = Integer.parseInt(textoEntero);
        decimal = Double.parseDouble(textoDecimal);
        envolvente = entero;
        otro = Integer.valueOf("42");
        System.out.println("Entero: " + entero + " Decimal: " + decimal);

        caja = primitivo;
        entero = caja + 5;
        System.out.println("Unboxing: " + entero);
        System.out.println("MAX/MIN: " + Integer.MAX_VALUE + " / " + Integer.MIN_VALUE);
        System.out.println("isDigit: " + Character.isDigit('7'));

        System.out.print("Numero (. o ,): ");
        cadena = teclado.nextLine();
        cadena = cadena.replace(',', '.').trim();
        leido = Double.parseDouble(cadena);
        parteEntera = (int) leido;
        System.out.println("leido=" + leido + " parteEntera=" + parteEntera);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Comparar Strings Equals",
                },
                {
                    kind: "p",
                    texto: "entender por que == no sirve para comparar el contenido de dos\nString y usar equals / equalsIgnoreCase. Poner la constante delante\n(\"XOVE\".equals(texto)) evita un fallo si la variable es null.",
                },
                {
                    kind: "p",
                    texto: "Bloque anterior: . Siguiente: . Relacionado con la practica Galicia tarifas (U2T1). Practica del bloque en ejercicios/pendientes y ejercicios/resueltos, del E41 al E50.",
                },
                {
                    kind: "code",
                    archivo: "U05_CompararStringsEquals.java",
                    codigo: `public class U05_CompararStringsEquals {

    public static void main(String[] args) {
        String literal = "XOVE", otroLiteral = "XOVE", desdeTeclado, vacio = null;

        /*
         * MAL para contenido: == pregunta si son EL MISMO objeto en memoria.
         * Dos literales iguales a veces comparten objeto (pool), y parece que
         * funciona... hasta que el texto viene del Scanner.
         */
        System.out.println("literal == otroLiteral -> " + (literal == otroLiteral));

        // Simulamos un texto leido: new String crea otro objeto
        desdeTeclado = new String("XOVE");
        System.out.println("literal == desdeTeclado -> " + (literal == desdeTeclado));
        System.out.println("literal.equals(desdeTeclado) -> " + literal.equals(desdeTeclado));
        System.out.println("equalsIgnoreCase(\\"xove\\") -> " + literal.equalsIgnoreCase("xove"));

        // Con null, la constante delante no falla
        System.out.println("\\"XOVE\\".equals(null) -> " + "XOVE".equals(vacio));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso strings y envolventes con menu.",
                },
                {
                    kind: "code",
                    archivo: "U06_Repaso.java",
                    codigo: `import java.util.Scanner;

public class U06_Repaso {

    public static void demoInmutabilidad() {
        String base;
        String otra;

        base = "Hola";
        otra = base.concat(" mundo");
        System.out.println("base intacta: " + base + " otra: " + otra);
    }

    public static void demoMetodosString() {
        String texto;

        texto = "Programacion";
        System.out.println("length: " + texto.length());
        System.out.println("substring(0,7): " + texto.substring(0, 7));
        System.out.println("contains("gram"): " + texto.contains("gram"));
    }

    public static void demoStringBuilder() {
        StringBuilder buffer;

        buffer = new StringBuilder();
        buffer.append("a").append("b").append("c");
        System.out.println(buffer.toString());
    }

    public static void demoEnvolventes() {
        int valor;

        valor = Integer.parseInt("25");
        System.out.println("parseInt: " + valor);
    }

    public static void demoEquals() {
        String a;
        String b;

        a = "Java";
        b = new String("Java");
        System.out.println("equals: " + a.equals(b));
        System.out.println("==: " + (a == b));
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Inmutabilidad\\n"
                    + "[2] - Metodos String\\n"
                    + "[3] - StringBuilder\\n"
                    + "[4] - Envolventes parseInt\\n"
                    + "[5] - equals\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoInmutabilidad();
                break;
            case 2:
                demoMetodosString();
                break;
            case 3:
                demoStringBuilder();
                break;
            case 4:
                demoEnvolventes();
                break;
            case 5:
                demoEquals();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Crear y Concatenar Strings",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos String, Juan y Perez, concatenalos con un espacio y muestra Nombre\ncompleto: y Hola, con el resultado.",
                    solucion: `public class E01_CrearYConcatenarStrings_Resuelto {
    public static void main(String[] args) {
        String nombre = "Juan", apellido = "Perez", nombreCompleto;

        nombreCompleto = nombre + " " + apellido;
        System.out.println("Nombre completo: " + nombreCompleto);
        System.out.println("Hola, " + nombreCompleto);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Concat No Modifica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea el String Hola y otro con concat(\" mundo\") sin tocar el original. Muestra los\ndos y comprueba con equals que el original sigue siendo Hola.",
                    solucion: `public class E02_ConcatNoModifica_Resuelto {
    public static void main(String[] args) {
        String original = "Hola", ampliado;
        boolean sigueIgual;

        ampliado = original.concat(" mundo");
        sigueIgual = original.equals("Hola");
        System.out.println("original: " + original);
        System.out.println("ampliado: " + ampliado);
        System.out.println("original sigue siendo Hola: " + sigueIgual);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Concat Sin Asignar",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Llama a concat sobre Agustin sin guardar el resultado y muestra que el nombre no\ncambia. Despues asigna el resultado a la misma variable y vuelve a mostrarlo.",
                    solucion: `public class E03_ConcatSinAsignar_Resuelto {
    public static void main(String[] args) {
        String nombre = "Agustin";

        nombre.concat(" Pina");
        System.out.println("Sin asignar: " + nombre);
        nombre = nombre.concat(" Pina");
        System.out.println("Asignando: " + nombre);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Mas Igual Crea Nuevo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Parte de Daniel, guarda una copia de la referencia y usa += para anadir un espacio\ny Masso. Muestra la variable y la copia para comprobar que el texto original no se ha\nmodificado.",
                    solucion: `public class E04_MasIgualCreaNuevo_Resuelto {
    public static void main(String[] args) {
        String nombre = "Daniel", antiguo = nombre;

        nombre += " Masso";
        System.out.println("nombre: " + nombre);
        System.out.println("antiguo: " + antiguo);
        System.out.println("Son el mismo objeto: " + (nombre == antiguo));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Referencia Misma",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Guarda Java en una variable y copia la referencia en otra. Comprueba con == que\napuntan al mismo objeto, modifica la primera con + y comprueba que la segunda no cambia.",
                    solucion: `public class E05_ReferenciaMisma_Resuelto {
    public static void main(String[] args) {
        String a = "Java", b = a;

        System.out.println("a == b antes: " + (a == b));
        a = a + " 17";
        System.out.println("a: " + a);
        System.out.println("b: " + b);
        System.out.println("a == b despues: " + (a == b));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Literales Pool",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos variables con el literal Ana y compara con == y con equals. Explica en un\ncomentario por que == suele dar true con literales.",
                    solucion: `public class E06_LiteralesPool_Resuelto {
    public static void main(String[] args) {
        String literalA = "Ana", literalB = "Ana";

        // Los literales iguales comparten objeto en el pool de Strings
        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA.equals(literalB): " + literalA.equals(literalB));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 New String Distinto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea Ana como literal y otro String con new String(\"Ana\"). Muestra el resultado de\n== y de equals y observa la diferencia.",
                    solucion: `public class E07_NewStringDistinto_Resuelto {
    public static void main(String[] args) {
        String literal = "Ana", conNew = new String("Ana");

        System.out.println("literal == conNew: " + (literal == conNew));
        System.out.println("literal.equals(conNew): " + literal.equals(conNew));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Reasignar Variable",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara un String con Lunes, copia la referencia, reasigna la variable original a\nMartes y muestra las dos. Aclara en un comentario que cambia la referencia, no el objeto.",
                    solucion: `public class E08_ReasignarVariable_Resuelto {
    public static void main(String[] args) {
        String dia = "Lunes", copia = dia;

        dia = "Martes";
        // Cambia la referencia de dia; el objeto Lunes no se modifica
        System.out.println("dia: " + dia);
        System.out.println("copia: " + copia);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Metodos No Mutan",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Aplica toUpperCase y trim a '  hola  ' sin guardar el resultado y muestra que el\noriginal no cambia. Repite guardando el resultado en otra variable.",
                    solucion: `public class E09_MetodosNoMutan_Resuelto {
    public static void main(String[] args) {
        String texto = "  hola  ", mayusculas, limpio;

        texto.toUpperCase();
        texto.trim();
        System.out.println("original: [" + texto + "]");
        mayusculas = texto.toUpperCase();
        limpio = texto.trim();
        System.out.println("mayusculas: [" + mayusculas + "]");
        System.out.println("limpio: [" + limpio + "]");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Inmutabilidad en Metodo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe el metodo anadirSigno(String) que anade ! al texto recibido y lo devuelve.\nLlamalo sin guardar el resultado y comprueba que la variable de main no cambia. Despues\nasignalo y vuelve a mostrarla.",
                    solucion: `public class E10_InmutabilidadEnMetodo_Resuelto {
    public static String anadirSigno(String texto) {
        texto = texto + "!";
        return texto;
    }

    public static void main(String[] args) {
        String palabra = "Hola";

        anadirSigno(palabra);
        System.out.println("Sin asignar: " + palabra);
        palabra = anadirSigno(palabra);
        System.out.println("Asignando: " + palabra);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT4 · Colecciones",
            nivel: "Intermedio",
            slug: "arrays",
            orden: 11,
            titulo: "Arrays",
            resumen: "Clase introductoria a los arrays de una dimension.",
            lecturaMin: 31,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Arrays",
                },
                {
                    kind: "p",
                    texto: "Clase introductoria a los arrays de una dimension.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos (E01–E32). Teoria en orden: U01–U03 (base 1D), U04–U07 (copiar, sumar, insertar, extremos), U08–U10 (bidimensionales, recorridos, burbuja).",
                },
                {
                    kind: "code",
                    archivo: "U01_Arrays.java",
                    codigo: `public class U01_Arrays {

    public static void main(String[] args) {

        /*
         * Sintaxis para declarar / crear un array primitivo
         * de (en este caso) numeros enteros.
         *
         * Posiciones    => [0][1][2][3][4][5]
         * Valores       => [ ][ ][ ][ ][ ][ ]
         */
        int[] arrayNumerosEnteros = new int[6];

        /*
         * Para introducir datos en un array primitivo tenemos
         * que indicar en que posicion y que valor queremos
         * introducir ahi.
         *
         * Posiciones    => [0][1][2][3][4][5]
         * Valores       => [2][4][6][8][1][3]
         */
        arrayNumerosEnteros[0] = 2;
        arrayNumerosEnteros[1] = 4;
        arrayNumerosEnteros[2] = 6;
        arrayNumerosEnteros[3] = 8;
        arrayNumerosEnteros[4] = 1;
        arrayNumerosEnteros[5] = 3;

        /*
         * Para leer o imprimir los datos el proceso es similar:
         * indico el nombre del array y la posicion del dato.
         */
        System.out.println("En la posicion cero esta el numero: " + arrayNumerosEnteros[0]);

        /*
         * Tambien podemos copiar un valor del array en una variable,
         * indicando el nombre del array y la posicion.
         */
        int copiaValor = arrayNumerosEnteros[1];
        System.out.println("En la posicion uno esta el numero: " + copiaValor);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Arrays Bucles",
                },
                {
                    kind: "p",
                    texto: "Menu interactivo para crear y gestionar un array con bucles.",
                },
                {
                    kind: "code",
                    archivo: "U02_ArraysBucles.java",
                    codigo: `import java.util.Scanner;

public class U02_ArraysBucles {

    static void main() {
        Scanner teclado = new Scanner(System.in);
        int opcion, tamano;
        int[] arrayNumeros;

        do {
            imprimirMenu();

            System.out.println("¡Dime la opción del menú!");
            opcion = teclado.nextInt();

            switch (opcion) {
            case 1:
                System.out.println("¡Dime el tamaño del array!");
                tamano = teclado.nextInt();

                arrayNumeros = new int[tamano];
                break;
            case 2:
                break;
            case 3:
                break;
            case 4:
                System.out.println("¡Gracias por usar el programa! Hasta luego.");
                break;
            default:
                System.out.println("¡Error! Introduce una opción valida.");
                break;
            }

        } while (opcion != 4);
    }

    static void imprimirMenu() {
        System.out.println("" +
                "¡MENÚ DE OPCIONES! \\n" +
                "[1] - Crear un nuevo array. \\n" +
                "[2] - Llenar el array con números. \\n" +
                "[3] - Imprimir todos los valores del array. \\n" +
                "[4] - Salir del programa.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Arrays Literales y Length",
                },
                {
                    kind: "p",
                    texto: "Arrays 1D con valores iniciales, propiedad length y recorrido con for.",
                },
                {
                    kind: "code",
                    archivo: "U03_ArraysLiteralesYLength.java",
                    codigo: `public class U03_ArraysLiteralesYLength {

    public static void main(String[] args) {

        /*
         * Si ya conocemos los datos, podemos declarar y rellenar en una sola linea.
         *
         * Posiciones    => [0][1][2][3]
         * Valores       => [10][20][30][40]
         */
        int[] notas = { 10, 20, 30, 40 };

        /*
         * length devuelve cuantas posiciones tiene el array (no el ultimo indice).
         * En notas, length es 4 e indices validos: 0, 1, 2, 3.
         */
        System.out.println("El array notas tiene " + notas.length + " elementos.");

        /*
         * Recorrido habitual con for: de 0 hasta length - 1.
         */
        System.out.print("Contenido de notas: ");
        for (int posicion = 0; posicion < notas.length; posicion++) {
            System.out.print(notas[posicion] + " ");
        }
        System.out.println();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Copiar Arrays",
                },
                {
                    kind: "p",
                    texto: "copiar un array en otro independiente (mismo tamano y valores)\ny entender por que destino = origen no duplica el array.",
                },
                {
                    kind: "p",
                    texto: "Practica en E13_ArrayCopiarFusionar.",
                },
                {
                    kind: "code",
                    archivo: "U04_CopiarArrays.java",
                    codigo: `public class U04_CopiarArrays {

    public static void main(String[] args) {
        int[] origen = { 10, 20, 30, 40 }, malCopia, buenaCopia;
        int indice;

        /*
         * MAL: esto no crea un array nuevo.
         * origen y malCopia apuntan al MISMO sitio en memoria.
         * Si cambias uno, "cambia" el otro.
         *
         * origen     => [10][20][30][40]
         * malCopia   => (misma caja)
         */
        malCopia = origen;
        malCopia[0] = 99;
        System.out.println("Tras malCopia[0]=99, origen[0] vale: " + origen[0]);

        // Restauramos el ejemplo
        origen[0] = 10;

        /*
         * BIEN: creamos un array nuevo del mismo tamano
         * y copiamos posicion a posicion.
         *
         * origen     => [10][20][30][40]
         * buenaCopia => [10][20][30][40]   (otra caja)
         */
        buenaCopia = new int[origen.length];
        for (indice = 0; indice < origen.length; indice++) {
            buenaCopia[indice] = origen[indice];
        }

        buenaCopia[0] = 77;
        System.out.println("buenaCopia[0] = " + buenaCopia[0]
                + " | origen[0] sigue = " + origen[0]);

        /*
         * Fusionar (poner uno detras del otro) es otro paso:
         * el resultado mide origen.length + otro.length.
         * Practica en E13_ArrayCopiarFusionar.
         */
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Sumar Arrays",
                },
                {
                    kind: "p",
                    texto: "Operaciones con dos arrays: suma posicion a posicion, unir, totales e interna.",
                },
                {
                    kind: "code",
                    archivo: "U05_SumarArrays.java",
                    codigo: `import java.util.Scanner;

public class U05_SumarArrays {

    public static void imprimir(int[] datos) {
        int indice;

        for (indice = 0; indice < datos.length; indice++) {
            System.out.print(datos[indice] + " ");
        }
        System.out.println();
    }

    public static int[] sumarPosicion(int[] a, int[] b) {
        int[] resultado;
        int indice;

        resultado = new int[a.length];
        for (indice = 0; indice < a.length; indice++) {
            resultado[indice] = a[indice] + b[indice];
        }
        return resultado;
    }

    public static int[] unir(int[] a, int[] b) {
        int[] resultado;
        int indice;
        int destino;

        resultado = new int[a.length + b.length];
        destino = 0;
        for (indice = 0; indice < a.length; indice++) {
            resultado[destino] = a[indice];
            destino++;
        }
        for (indice = 0; indice < b.length; indice++) {
            resultado[destino] = b[indice];
            destino++;
        }
        return resultado;
    }

    public static int sumaTotal(int[] datos) {
        int total;
        int indice;

        total = 0;
        for (indice = 0; indice < datos.length; indice++) {
            total += datos[indice];
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        int[] arrayA;
        int[] arrayB;
        int[] resultado;
        int totalA;
        int totalB;

        teclado = new Scanner(System.in);
        arrayA = new int[] { 1, 2, 3, 4, 5 };
        arrayB = new int[] { 10, 20, 30, 40, 50 };

        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Suma posicion a posicion\\n"
                    + "[2] - Unir A y B\\n"
                    + "[3] - Total A + total B\\n"
                    + "[4] - Suma interna de un array\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                resultado = sumarPosicion(arrayA, arrayB);
                System.out.print("Suma A+B: ");
                imprimir(resultado);
                break;
            case 2:
                resultado = unir(arrayA, arrayB);
                System.out.print("Unido: ");
                imprimir(resultado);
                break;
            case 3:
                totalA = sumaTotal(arrayA);
                totalB = sumaTotal(arrayB);
                System.out.println("totalA=" + totalA + " totalB=" + totalB + " suma=" + (totalA + totalB));
                break;
            case 4:
                System.out.println("Suma arrayA=" + sumaTotal(arrayA));
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Insertar Array en Otro",
                },
                {
                    kind: "p",
                    texto: "copiar un array pequeno dentro de uno mas grande a partir\nde una posicion de inicio, sin salirse y dejando el resto del destino intacto.",
                },
                {
                    kind: "p",
                    texto: "Practica en E31_ArrayInsertarEnDestino.",
                },
                {
                    kind: "code",
                    archivo: "U06_InsertarArrayEnOtro.java",
                    codigo: `public class U06_InsertarArrayEnOtro {

    public static void main(String[] args) {
        int[] destino;
        int inicio;
        destino = { 0, 0, 0, 0, 0, 0, 0, 0 }, origen = { 7, 8, 9 };
        inicio = 2, indice;

        /*
         * destino (antes) => [0][0][0][0][0][0][0][0]
         * origen          => [7][8][9]
         * inicio = 2
         *
         * destino (despues) => [0][0][7][8][9][0][0][0]
         *
         * En el destino, la casilla inicio + i recibe origen[i].
         * El resto no se toca.
         */
        if (inicio >= 0 && inicio + origen.length <= destino.length) {
            for (indice = 0; indice < origen.length; indice++) {
                destino[inicio + indice] = origen[indice];
            }
        } else {
            System.out.println("No cabe: no se escribe nada.");
        }

        System.out.print("Destino: ");
        for (indice = 0; indice < destino.length; indice++) {
            System.out.print(destino[indice] + " ");
        }
        System.out.println();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Indices Extremos",
                },
                {
                    kind: "p",
                    texto: "localizar la primera posicion del minimo y la ultima del\nmaximo, y calcular una media saltando esas dos posiciones (estilo U2A9).",
                },
                {
                    kind: "p",
                    texto: "Practica en E32_ArrayPrimeraMinUltimaMax y en la practica Galicia CIFP JudgesScore (U2A9).",
                },
                {
                    kind: "code",
                    archivo: "U07_IndicesExtremos.java",
                    codigo: `public class U07_IndicesExtremos {

    public static void main(String[] args) {
        int[] notas = { 8, 6, 9, 7, 10 };
        int indiceMin, indiceMax, indice, total;
        double media;

        /*
         * Primera nota mas baja: comparamos con <
         * (si hay empate, nos quedamos con la primera).
         *
         * notas => [8][6][9][7][10]
         *               ^
         *            indice 1
         */
        indiceMin = 0;
        for (indice = 1; indice < notas.length; indice++) {
            if (notas[indice] < notas[indiceMin]) {
                indiceMin = indice;
            }
        }

        /*
         * Ultima nota mas alta: comparamos con >=
         * (si hay empate, avanzamos y nos quedamos con la ultima).
         *
         * notas => [8][6][9][7][10]
         *                         ^
         *                      indice 4
         */
        indiceMax = 0;
        for (indice = 1; indice < notas.length; indice++) {
            if (notas[indice] >= notas[indiceMax]) {
                indiceMax = indice;
            }
        }

        /*
         * Media sin esas dos posiciones (aunque el valor se repita).
         * Aqui: sin 6 y sin 10 -> (8+9+7)/3 = 8.0
         */
        total = 0;
        for (indice = 0; indice < notas.length; indice++) {
            if (indice != indiceMin && indice != indiceMax) {
                total = total + notas[indice];
            }
        }
        media = (double) total / (notas.length - 2);

        System.out.println("Primera minima en posicion: " + indiceMin
                + " (valor " + notas[indiceMin] + ")");
        System.out.println("Ultima maxima en posicion: " + indiceMax
                + " (valor " + notas[indiceMax] + ")");
        System.out.println("Media sin extremos: " + media);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U08 Arrays Bidimensionales",
                },
                {
                    kind: "p",
                    texto: "Arrays bidimensionales: declaracion, asignacion y lectura de valores.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, del E16 al E21.",
                },
                {
                    kind: "code",
                    archivo: "U08_ArraysBidimensionales.java",
                    codigo: `public class U08_ArraysBidimensionales {

    public static void main(String[] args) {

        /*
         * Sintaxis: tipo[][] nombre = new tipo[filas][columnas];
         *
         *        col0  col1  col2
         * fil0 [  ][  ][  ]
         * fil1 [  ][  ][  ]
         */
        int[][] matriz = new int[2][3];

        /*
         * Asignar valores: matriz[fila][columna] = valor;
         *
         *        col0  col1  col2
         * fil0 [ 1 ][ 2 ][ 3 ]
         * fil1 [ 4 ][ 5 ][ 6 ]
         */
        matriz[0][0] = 1;
        matriz[0][1] = 2;
        matriz[0][2] = 3;
        matriz[1][0] = 4;
        matriz[1][1] = 5;
        matriz[1][2] = 6;

        System.out.println("Valor en fila 1, columna 2: " + matriz[1][2]);

        /*
         * Crear matriz 2D con valores iniciales (como el array 1D con llaves).
         *
         *        col0  col1  col2
         * fil0 [ 0 ][ 1 ][ 0 ]
         * fil1 [ 1 ][ 0 ][ 1 ]
         * fil2 [ 0 ][ 1 ][ 0 ]
         */
        int[][] tablero = {
                { 0, 1, 0 },
                { 1, 0, 1 },
                { 0, 1, 0 }
        };

        /*
         * En 2D: length = numero de filas; matriz[fila].length = columnas de esa fila.
         */
        System.out.println("Tablero: " + tablero.length + " filas y "
                + tablero[0].length + " columnas.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U09 Recorridos Arrays",
                },
                {
                    kind: "p",
                    texto: "Recorridos de arrays con bucles anidados (2D) y for-each (1D).",
                },
                {
                    kind: "code",
                    archivo: "U09_RecorridosArrays.java",
                    codigo: `public class U09_RecorridosArrays {

    public static void main(String[] args) {

        int[] notas = { 10, 20, 30, 40 };

        int[][] tablero = {
                { 0, 1, 0 },
                { 1, 0, 1 },
                { 0, 1, 0 }
        };

        /*
         * Recorrer matriz 2D con bucles anidados.
         */
        System.out.println("Tablero completo:");
        for (int fila = 0; fila < tablero.length; fila++) {
            for (int columna = 0; columna < tablero[fila].length; columna++) {
                System.out.print(tablero[fila][columna] + " ");
            }
            System.out.println();
        }

        /*
         * for-each en 1D: recorre cada elemento sin usar el indice.
         */
        System.out.print("Notas con for-each: ");
        for (int nota : notas) {
            System.out.print(nota + " ");
        }
        System.out.println();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U10 Array Burbuja",
                },
                {
                    kind: "p",
                    texto: "recorrer el array varias veces intercambiando pares\nadyacentes desordenados hasta dejarlo ascendente. Practica en\nejercicios/pendientes y ejercicios/resueltos, el E12\n(E12_ArrayOrdenarBurbuja).",
                },
                {
                    kind: "code",
                    archivo: "U10_ArrayBurbuja.java",
                    codigo: `import java.util.Random;

public class U10_ArrayBurbuja {

    public static void main(String[] args) {
        int[] arrayNumeros = rellenarArray(new int[10]);

        /*
         * Ejemplo mental:
         * Posiciones => [0][1][2][3][4][5]
         * Valores    => [9][3][1][7][2][5]
         */
        for (int turno = 0; turno < arrayNumeros.length; turno++) {
            for (int posicion = 0; posicion < arrayNumeros.length - 1; posicion++) {
                if (arrayNumeros[posicion] > arrayNumeros[posicion + 1]) {
                    int auxiliar = arrayNumeros[posicion];
                    arrayNumeros[posicion] = arrayNumeros[posicion + 1];
                    arrayNumeros[posicion + 1] = auxiliar;
                }
            }
        }

        imprimirArray(arrayNumeros);
    }

    public static void imprimirArray(int[] arrayNumeros) {
        System.out.println("Array ordenado:");
        for (int posicion = 0; posicion < arrayNumeros.length; posicion++) {
            System.out.print("[" + arrayNumeros[posicion] + "]");
        }
        System.out.println();
    }

    public static int[] rellenarArray(int[] arrayNumeros) {
        Random generador = new Random();
        for (int posicion = 0; posicion < arrayNumeros.length; posicion++) {
            arrayNumeros[posicion] = generador.nextInt(21);
        }
        return arrayNumeros;
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U11 Buscar y Contar",
                },
                {
                    kind: "p",
                    texto: "buscar la primera aparicion de un valor y contar cuantas\nveces aparece en un array (patrones de U2A8).",
                },
                {
                    kind: "code",
                    archivo: "U11_BuscarYContar.java",
                    codigo: `public class U11_BuscarYContar {

    public static void main(String[] args) {
        int[] datos = { 3, 7, 3, 9, 3, 1 };
        int buscado, primera, cuenta, posicion;

        buscado = 3;
        primera = -1;
        cuenta = 0;

        for (posicion = 0; posicion < datos.length; posicion++) {
            if (datos[posicion] == buscado) {
                if (primera < 0) {
                    primera = posicion;
                }
                cuenta++;
            }
        }

        System.out.println("Primera posicion de " + buscado + ": " + primera);
        System.out.println("Cuantas veces: " + cuenta);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U12 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso arrays 1D/2D y bucles con menu.",
                },
                {
                    kind: "code",
                    archivo: "U12_Repaso.java",
                    codigo: `import java.util.Scanner;

public class U12_Repaso {

    public static void demoUnoD() {
        int[] notas;
        int indice;

        notas = new int[] { 4, 7, 9, 6 };
        notas[0] = 5;
        for (indice = 0; indice < notas.length; indice++) {
            System.out.println("notas[" + indice + "]=" + notas[indice]);
        }
    }

    public static void demoDosD() {
        int[][] tablero;
        int fila;
        int columna;

        tablero = new int[2][3];
        tablero[0][0] = 1;
        tablero[1][2] = 9;
        for (fila = 0; fila < tablero.length; fila++) {
            for (columna = 0; columna < tablero[fila].length; columna++) {
                System.out.print(tablero[fila][columna] + " ");
            }
            System.out.println();
        }
    }

    public static void demoWhile() {
        int numero;

        numero = 0;
        while (numero <= 3) {
            System.out.println("while: " + numero);
            numero++;
        }
    }

    public static void demoForSuma() {
        int[] datos;
        int indice;
        int suma;

        datos = new int[] { 2, 4, 6 };
        suma = 0;
        for (indice = 0; indice < datos.length; indice++) {
            suma += datos[indice];
        }
        System.out.println("suma=" + suma);
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Array 1D\\n"
                    + "[2] - Array 2D\\n"
                    + "[3] - While 0..3\\n"
                    + "[4] - For suma 1D\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoUnoD();
                break;
            case 2:
                demoDosD();
                break;
            case 3:
                demoWhile();
                break;
            case 4:
                demoForSuma();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Intro 1",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 1 de arrays.",
                    solucion: `public class E01_Intro1_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 1, 2, 3 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Intro 2",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 2 de arrays.",
                    solucion: `public class E02_Intro2_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 2, 3, 4 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Intro 3",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 3 de arrays.",
                    solucion: `public class E03_Intro3_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 3, 4, 5 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Intro 4",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 4 de arrays.",
                    solucion: `public class E04_Intro4_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 4, 5, 6 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Intro 5",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 5 de arrays.",
                    solucion: `public class E05_Intro5_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 5, 6, 7 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Intro 6",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 6 de arrays.",
                    solucion: `public class E06_Intro6_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 6, 7, 8 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Intro 7",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 7 de arrays.",
                    solucion: `public class E07_Intro7_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 7, 8, 9 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Intro 8",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 8 de arrays.",
                    solucion: `public class E08_Intro8_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 8, 9, 10 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Intro 9",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Intro: practica 9 de arrays.",
                    solucion: `public class E09_Intro9_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 9, 10, 11 };
        System.out.println("longitud=" + datos.length + " primero=" + datos[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E100 Burbuja 10",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Bloque Burbuja: practica 10 de arrays.",
                    solucion: `public class E100_Burbuja10_Resuelto {
    public static void main(String[] args) {
        int[] datos = { 5, 1, 4, 2 };
        for (int pasada = 0; pasada < datos.length - 1; pasada++) {
            for (int indice = 0; indice < datos.length - 1 - pasada; indice++) {
                if (datos[indice] > datos[indice + 1]) {
                    int aux = datos[indice];
                    datos[indice] = datos[indice + 1];
                    datos[indice + 1] = aux;
                }
            }
        }
        System.out.println(java.util.Arrays.toString(datos));
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT4 · Colecciones",
            nivel: "Intermedio",
            slug: "arraylist-y-mapas",
            orden: 12,
            titulo: "ArrayList y mapas",
            resumen: "Clase introductoria a : listas dinamicas que crecen y se reducen en ejecucion.",
            lecturaMin: 29,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Array List",
                },
                {
                    kind: "p",
                    texto: "Clase introductoria a : listas dinamicas que crecen y se reducen en ejecucion.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, del E01 al E10.",
                },
                {
                    kind: "code",
                    archivo: "U01_ArrayList.java",
                    codigo: `import java.util.ArrayList;

public class U01_ArrayList {

	public static void main(String[] args) {

		/*
		 * A diferencia de un array, ArrayList no tiene tamano fijo.
		 * Sintaxis: ArrayList<Tipo> nombre = new ArrayList<>();
		 *
		 * Indice    => [0][1][2]...
		 * Valores   => (vacia al crear)
		 */
		ArrayList<Integer> numeros = new ArrayList<>();

		/*
		 * add(valor) anade al final de la lista.
		 *
		 * Indice    => [0][1][2]
		 * Valores   => [10][20][30]
		 */
		numeros.add(10);
		numeros.add(20);
		numeros.add(30);

		/*
		 * size() devuelve cuantos elementos hay (no el ultimo indice).
		 * get(indice) lee el valor de una posicion, igual que en un array.
		 */
		System.out.println("Tamano: " + numeros.size());
		System.out.println("Primer elemento: " + numeros.get(0));

		/*
		 * set(indice, valor) sustituye el dato que habia en esa posicion.
		 *
		 * Antes     => [10][20][30]
		 * Despues   => [10][99][30]
		 */
		numeros.set(1, 99);
		System.out.println("Tras set(1, 99): " + numeros);

		/*
		 * Recorrido con for-each: recorre cada elemento sin usar el indice.
		 */
		System.out.println("Recorrido for-each:");
		for (int n : numeros) {
			System.out.println("Valor: " + n);
		}
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Array List Operaciones",
                },
                {
                    kind: "p",
                    texto: "Operaciones habituales sobre : insertar, eliminar y comprobar contenido.",
                },
                {
                    kind: "code",
                    archivo: "U02_ArrayListOperaciones.java",
                    codigo: `import java.util.ArrayList;

public class U02_ArrayListOperaciones {

	public static void main(String[] args) {

		ArrayList<String> nombres = new ArrayList<>();
		nombres.add("Ana");
		nombres.add("Luis");
		nombres.add("Marta");

		/*
		 * add(indice, valor) inserta en una posicion concreta.
		 * Los elementos a partir de ese indice se desplazan a la derecha.
		 *
		 * Antes     => [Ana][Luis][Marta]
		 * Despues   => [Ana][Pedro][Luis][Marta]
		 */
		nombres.add(1, "Pedro");
		System.out.println("Tras insertar en posicion 1: " + nombres);

		/*
		 * contains(valor) indica si ese dato esta en la lista.
		 * isEmpty() indica si la lista no tiene elementos.
		 */
		System.out.println("Contiene a Luis? " + nombres.contains("Luis"));
		System.out.println("Esta vacia? " + nombres.isEmpty());

		/*
		 * remove(indice) elimina por posicion.
		 *
		 * Antes     => [Ana][Pedro][Luis][Marta]
		 * Despues   => [Ana][Pedro][Marta]   (se elimina Luis en indice 2)
		 */
		nombres.remove(2);
		System.out.println("Tras remove(2): " + nombres);

		/*
		 * remove(valor) elimina la primera coincidencia por valor.
		 */
		nombres.remove("Pedro");
		System.out.println("Tras remove(\\"Pedro\\"): " + nombres);

		/*
		 * clear() vacia toda la lista.
		 */
		nombres.clear();
		System.out.println("Tamano tras clear(): " + nombres.size());
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Array List Recorridos",
                },
                {
                    kind: "p",
                    texto: "Recorridos de con indice y busqueda del mayor valor.",
                },
                {
                    kind: "code",
                    archivo: "U03_ArrayListRecorridos.java",
                    codigo: `import java.util.ArrayList;

public class U03_ArrayListRecorridos {

	public static void main(String[] args) {

		ArrayList<Integer> numeros = new ArrayList<>();
		numeros.add(14);
		numeros.add(7);
		numeros.add(23);
		numeros.add(5);

		/*
		 * Recorrido con for clasico: de 0 hasta size() - 1.
		 * Util cuando necesitamos el indice o modificar mientras recorremos.
		 */
		System.out.println("Recorrido con indice:");
		for (int posicion = 0; posicion < numeros.size(); posicion++) {
			System.out.println("Posicion " + posicion + " -> " + numeros.get(posicion));
		}

		/*
		 * Buscar el mayor recorriendo la lista.
		 * Empezamos asumiendo que el primero es el mayor y vamos comparando.
		 */
		int mayor = numeros.get(0);
		for (int posicion = 1; posicion < numeros.size(); posicion++) {
			if (numeros.get(posicion) > mayor) {
				mayor = numeros.get(posicion);
			}
		}
		System.out.println("Mayor valor: " + mayor);

		/*
		 * Crear una segunda lista solo con los valores mayores que un umbral.
		 * Patron habitual: lista original + lista filtrada nueva.
		 */
		ArrayList<Integer> mayoresQueDiez = new ArrayList<>();
		for (int n : numeros) {
			if (n > 10) {
				mayoresQueDiez.add(n);
			}
		}
		System.out.println("Mayores que 10: " + mayoresQueDiez);
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Array List Coches",
                },
                {
                    kind: "p",
                    texto: "aplicado a un stock de coches de concesionario. Cada elemento de la lista es un objeto .",
                },
                {
                    kind: "code",
                    archivo: "U04_ArrayListCoches.java",
                    codigo: `import java.util.ArrayList;

public class U04_ArrayListCoches {

	/**
	 * Representa un coche del stock: marca, modelo y precio de venta.
	 */
	static class Coche {

		private final String marca;
		private final String modelo;
		private double precio;

		public Coche(String marca, String modelo, double precio) {
			this.marca = marca;
			this.modelo = modelo;
			this.precio = precio;
		}

		public String getMarca() {
			return marca;
		}

		public String getModelo() {
			return modelo;
		}

		public double getPrecio() {
			return precio;
		}

		public void setPrecio(double precio) {
			this.precio = precio;
		}

		@Override
		public String toString() {
			return marca + " " + modelo + " - " + precio + " EUR";
		}
	}

	public static void main(String[] args) {

		/*
		 * ArrayList puede guardar objetos, no solo numeros o textos sueltos.
		 * Aqui cada posicion de la lista es un Coche completo del concesionario.
		 *
		 * Indice    => [0][1][2]...
		 * Valores   => Coche, Coche, Coche...
		 */
		ArrayList<Coche> stock = new ArrayList<>();

		/*
		 * Entrada de vehiculos al stock con add(coche).
		 */
		stock.add(new Coche("Seat", "Ibiza", 14500));
		stock.add(new Coche("Toyota", "Corolla", 24900));
		stock.add(new Coche("Renault", "Clio", 13200));
		stock.add(new Coche("Seat", "Leon", 22800));

		System.out.println("Coches en stock: " + stock.size());
		System.out.println("Primer coche (indice 0): " + stock.get(0));

		/*
		 * Recorrer el stock e imprimir la ficha de cada vehiculo.
		 */
		System.out.println("\\nInventario del concesionario");
		for (Coche coche : stock) {
			System.out.println(coche);
		}

		/*
		 * Acceder a un coche concreto por indice y modificar su precio (rebaja).
		 *
		 * Antes     => Seat Leon - 22800 EUR
		 * Despues   => Seat Leon - 21500 EUR
		 */
		Coche leon = stock.get(3);
		leon.setPrecio(21500);
		System.out.println("\\nTras rebaja del Leon: " + leon);
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Array List Concesionario",
                },
                {
                    kind: "p",
                    texto: "Ejercicio de teoria real: gestionar un concesionario con . Buscar, filtrar, vender y contar coches en el stock.",
                },
                {
                    kind: "code",
                    archivo: "U05_ArrayListConcesionario.java",
                    codigo: `import java.util.ArrayList;

public class U05_ArrayListConcesionario {

	static class Coche {

		private final String marca;
		private final String modelo;
		private final double precio;

		public Coche(String marca, String modelo, double precio) {
			this.marca = marca;
			this.modelo = modelo;
			this.precio = precio;
		}

		public String getMarca() {
			return marca;
		}

		public String getModelo() {
			return modelo;
		}

		public double getPrecio() {
			return precio;
		}

		@Override
		public String toString() {
			return marca + " " + modelo + " (" + precio + " EUR)";
		}
	}

	public static void main(String[] args) {

		ArrayList<Coche> stock = new ArrayList<>();
		stock.add(new Coche("Seat", "Ibiza", 14500));
		stock.add(new Coche("Toyota", "Corolla", 24900));
		stock.add(new Coche("Renault", "Clio", 13200));
		stock.add(new Coche("Seat", "Leon", 22800));
		stock.add(new Coche("Dacia", "Sandero", 11800));

		/*
		 * Ejercicio 1: encontrar el coche mas caro del stock.
		 */
		Coche masCaro = stock.get(0);
		for (int posicion = 1; posicion < stock.size(); posicion++) {
			if (stock.get(posicion).getPrecio() > masCaro.getPrecio()) {
				masCaro = stock.get(posicion);
			}
		}
		System.out.println("Coche mas caro: " + masCaro);

		/*
		 * Ejercicio 2: listar coches con precio inferior a 20 000 EUR.
		 * Creamos una segunda lista con el resultado filtrado.
		 */
		ArrayList<Coche> economicos = new ArrayList<>();
		for (Coche coche : stock) {
			if (coche.getPrecio() < 20000) {
				economicos.add(coche);
			}
		}
		System.out.println("\\nCoches por debajo de 20 000 EUR:");
		for (Coche coche : economicos) {
			System.out.println(" - " + coche);
		}

		/*
		 * Ejercicio 3: contar cuantos Seat hay en el stock.
		 */
		int contadorSeat = 0;
		for (Coche coche : stock) {
			if (coche.getMarca().equals("Seat")) {
				contadorSeat++;
			}
		}
		System.out.println("\\nNumero de Seat en stock: " + contadorSeat);

		/*
		 * Ejercicio 4: vender un coche (eliminarlo del stock).
		 * Buscamos el indice del Renault Clio y lo quitamos con remove(indice).
		 *
		 * Antes     => 5 coches
		 * Despues   => 4 coches (sin el Clio)
		 */
		int indiceVendido = -1;
		for (int posicion = 0; posicion < stock.size(); posicion++) {
			Coche coche = stock.get(posicion);
			if (coche.getMarca().equals("Renault") && coche.getModelo().equals("Clio")) {
				indiceVendido = posicion;
				break;
			}
		}
		if (indiceVendido != -1) {
			System.out.println("\\nVendido: " + stock.get(indiceVendido));
			stock.remove(indiceVendido);
		}
		System.out.println("Coches restantes: " + stock.size());

		/*
		 * Ejercicio 5: mostrar el inventario final.
		 */
		System.out.println("\\nStock final");
		for (Coche coche : stock) {
			System.out.println(coche);
		}
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Mapas",
                },
                {
                    kind: "p",
                    texto: "Clase introductoria a los mapas (): pares clave -> valor.",
                },
                {
                    kind: "code",
                    archivo: "U06_Mapas.java",
                    codigo: `import java.util.HashMap;

public class U06_Mapas {

	public static void main(String[] args) {

		/*
		 * Un mapa guarda pares clave -> valor.
		 * La clave identifica el dato; no hay indices numericos como en ArrayList.
		 *
		 * Sintaxis: HashMap<TipoClave, TipoValor> nombre = new HashMap<>();
		 */
		HashMap<String, Integer> edades = new HashMap<>();

		/*
		 * put(clave, valor) inserta un par nuevo.
		 *
		 * Clave     =>  Ana    Luis   Marta
		 * Valor     =>  20     22     19
		 */
		edades.put("Ana", 20);
		edades.put("Luis", 22);
		edades.put("Marta", 19);

		/*
		 * get(clave) devuelve el valor asociado a esa clave.
		 * Si la clave no existe, devuelve null.
		 */
		System.out.println("Edad de Luis: " + edades.get("Luis"));

		/*
		 * containsKey(clave) comprueba si la clave esta registrada.
		 */
		System.out.println("Existe Pedro? " + edades.containsKey("Pedro"));

		/*
		 * size() cuenta cuantos pares hay en el mapa.
		 */
		System.out.println("Numero de personas: " + edades.size());
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Mapas Operaciones y Recorridos",
                },
                {
                    kind: "p",
                    texto: "Operaciones y recorridos de : actualizar, eliminar y recorrer pares clave-valor.",
                },
                {
                    kind: "code",
                    archivo: "U07_MapasOperacionesYRecorridos.java",
                    codigo: `import java.util.HashMap;
import java.util.Map;

public class U07_MapasOperacionesYRecorridos {

	public static void main(String[] args) {

		HashMap<String, Double> notas = new HashMap<>();
		notas.put("Ana", 7.5);
		notas.put("Luis", 4.0);
		notas.put("Marta", 8.5);

		/*
		 * put sobre una clave que ya existe sustituye el valor anterior.
		 *
		 * Antes     => Luis -> 4.0
		 * Despues   => Luis -> 6.0
		 */
		notas.put("Luis", 6.0);
		System.out.println("Nota actualizada de Luis: " + notas.get("Luis"));

		/*
		 * remove(clave) elimina el par completo del mapa.
		 */
		notas.remove("Luis");
		System.out.println("Tras eliminar a Luis: " + notas);

		/*
		 * Recorrido con entrySet(): accedemos a cada par clave y valor.
		 * Es la forma mas habitual cuando necesitamos los dos datos.
		 */
		System.out.println("\\nTodos los pares (entrySet)");
		for (Map.Entry<String, Double> entrada : notas.entrySet()) {
			System.out.println(entrada.getKey() + " -> " + entrada.getValue());
		}

		/*
		 * keySet() devuelve solo las claves.
		 * values() devuelve solo los valores.
		 */
		System.out.println("Claves: " + notas.keySet());
		System.out.println("Valores: " + notas.values());

		/*
		 * Recorrer solo claves para sumar todas las notas.
		 */
		double suma = 0;
		for (String alumno : notas.keySet()) {
			suma += notas.get(alumno);
		}
		System.out.println("Suma de notas: " + suma);
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U08 Set",
                },
                {
                    kind: "p",
                    texto: "Clase introductoria a los conjuntos (): elementos unicos, sin repeticiones.",
                },
                {
                    kind: "code",
                    archivo: "U08_Set.java",
                    codigo: `import java.util.HashSet;

public class U08_Set {

	public static void main(String[] args) {

		/*
		 * Un Set guarda elementos SIN repetir.
		 * Si intentas anadir un dato que ya existe, el conjunto no cambia.
		 *
		 * A diferencia de ArrayList:
		 *   - No hay indices (no existe get(0)).
		 *   - No importa cuantas veces insertes el mismo valor.
		 *
		 * Sintaxis: HashSet<Tipo> nombre = new HashSet<>();
		 */
		HashSet<String> lenguajes = new HashSet<>();

		/*
		 * add(elemento) inserta un valor nuevo.
		 * Si el valor ya estaba, devuelve false y no lo duplica.
		 *
		 * Contenido => { Java, Python, C }
		 */
		lenguajes.add("Java");
		lenguajes.add("Python");
		lenguajes.add("C");
		lenguajes.add("Java"); // repetido: se ignora

		System.out.println("Conjunto: " + lenguajes);
		System.out.println("Tamano real (sin duplicados): " + lenguajes.size());

		/*
		 * contains(elemento) comprueba si ese dato esta en el conjunto.
		 */
		System.out.println("Contiene Java? " + lenguajes.contains("Java"));
		System.out.println("Contiene Kotlin? " + lenguajes.contains("Kotlin"));

		/*
		 * isEmpty() indica si no hay ningun elemento.
		 */
		HashSet<Integer> vacio = new HashSet<>();
		System.out.println("Conjunto vacio? " + vacio.isEmpty());
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U09 Set Operaciones y Recorridos",
                },
                {
                    kind: "p",
                    texto: "Operaciones y recorridos de : eliminar, unir conjuntos y recorrer elementos unicos.",
                },
                {
                    kind: "code",
                    archivo: "U09_SetOperacionesYRecorridos.java",
                    codigo: `import java.util.ArrayList;
import java.util.HashSet;

public class U09_SetOperacionesYRecorridos {

	public static void main(String[] args) {

		HashSet<String> grupoA = new HashSet<>();
		grupoA.add("Ana");
		grupoA.add("Luis");
		grupoA.add("Marta");

		/*
		 * remove(elemento) elimina un dato del conjunto.
		 * Devuelve true si existia y se elimino.
		 */
		boolean eliminado = grupoA.remove("Luis");
		System.out.println("Se elimino a Luis? " + eliminado);
		System.out.println("Tras remove: " + grupoA);

		/*
		 * addAll(otroSet) une dos conjuntos sin repetir elementos.
		 */
		HashSet<String> grupoB = new HashSet<>();
		grupoB.add("Marta");
		grupoB.add("Pedro");

		grupoA.addAll(grupoB);
		System.out.println("Union de grupos: " + grupoA);

		/*
		 * Recorrido con for-each: igual que en ArrayList, pero cada valor aparece una sola vez.
		 */
		System.out.println("\\nRecorrido for-each");
		for (String alumno : grupoA) {
			System.out.println("Alumno: " + alumno);
		}

		/*
		 * Uso tipico: eliminar duplicados de una lista pasandola a un Set.
		 *
		 * Lista original => [1, 2, 2, 3, 1, 4]
		 * Set resultante => {1, 2, 3, 4}
		 */
		ArrayList<Integer> numerosConRepetidos = new ArrayList<>();
		numerosConRepetidos.add(1);
		numerosConRepetidos.add(2);
		numerosConRepetidos.add(2);
		numerosConRepetidos.add(3);
		numerosConRepetidos.add(1);
		numerosConRepetidos.add(4);

		HashSet<Integer> unicos = new HashSet<>(numerosConRepetidos);
		System.out.println("Lista con repetidos: " + numerosConRepetidos);
		System.out.println("Sin duplicados (Set): " + unicos);

		/*
		 * clear() vacia el conjunto por completo.
		 */
		grupoB.clear();
		System.out.println("grupoB tras clear: " + grupoB + " (vacio? " + grupoB.isEmpty() + ")");
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U10 Linked List",
                },
                {
                    kind: "p",
                    texto: "Clase introductoria a : lista enlazada con la misma interfaz que .",
                },
                {
                    kind: "code",
                    archivo: "U10_LinkedList.java",
                    codigo: `import java.util.LinkedList;

public class U10_LinkedList {

	public static void main(String[] args) {

		/*
		 * LinkedList tambien es una lista con indices, como ArrayList.
		 * Internamente cada elemento apunta al siguiente (lista enlazada).
		 *
		 * Sintaxis: LinkedList<Tipo> nombre = new LinkedList<>();
		 *
		 * Indice    => [0][1][2]...
		 * Enlaces   => A -> B -> C -> null
		 */
		LinkedList<String> ciudades = new LinkedList<>();

		/*
		 * add(valor) anade al final, igual que en ArrayList.
		 *
		 * Indice    => [0][1][2]
		 * Valores   => [Madrid][Barcelona][Sevilla]
		 */
		ciudades.add("Madrid");
		ciudades.add("Barcelona");
		ciudades.add("Sevilla");

		System.out.println("Lista: " + ciudades);
		System.out.println("Tamano: " + ciudades.size());

		/*
		 * get(indice) y set(indice, valor) funcionan igual que en ArrayList.
		 */
		System.out.println("Segunda ciudad: " + ciudades.get(1));
		ciudades.set(1, "Valencia");
		System.out.println("Tras set(1, Valencia): " + ciudades);

		/*
		 * Recorrido con for-each: identico al de ArrayList.
		 */
		System.out.println("\\nRecorrido for-each");
		for (String ciudad : ciudades) {
			System.out.println("Ciudad: " + ciudad);
		}

		/*
		 * Cuando usar LinkedList frente a ArrayList (idea general en DAM):
		 *   - ArrayList: acceso rapido por indice (get).
		 *   - LinkedList: inserciones y borrados frecuentes al inicio o al final.
		 */
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U11 Linked List Operaciones y Extremos",
                },
                {
                    kind: "p",
                    texto: "Operaciones en los extremos de : cola doble (inicio y final).",
                },
                {
                    kind: "code",
                    archivo: "U11_LinkedListOperacionesYExtremos.java",
                    codigo: `import java.util.LinkedList;

public class U11_LinkedListOperacionesYExtremos {

	public static void main(String[] args) {

		LinkedList<Integer> turnos = new LinkedList<>();
		turnos.add(10);
		turnos.add(20);
		turnos.add(30);

		/*
		 * addFirst(valor) inserta al inicio de la lista.
		 *
		 * Antes     => [10][20][30]
		 * Despues   => [5][10][20][30]
		 */
		turnos.addFirst(5);
		System.out.println("Tras addFirst(5): " + turnos);

		/*
		 * addLast(valor) anade al final (equivalente a add).
		 */
		turnos.addLast(40);
		System.out.println("Tras addLast(40): " + turnos);

		/*
		 * getFirst() y getLast() leen el primer y el ultimo elemento sin eliminarlos.
		 */
		System.out.println("Primero: " + turnos.getFirst());
		System.out.println("Ultimo: " + turnos.getLast());

		/*
		 * removeFirst() y removeLast() eliminan y devuelven el extremo correspondiente.
		 *
		 * Antes     => [5][10][20][30][40]
		 * Despues   => [10][20][30]   (se quitan 5 y 40)
		 */
		int eliminadoInicio = turnos.removeFirst();
		int eliminadoFinal = turnos.removeLast();
		System.out.println("Eliminados: " + eliminadoInicio + " y " + eliminadoFinal);
		System.out.println("Lista actual: " + turnos);

		/*
		 * Uso tipico como cola (FIFO): quien entra por el final sale por el inicio.
		 *
		 * Llegan turnos 100, 101, 102  =>  [100][101][102]
		 * Atiendo el primero (removeFirst) => queda [101][102]
		 */
		LinkedList<String> cola = new LinkedList<>();
		cola.addLast("Cliente A");
		cola.addLast("Cliente B");
		cola.addLast("Cliente C");

		System.out.println("\\nCola FIFO");
		while (!cola.isEmpty()) {
			String atendido = cola.removeFirst();
			System.out.println("Atendiendo: " + atendido + " | Restantes: " + cola);
		}
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U12 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso ArrayList, Map, Set, LinkedList y array primitivo.",
                },
                {
                    kind: "code",
                    archivo: "U12_Repaso.java",
                    codigo: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.Scanner;

public class U12_Repaso {

    public static void demoArrayList() {
        ArrayList<String> lista;
        int indice;

        lista = new ArrayList<>();
        lista.add("Ana");
        lista.add("Luis");
        System.out.println("get(0)=" + lista.get(0));
        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    public static void demoHashMap() {
        HashMap<String, Integer> mapa;

        mapa = new HashMap<>();
        mapa.put("Java", 1);
        mapa.put("SQL", 2);
        System.out.println("Java -> " + mapa.get("Java"));
    }

    public static void demoHashSet() {
        HashSet<String> conjunto;

        conjunto = new HashSet<>();
        conjunto.add("rojo");
        conjunto.add("rojo");
        conjunto.add("azul");
        System.out.println(conjunto);
    }

    public static void demoLinkedList() {
        LinkedList<String> lista;

        lista = new LinkedList<>();
        lista.addFirst("primero");
        lista.addLast("ultimo");
        System.out.println("first=" + lista.getFirst() + " last=" + lista.getLast());
    }

    public static void demoArrayPrimitivo() {
        int[] numeros;
        int indice;

        numeros = new int[] { 10, 20, 30 };
        for (indice = 0; indice < numeros.length; indice++) {
            System.out.println(numeros[indice]);
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - ArrayList\\n"
                    + "[2] - HashMap\\n"
                    + "[3] - HashSet\\n"
                    + "[4] - LinkedList\\n"
                    + "[5] - int[] primitivo\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoArrayList();
                break;
            case 2:
                demoHashMap();
                break;
            case 3:
                demoHashSet();
                break;
            case 4:
                demoLinkedList();
                break;
            case 5:
                demoArrayPrimitivo();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Array List Basico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un ArrayList de Integer, anade 4, 6, 5, 7 y 2, y muestralos con un for usando",
                    solucion: `import java.util.ArrayList;

public class E01_ArrayListBasico_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> numeros = new ArrayList<>();
            numeros.add(4);
            numeros.add(6);
            numeros.add(5);
            numeros.add(7);
            numeros.add(2);

            System.out.println("Valores de la lista:");
            for (int posicion = 0; posicion < numeros.size(); posicion++) {
                System.out.println("Posicion " + posicion + ": " + numeros.get(posicion));
            }
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Array List de Textos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un ArrayList de String con Madrid, Valencia y Bilbao. Muestralos con un\nfor-each.",
                    solucion: `import java.util.ArrayList;

public class E02_ArrayListDeTextos_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> ciudades = new ArrayList<>();
                    ciudades.add("Madrid");
                    ciudades.add("Valencia");
                    ciudades.add("Bilbao");
                    for (String ciudad : ciudades) {
                        System.out.println(ciudad);
                    }
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Array List Vacia",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un ArrayList de Integer vacio, comprueba isEmpty y size, anade 5 y vuelve a\nmostrar size.",
                    solucion: `import java.util.ArrayList;

public class E03_ArrayListVacia_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> numeros = new ArrayList<>();
                    System.out.println("Vacia: " + numeros.isEmpty());
                    System.out.println("Tamano: " + numeros.size());
                    numeros.add(5);
                    System.out.println("Tamano tras anadir: " + numeros.size());
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Array List Primer Ultimo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Anade 10, 20 y 30 a un ArrayList de Integer. Imprime el primero con get(0) y el\nultimo con get(size()-1).",
                    solucion: `import java.util.ArrayList;

public class E04_ArrayListPrimerUltimo_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> valores = new ArrayList<>();
                    int ultimoIndice;
                    valores.add(10);
                    valores.add(20);
                    valores.add(30);
                    ultimoIndice = valores.size() - 1;
                    System.out.println("Primero: " + valores.get(0));
                    System.out.println("Ultimo: " + valores.get(ultimoIndice));
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Array List Clear",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Rellena un ArrayList con tres textos, muestra size, llama a clear y comprueba que\nqueda vacia.",
                    solucion: `import java.util.ArrayList;

public class E05_ArrayListClear_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> palabras = new ArrayList<>();
                    palabras.add("hola");
                    palabras.add("mundo");
                    palabras.add("java");
                    System.out.println("Antes: " + palabras.size());
                    palabras.clear();
                    System.out.println("Despues: " + palabras.size());
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Array List Con Funcion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un ArrayList con Java, SQL, HTML y CSS, y una funcion mostrarLista que reciba la lista y la imprima.",
                    solucion: `import java.util.ArrayList;

public class E06_ArrayListConFuncion_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> lista = new ArrayList<>();
            lista.add("Java");
            lista.add("SQL");
            lista.add("HTML");
            lista.add("CSS");
            mostrarLista(lista);
        }

        public static void mostrarLista(ArrayList<String> lista) {
            System.out.println("Contenido de la lista:");
            for (String elemento : lista) {
                System.out.println(elemento);
            }
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Array List Contains",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea una lista con perro, gato y loro. Pregunta con contains si hay gato y si hay\npez.",
                    solucion: `import java.util.ArrayList;

public class E07_ArrayListContains_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> mascotas = new ArrayList<>();
                    mascotas.add("perro");
                    mascotas.add("gato");
                    mascotas.add("loro");
                    System.out.println("Hay gato: " + mascotas.contains("gato"));
                    System.out.println("Hay pez: " + mascotas.contains("pez"));
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Array List Index Of",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con la lista rojo, azul, verde, azul muestra indexOf de azul y lastIndexOf de azul.",
                    solucion: `import java.util.ArrayList;

public class E08_ArrayListIndexOf_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> colores = new ArrayList<>();
                    colores.add("rojo");
                    colores.add("azul");
                    colores.add("verde");
                    colores.add("azul");
                    System.out.println("Primera azul: " + colores.indexOf("azul"));
                    System.out.println("Ultima azul: " + colores.lastIndexOf("azul"));
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Array List Set",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lista con A, B y C. Sustituye la posicion 1 por Z con set y muestra la lista con\nfor por indice.",
                    solucion: `import java.util.ArrayList;

public class E09_ArrayListSet_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> letras = new ArrayList<>();
                    int posicion;
                    letras.add("A");
                    letras.add("B");
                    letras.add("C");
                    letras.set(1, "Z");
                    for (posicion = 0; posicion < letras.size(); posicion++) {
                        System.out.println(letras.get(posicion));
                    }
        }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E100 Linked List Iterator",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Iterator sobre LinkedList.",
                    solucion: `import java.util.Iterator;
import java.util.LinkedList;

public class E100_LinkedListIterator_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> datos = new LinkedList<>();
                    Iterator<String> recorrido;
                    datos.add("x");
                    datos.add("y");
                    recorrido = datos.iterator();
                    while (recorrido.hasNext()) {
                        System.out.println(recorrido.next());
                    }
        }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT4 · Colecciones",
            nivel: "Avanzado",
            slug: "estructuras-avanzadas",
            orden: 13,
            titulo: "Estructuras de datos avanzadas",
            resumen: "Genericos: clase Caja<T>.",
            lecturaMin: 18,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Genericos Caja",
                },
                {
                    kind: "p",
                    texto: "Genericos: clase Caja<T>.",
                },
                {
                    kind: "code",
                    archivo: "U01_GenericosCaja.java",
                    codigo: `public class U01_GenericosCaja {

    static class Caja<T> {
        private T contenido;

        public void guardar(T valor) {
            contenido = valor;
        }

        public T obtener() {
            return contenido;
        }
    }

    public static void main(String[] args) {
        Caja<String> texto;
        Caja<Integer> numero;

        texto = new Caja<>();
        numero = new Caja<>();
        texto.guardar("Hola");
        numero.guardar(42);
        System.out.println(texto.obtener());
        System.out.println(numero.obtener());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Genericos Metodos",
                },
                {
                    kind: "p",
                    texto: "Metodos genericos mostrar y mayor.",
                },
                {
                    kind: "code",
                    archivo: "U02_GenericosMetodos.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;

public class U02_GenericosMetodos {

    static <T> void mostrar(List<T> lista) {
        int indice;

        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    static <T extends Comparable<T>> T mayor(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        List<Integer> enteros;
        List<String> nombres;

        enteros = new ArrayList<>();
        enteros.add(3);
        enteros.add(9);
        nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        mostrar(enteros);
        mostrar(nombres);
        System.out.println("mayor int: " + mayor(3, 9));
        System.out.println("mayor String: " + mayor("Ana", "Luis"));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Genericos Comodines",
                },
                {
                    kind: "p",
                    texto: "Comodin ? extends Number para sumar listas numericas.",
                },
                {
                    kind: "code",
                    archivo: "U03_GenericosComodines.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;

public class U03_GenericosComodines {

    static double sumar(List<? extends Number> lista) {
        double total;
        int indice;

        total = 0;
        for (indice = 0; indice < lista.size(); indice++) {
            total += lista.get(indice).doubleValue();
        }
        return total;
    }

    public static void main(String[] args) {
        List<Integer> enteros;
        List<Double> decimales;

        enteros = new ArrayList<>();
        enteros.add(2);
        enteros.add(3);
        decimales = new ArrayList<>();
        decimales.add(1.5);
        decimales.add(2.5);
        System.out.println("suma enteros: " + sumar(enteros));
        System.out.println("suma decimales: " + sumar(decimales));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Pattern Matches",
                },
                {
                    kind: "p",
                    texto: "Pattern.compile y matches para codigos.",
                },
                {
                    kind: "code",
                    archivo: "U04_PatternMatches.java",
                    codigo: `import java.util.regex.Pattern;

public class U04_PatternMatches {

    public static void main(String[] args) {
        Pattern patronCodigo;
        String codigoValido;
        String codigoCorto;

        patronCodigo = Pattern.compile("\\\\d{5}");
        codigoValido = "28013";
        codigoCorto = "2801";
        System.out.println(codigoValido + " -> " + patronCodigo.matcher(codigoValido).matches());
        System.out.println(codigoCorto + " -> " + patronCodigo.matcher(codigoCorto).matches());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Pattern Find Grupos",
                },
                {
                    kind: "p",
                    texto: "find y grupos de captura.",
                },
                {
                    kind: "code",
                    archivo: "U05_PatternFindGrupos.java",
                    codigo: `import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class U05_PatternFindGrupos {

    public static void main(String[] args) {
        Pattern patronNumero;
        Matcher buscador;
        String texto;
        Pattern patronFecha;
        Matcher fechaMatcher;
        String fecha;

        patronNumero = Pattern.compile("\\\\d+");
        texto = "Pedido 15: 3 cafes";
        buscador = patronNumero.matcher(texto);
        while (buscador.find()) {
            System.out.println(buscador.group());
        }

        patronFecha = Pattern.compile("(\\\\d{2})/(\\\\d{2})/(\\\\d{4})");
        fecha = "25/12/2026";
        fechaMatcher = patronFecha.matcher(fecha);
        if (fechaMatcher.matches()) {
            System.out.println("Dia=" + fechaMatcher.group(1) + " Mes=" + fechaMatcher.group(2));
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Pattern Reemplazo",
                },
                {
                    kind: "p",
                    texto: "replaceAll para normalizar espacios.",
                },
                {
                    kind: "code",
                    archivo: "U06_PatternReemplazo.java",
                    codigo: `public class U06_PatternReemplazo {

    public static void main(String[] args) {
        String sucio;
        String limpio;

        sucio = "uno   dos    tres";
        limpio = sucio.replaceAll("\\\\s+", " ");
        System.out.println("[" + limpio + "]");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso genericos y regex con menu.",
                },
                {
                    kind: "code",
                    archivo: "U07_Repaso.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.regex.Pattern;

public class U07_Repaso {

    static class Caja<T> {
        private T valor;

        void guardar(T v) {
            valor = v;
        }

        T obtener() {
            return valor;
        }
    }

    static <T> void mostrar(List<T> lista) {
        int indice;

        for (indice = 0; indice < lista.size(); indice++) {
            System.out.println(lista.get(indice));
        }
    }

    public static void demoCaja() {
        Caja<String> caja;

        caja = new Caja<>();
        caja.guardar("DAM");
        System.out.println(caja.obtener());
    }

    public static void demoMetodoGenerico() {
        List<String> datos;

        datos = new ArrayList<>();
        datos.add("uno");
        datos.add("dos");
        mostrar(datos);
    }

    public static void demoMatches() {
        System.out.println(Pattern.matches("\\\\d{3}", "123"));
    }

    public static void demoFind() {
        String texto;

        texto = "a1b22c";
        System.out.println(texto.replaceAll("\\\\d+", "#"));
    }

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;

        teclado = new Scanner(System.in);
        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Caja generica\\n"
                    + "[2] - Metodo generico\\n"
                    + "[3] - matches\\n"
                    + "[4] - find/replace\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                demoCaja();
                break;
            case 2:
                demoMetodoGenerico();
                break;
            case 3:
                demoMatches();
                break;
            case 4:
                demoFind();
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Caja Generica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase generica Caja<T> con los metodos guardar(T) y obtener(). Pide por\nteclado un nombre y una edad, guardalos en una Caja<String> y en una Caja y\nmuestralos.",
                    solucion: `import java.util.Scanner;

public class E01_CajaGenerica_Resuelto {
    static class Caja<T> {
        private T contenido;

        public void guardar(T contenido) {
            this.contenido = contenido;
        }

        public T obtener() {
            return contenido;
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Caja<String> cajaNombre;
        Caja<Integer> cajaEdad;
        teclado = new Scanner(System.in);
        cajaNombre = new Caja<>();
        cajaEdad = new Caja<>();
        String nombre;
        int edad;

        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = Integer.parseInt(teclado.nextLine());

        cajaNombre.guardar(nombre);
        cajaEdad.guardar(edad);

        System.out.println("Caja de String: " + cajaNombre.obtener());
        System.out.println("Caja de Integer: " + cajaEdad.obtener());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Lista Strings Teclado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea un ArrayList<String>, pide tres palabras por teclado, guardalas y muestra la\nlista completa y su tamano. Comprueba que el compilador no deja anadir un Integer.",
                    solucion: `import java.util.ArrayList;
import java.util.Scanner;

public class E02_ListaStringsTeclado_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<String> palabras;
        teclado = new Scanner(System.in);
        palabras = new ArrayList<>();
        String palabra;
        int contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Palabra " + contador + ": ");
            palabra = teclado.nextLine();
            palabras.add(palabra);
        }

        System.out.println("Lista: " + palabras);
        System.out.println("Tamano: " + palabras.size());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Par Generico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase generica Par con dos campos de tipos distintos. Pide un nombre\ny una nota decimal por teclado, guardalos en un Par<String, Double> y muestra ambos con los\ngetters.",
                    solucion: `import java.util.Scanner;

public class E03_ParGenerico_Resuelto {
    static class Par<A, B> {
        private final A primero;
        private final B segundo;

        public Par(A primero, B segundo) {
            this.primero = primero;
            this.segundo = segundo;
        }

        public A getPrimero() {
            return primero;
        }

        public B getSegundo() {
            return segundo;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Par<String, Double> alumno;
        String nombre;
        double nota;

        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Nota: ");
        nota = Double.parseDouble(teclado.nextLine());

        alumno = new Par<>(nombre, nota);

        System.out.println("Alumno: " + alumno.getPrimero());
        System.out.println("Nota: " + alumno.getSegundo());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Metodo Generico Mostrar",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Escribe un metodo generico static <T> void mostrarLista(List<T> lista) que imprima\ncada elemento con su posicion. Usalo con una lista de Integer y otra de String leidas por\nteclado (dos datos de cada tipo).",
                    solucion: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class E04_MetodoGenericoMostrar_Resuelto {
    static <T> void mostrarLista(List<T> lista) {
        int posicion;

        for (posicion = 0; posicion < lista.size(); posicion++) {
            System.out.println(posicion + ": " + lista.get(posicion));
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<Integer> numeros;
        List<String> nombres;
        teclado = new Scanner(System.in);
        numeros = new ArrayList<>();
        nombres = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Numero " + contador + ": ");
            numeros.add(Integer.parseInt(teclado.nextLine()));
        }
        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Nombre " + contador + ": ");
            nombres.add(teclado.nextLine());
        }

        System.out.println("Numeros:");
        mostrarLista(numeros);
        System.out.println("Nombres:");
        mostrarLista(nombres);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Metodo Generico Mayor",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Escribe un metodo generico <T extends Comparable<T>> T mayor(T primero, T segundo)\nque devuelva el mayor de los dos. Usalo con dos enteros y con dos palabras leidos por teclado\n(en Strings, mayor es el que va despues alfabeticamente).",
                    solucion: `import java.util.Scanner;

public class E05_MetodoGenericoMayor_Resuelto {
    static <T extends Comparable<T>> T mayor(T primero, T segundo) {
        T resultado;

        if (primero.compareTo(segundo) >= 0) {
            resultado = primero;
        } else {
            resultado = segundo;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numeroUno, numeroDos;
        String palabraUno, palabraDos;

        System.out.print("Primer entero: ");
        numeroUno = Integer.parseInt(teclado.nextLine());
        System.out.print("Segundo entero: ");
        numeroDos = Integer.parseInt(teclado.nextLine());
        System.out.print("Primera palabra: ");
        palabraUno = teclado.nextLine();
        System.out.print("Segunda palabra: ");
        palabraDos = teclado.nextLine();

        System.out.println("Entero mayor: " + mayor(numeroUno, numeroDos));
        System.out.println("Palabra mayor: " + mayor(palabraUno, palabraDos));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Hash Map Generico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea un HashMap<String, Integer> de stock. Pide por teclado tres productos con sus\nunidades, guardalos y recorre el mapa mostrando cada clave y su valor.",
                    solucion: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class E06_HashMapGenerico_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        HashMap<String, Integer> stock;
        teclado = new Scanner(System.in);
        stock = new HashMap<>();
        String producto;
        int unidades, contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Producto " + contador + ": ");
            producto = teclado.nextLine();
            System.out.print("Unidades: ");
            unidades = Integer.parseInt(teclado.nextLine());
            stock.put(producto, unidades);
        }

        for (Map.Entry<String, Integer> entrada : stock.entrySet()) {
            System.out.println(entrada.getKey() + " -> " + entrada.getValue());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Intercambiar Generico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Escribe un metodo generico static <T> void intercambiar(T[] datos, int posicionA,\nint posicionB). Lee dos posiciones (0 a 3) por teclado y aplicalo a un Integer[] y a un\nString[] de cuatro elementos, mostrando antes y despues.",
                    solucion: `import java.util.Arrays;
import java.util.Scanner;

public class E07_IntercambiarGenerico_Resuelto {
    static <T> void intercambiar(T[] datos, int posicionA, int posicionB) {
        T auxiliar = datos[posicionA];

        datos[posicionA] = datos[posicionB];
        datos[posicionB] = auxiliar;
    }

    public static void main(String[] args) {
        Scanner teclado;
        Integer[] numeros;
        String[] letras;
        teclado = new Scanner(System.in);
        numeros = {10, 20, 30, 40};
        letras = {"A", "B", "C", "D"};
        int posicionA, posicionB;

        System.out.print("Posicion A (0-3): ");
        posicionA = Integer.parseInt(teclado.nextLine());
        System.out.print("Posicion B (0-3): ");
        posicionB = Integer.parseInt(teclado.nextLine());

        System.out.println("Antes: " + Arrays.toString(numeros) + " " + Arrays.toString(letras));
        intercambiar(numeros, posicionA, posicionB);
        intercambiar(letras, posicionA, posicionB);
        System.out.println("Despues: " + Arrays.toString(numeros) + " " + Arrays.toString(letras));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Comodin Suma Numeros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Escribe un metodo static double sumar(List<? extends Number> lista) que sume\ncualquier lista de numeros. Pide dos enteros y dos decimales por teclado y muestra la suma de\nla lista de Integer y la de Double.",
                    solucion: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class E08_ComodinSumaNumeros_Resuelto {
    static double sumar(List<? extends Number> lista) {
        double suma = 0;

        for (Number numero : lista) {
            suma += numero.doubleValue();
        }
        return suma;
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<Integer> enteros;
        List<Double> decimales;
        teclado = new Scanner(System.in);
        enteros = new ArrayList<>();
        decimales = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Entero " + contador + ": ");
            enteros.add(Integer.parseInt(teclado.nextLine()));
        }
        for (contador = 1; contador <= 2; contador++) {
            System.out.print("Decimal " + contador + ": ");
            decimales.add(Double.parseDouble(teclado.nextLine()));
        }

        System.out.println("Suma de enteros: " + sumar(enteros));
        System.out.println("Suma de decimales: " + sumar(decimales));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Pila Generica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase generica Pila<T> con apilar(T), desapilar() y estaVacia() apoyada en\nun ArrayList. Apila tres palabras leidas por teclado y desapilalas todas: saldran en orden\ninverso.",
                    solucion: `import java.util.ArrayList;
import java.util.Scanner;

public class E09_PilaGenerica_Resuelto {
    static class Pila<T> {
        private final ArrayList<T> elementos = new ArrayList<>();

        public void apilar(T elemento) {
            elementos.add(elemento);
        }

        public T desapilar() {
            return elementos.remove(elementos.size() - 1);
        }

        public boolean estaVacia() {
            return elementos.isEmpty();
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Pila<String> pila;
        teclado = new Scanner(System.in);
        pila = new Pila<>();
        int contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Palabra " + contador + ": ");
            pila.apilar(teclado.nextLine());
        }

        System.out.println("Desapilando:");
        while (!pila.estaVacia()) {
            System.out.println(pila.desapilar());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Contar Apariciones Generico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Escribe un metodo generico static <T> int contar(List<T> lista, T buscado) que\ndevuelva cuantas veces aparece un elemento. Lee cinco palabras y una palabra a buscar por\nteclado y muestra el resultado.",
                    solucion: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class E10_ContarAparicionesGenerico_Resuelto {
    static <T> int contar(List<T> lista, T buscado) {
        int total = 0;

        for (T elemento : lista) {
            if (elemento.equals(buscado)) {
                total++;
            }
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<String> palabras;
        teclado = new Scanner(System.in);
        palabras = new ArrayList<>();
        String buscada;
        int contador;

        for (contador = 1; contador <= 5; contador++) {
            System.out.print("Palabra " + contador + ": ");
            palabras.add(teclado.nextLine());
        }
        System.out.print("Palabra a buscar: ");
        buscada = teclado.nextLine();

        System.out.println("Aparece " + contar(palabras, buscada) + " veces");
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT4 · Colecciones",
            nivel: "Intermedio",
            slug: "repaso-colecciones",
            orden: 14,
            titulo: "Repaso de colecciones",
            resumen: "comparar arrays, matrices y ArrayList en un mismo programa para\ndecidir cual conviene en cada caso.",
            lecturaMin: 12,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Repaso Arrays y Listas",
                },
                {
                    kind: "p",
                    texto: "comparar arrays, matrices y ArrayList en un mismo programa para\ndecidir cual conviene en cada caso.",
                },
                {
                    kind: "p",
                    texto: "Array: tamano fijo, acceso por indice, admite primitivos (int[]).",
                },
                {
                    kind: "p",
                    texto: "Matriz: array de arrays, se recorre con dos bucles anidados (fila y columna).",
                },
                {
                    kind: "p",
                    texto: "ArrayList: tamano variable, solo objetos (ArrayList),",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoArraysYListas.java",
                    codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

public class U01_RepasoArraysYListas {

    private static void demoArray(Scanner teclado) {
        int[] notas;
        int indice, suma;
        notas = new int[3];
        indice = 0;
        suma = 0;
        double media;

        System.out.println("\\nArray: tamano fijo");
        for (indice = 0; indice < notas.length; indice++) {
            System.out.print("Nota " + (indice + 1) + ": ");
            notas[indice] = Integer.parseInt(teclado.nextLine());
            suma += notas[indice];
        }
        media = (double) suma / notas.length;
        System.out.println("Media de las notas: " + media);
    }

    private static void demoMatriz() {
        int[][] tabla = {{1, 2, 3}, {4, 5, 6}};
        int fila, columna, sumaFila;

        System.out.println("\\nMatriz: suma por filas");
        for (fila = 0; fila < tabla.length; fila++) {
            sumaFila = 0;
            for (columna = 0; columna < tabla[fila].length; columna++) {
                sumaFila += tabla[fila][columna];
            }
            System.out.println("Fila " + fila + ": " + sumaFila);
        }
    }

    private static void demoArrayList() {
        ArrayList<String> nombres = new ArrayList<>();
        int posicion;

        System.out.println("\\nArrayList: tamano variable");
        nombres.add("Marta");
        nombres.add("Alberto");
        nombres.add("Zoe");
        System.out.println("Inicial: " + nombres);

        nombres.set(1, "Alejandro");
        nombres.remove(0);
        nombres.add("Carlos");
        Collections.sort(nombres);
        System.out.println("Tras set, remove, add y sort: " + nombres);

        for (posicion = 0; posicion < nombres.size(); posicion++) {
            System.out.println(posicion + " -> " + nombres.get(posicion));
        }
    }

    private static void demoFiltrarLista() {
        ArrayList<Integer> numeros, pares;
        numeros = new ArrayList<>();
        pares = new ArrayList<>();
        int contador;

        System.out.println("\\nFiltrar una lista");
        for (contador = 1; contador <= 8; contador++) {
            numeros.add(contador * 3);
        }
        for (int numero : numeros) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
        }
        System.out.println("Originales: " + numeros);
        System.out.println("Pares: " + pares);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoArray(teclado);
        demoMatriz();
        demoArrayList();
        demoFiltrarLista();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Repaso Mapas Sets y Regex",
                },
                {
                    kind: "p",
                    texto: "combinar las colecciones que no son listas con los genericos y las\nexpresiones regulares de u03.",
                },
                {
                    kind: "p",
                    texto: "HashMap<K, V>: pares clave-valor, sin orden; TreeMap ordena por clave.",
                },
                {
                    kind: "p",
                    texto: "HashSet<E>: sin duplicados; add devuelve false si ya estaba.",
                },
                {
                    kind: "p",
                    texto: "TreeSet<E>: sin duplicados y ordenado.",
                },
                {
                    kind: "code",
                    archivo: "U02_RepasoMapasSetsYRegex.java",
                    codigo: `import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class U02_RepasoMapasSetsYRegex {

    static <T extends Comparable<T>> T maximo(List<T> lista) {
        T mayor = lista.get(0);

        for (T elemento : lista) {
            if (elemento.compareTo(mayor) > 0) {
                mayor = elemento;
            }
        }
        return mayor;
    }

    private static void demoMapa() {
        HashMap<String, Integer> stock;
        String producto;
        stock = new HashMap<>();
        producto = "tornillos";

        System.out.println("\\nHashMap: producto -> unidades");
        stock.put("tornillos", 40);
        stock.put("clavos", 25);
        stock.put("tornillos", 55);

        System.out.println("Unidades de " + producto + ": " + stock.get(producto));
        System.out.println("Existe 'bisagras'? " + stock.containsKey("bisagras"));
        System.out.println("Valor por defecto: " + stock.getOrDefault("bisagras", 0));
        for (Map.Entry<String, Integer> entrada : stock.entrySet()) {
            System.out.println(entrada.getKey() + " -> " + entrada.getValue());
        }
    }

    private static void demoFrecuencias(Scanner teclado) {
        TreeMap<String, Integer> frecuencias = new TreeMap<>();
        String frase;
        String[] palabras;
        int posicion;

        System.out.println("\\nContar palabras con TreeMap");
        System.out.print("Escribe una frase: ");
        frase = teclado.nextLine().trim().toLowerCase();
        palabras = frase.split("\\\\s+");

        for (posicion = 0; posicion < palabras.length; posicion++) {
            frecuencias.put(palabras[posicion], frecuencias.getOrDefault(palabras[posicion], 0) + 1);
        }
        System.out.println(frecuencias);
    }

    private static void demoSets() {
        HashSet<Integer> conjunto = new HashSet<>();
        TreeSet<Integer> ordenado;
        int[] datos = {5, 3, 5, 1, 3, 9};
        int indice, repetidos = 0;

        System.out.println("\\nSet: sin duplicados");
        for (indice = 0; indice < datos.length; indice++) {
            if (!conjunto.add(datos[indice])) {
                repetidos++;
            }
        }
        ordenado = new TreeSet<>(conjunto);
        System.out.println("Unicos ordenados: " + ordenado + " (repetidos: " + repetidos + ")");
    }

    private static void demoGenericosYRegex() {
        Pattern patronMatricula = Pattern.compile("\\\\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}");
        Matcher comprobador;
        List<Integer> numeros = List.of(14, 3, 27, 9);
        String[] matriculas = {"1234BCD", "12BCD", "9876XYZ"};
        int posicion;

        System.out.println("\\nGenericos y regex juntos");
        System.out.println("Maximo de la lista: " + maximo(numeros));
        for (posicion = 0; posicion < matriculas.length; posicion++) {
            comprobador = patronMatricula.matcher(matriculas[posicion]);
            System.out.println(matriculas[posicion] + " valida? " + comprobador.matches());
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoMapa();
        demoFrecuencias(teclado);
        demoSets();
        demoGenericosYRegex();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Array Estadisticas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee cinco enteros por teclado en un array y muestra la suma, la media, el maximo y\nel minimo.",
                    solucion: `import java.util.Scanner;

public class E01_ArrayEstadisticas_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        int[] numeros;
        int indice, suma;
        teclado = new Scanner(System.in);
        numeros = new int[5];
        indice = 0, maximo, minimo;
        suma = 0, maximo, minimo;
        double media;

        for (indice = 0; indice < numeros.length; indice++) {
            System.out.print("Numero " + (indice + 1) + ": ");
            numeros[indice] = Integer.parseInt(teclado.nextLine());
            suma += numeros[indice];
        }

        maximo = numeros[0];
        minimo = numeros[0];
        for (indice = 1; indice < numeros.length; indice++) {
            if (numeros[indice] > maximo) {
                maximo = numeros[indice];
            }
            if (numeros[indice] < minimo) {
                minimo = numeros[indice];
            }
        }
        media = (double) suma / numeros.length;

        System.out.println("Suma: " + suma);
        System.out.println("Media: " + media);
        System.out.println("Maximo: " + maximo);
        System.out.println("Minimo: " + minimo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Array Invertido",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee cinco enteros por teclado en un array y muestralos en orden inverso, del ultimo\nal primero, sin crear un segundo array.",
                    solucion: `import java.util.Scanner;

public class E02_ArrayInvertido_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        int[] numeros;
        teclado = new Scanner(System.in);
        numeros = new int[5];
        int indice;

        for (indice = 0; indice < numeros.length; indice++) {
            System.out.print("Numero " + (indice + 1) + ": ");
            numeros[indice] = Integer.parseInt(teclado.nextLine());
        }

        System.out.println("En orden inverso:");
        for (indice = numeros.length - 1; indice >= 0; indice--) {
            System.out.println(numeros[indice]);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Matriz Suma Filas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee por teclado los seis valores de una matriz de 2 filas y 3 columnas. Muestra la\nsuma de cada fila y la suma total.",
                    solucion: `import java.util.Scanner;

public class E03_MatrizSumaFilas_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        int[][] matriz;
        int fila, columna, sumaFila, sumaTotal;
        teclado = new Scanner(System.in);
        matriz = new int[2][3];
        fila = 0;
        columna = 0;
        sumaFila = 0;
        sumaTotal = 0;

        for (fila = 0; fila < matriz.length; fila++) {
            for (columna = 0; columna < matriz[fila].length; columna++) {
                System.out.print("Valor [" + fila + "][" + columna + "]: ");
                matriz[fila][columna] = Integer.parseInt(teclado.nextLine());
            }
        }

        for (fila = 0; fila < matriz.length; fila++) {
            sumaFila = 0;
            for (columna = 0; columna < matriz[fila].length; columna++) {
                sumaFila += matriz[fila][columna];
            }
            System.out.println("Suma de la fila " + fila + ": " + sumaFila);
            sumaTotal += sumaFila;
        }
        System.out.println("Suma total: " + sumaTotal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Lista Nombres Ordenados",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee cuatro nombres por teclado en un ArrayList<String>. Muestralos ordenados\nalfabeticamente, elimina el primero de la lista ordenada y muestra la lista final.",
                    solucion: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

public class E04_ListaNombresOrdenados_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<String> nombres;
        teclado = new Scanner(System.in);
        nombres = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 4; contador++) {
            System.out.print("Nombre " + contador + ": ");
            nombres.add(teclado.nextLine());
        }

        Collections.sort(nombres);
        System.out.println("Ordenados: " + nombres);

        nombres.remove(0);
        System.out.println("Tras eliminar el primero: " + nombres);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Lista Filtrar Pares",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee seis enteros por teclado en un ArrayList. Crea una segunda lista solo\ncon los pares y muestra las dos listas y cuantos pares hay.",
                    solucion: `import java.util.ArrayList;
import java.util.Scanner;

public class E05_ListaFiltrarPares_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<Integer> numeros, pares;
        teclado = new Scanner(System.in);
        numeros = new ArrayList<>();
        pares = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 6; contador++) {
            System.out.print("Numero " + contador + ": ");
            numeros.add(Integer.parseInt(teclado.nextLine()));
        }

        for (int numero : numeros) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
        }

        System.out.println("Todos: " + numeros);
        System.out.println("Pares: " + pares);
        System.out.println("Cantidad de pares: " + pares.size());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Mapa Frecuencia Palabras",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee una frase por teclado, separala en palabras y cuenta cuantas veces aparece cada\nuna con un mapa. Muestra el resultado ordenado alfabeticamente por palabra.",
                    solucion: `import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class E06_MapaFrecuenciaPalabras_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        TreeMap<String, Integer> frecuencias;
        teclado = new Scanner(System.in);
        frecuencias = new TreeMap<>();
        String frase;
        String[] palabras;
        int posicion;

        System.out.print("Frase: ");
        frase = teclado.nextLine().trim().toLowerCase();
        palabras = frase.split("\\\\s+");

        for (posicion = 0; posicion < palabras.length; posicion++) {
            frecuencias.put(palabras[posicion], frecuencias.getOrDefault(palabras[posicion], 0) + 1);
        }

        for (Map.Entry<String, Integer> entrada : frecuencias.entrySet()) {
            System.out.println(entrada.getKey() + ": " + entrada.getValue());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Mapa Agenda Telefonos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee por teclado tres contactos (nombre y telefono) y guardalos en un HashMap<String,\nString>. Despues pide un nombre y muestra su telefono o avisa de que no existe.",
                    solucion: `import java.util.HashMap;
import java.util.Scanner;

public class E07_MapaAgendaTelefonos_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        HashMap<String, String> agenda;
        teclado = new Scanner(System.in);
        agenda = new HashMap<>();
        String nombre, telefono, buscado;
        int contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Nombre " + contador + ": ");
            nombre = teclado.nextLine();
            System.out.print("Telefono: ");
            telefono = teclado.nextLine();
            agenda.put(nombre, telefono);
        }

        System.out.print("Nombre a buscar: ");
        buscado = teclado.nextLine();

        if (agenda.containsKey(buscado)) {
            System.out.println("Telefono de " + buscado + ": " + agenda.get(buscado));
        } else {
            System.out.println(buscado + " no esta en la agenda");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Set Sin Duplicados",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee seis enteros por teclado y guardalos en un HashSet. Cuenta cuantos\nestaban repetidos (add devuelve false) y muestra los valores unicos ordenados con un TreeSet.",
                    solucion: `import java.util.HashSet;
import java.util.Scanner;
import java.util.TreeSet;

public class E08_SetSinDuplicados_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        HashSet<Integer> conjunto;
        teclado = new Scanner(System.in);
        conjunto = new HashSet<>();
        TreeSet<Integer> ordenados;
        int numero, repetidos = 0, contador;

        for (contador = 1; contador <= 6; contador++) {
            System.out.print("Numero " + contador + ": ");
            numero = Integer.parseInt(teclado.nextLine());
            if (!conjunto.add(numero)) {
                repetidos++;
            }
        }

        ordenados = new TreeSet<>(conjunto);
        System.out.println("Valores unicos ordenados: " + ordenados);
        System.out.println("Repetidos descartados: " + repetidos);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Generico Maximo Lista",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Escribe un metodo generico <T extends Comparable<T>> T maximo(List<T> lista) y usalo\ncon una lista de cuatro enteros leidos por teclado. Muestra el mayor.",
                    solucion: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class E09_GenericoMaximoLista_Resuelto {
    static <T extends Comparable<T>> T maximo(List<T> lista) {
        T mayor = lista.get(0);

        for (T elemento : lista) {
            if (elemento.compareTo(mayor) > 0) {
                mayor = elemento;
            }
        }
        return mayor;
    }

    public static void main(String[] args) {
        Scanner teclado;
        List<Integer> numeros;
        teclado = new Scanner(System.in);
        numeros = new ArrayList<>();
        int contador;

        for (contador = 1; contador <= 4; contador++) {
            System.out.print("Numero " + contador + ": ");
            numeros.add(Integer.parseInt(teclado.nextLine()));
        }

        System.out.println("El mayor es: " + maximo(numeros));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Emails Validos Lista",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee tres emails por teclado. Con una expresion regular guarda en un ArrayList los\nque tengan formato valido y cuenta los descartados. Muestra la lista final y el numero de\ndescartados.",
                    solucion: `import java.util.ArrayList;
import java.util.Scanner;
import java.util.regex.Pattern;

public class E10_EmailsValidosLista_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        Pattern patron;
        ArrayList<String> validos;
        teclado = new Scanner(System.in);
        patron = Pattern.compile("[\\\\w.]+@\\\\w+(\\\\.\\\\w+)+");
        validos = new ArrayList<>();
        String email;
        int descartados = 0, contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Email " + contador + ": ");
            email = teclado.nextLine();
            if (patron.matcher(email).matches()) {
                validos.add(email);
            } else {
                descartados++;
            }
        }

        System.out.println("Validos: " + validos);
        System.out.println("Descartados: " + descartados);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT5 · POO, excepciones e I/O",
            nivel: "Intermedio",
            slug: "poo-basica",
            orden: 15,
            titulo: "POO básica",
            resumen: "Una clase es la plantilla que describe que datos (atributos) tiene algo. Un objeto es una copia concreta de esa plantilla, creada con el operador new.",
            lecturaMin: 33,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Clases",
                },
                {
                    kind: "p",
                    texto: "Una clase es la plantilla que describe que datos (atributos) tiene algo. Un objeto es una copia concreta de esa plantilla, creada con el operador new.",
                },
                {
                    kind: "p",
                    texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, de E01 a E10.",
                },
                {
                    kind: "code",
                    archivo: "U01_Clases/Coche.java",
                    codigo: `public class Coche {
    String marca;
    int velocidad;
}`,
                },
                {
                    kind: "code",
                    archivo: "U01_Clases/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Coche coche = new Coche();
        coche.marca = "Toyota";
        coche.velocidad = 90;
        System.out.println(coche.marca + " a " + coche.velocidad + " km/h");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Constructores",
                },
                {
                    kind: "p",
                    texto: "Un constructor se ejecuta al crear el objeto con new. Practica en ejercicios, de E11 a E20.",
                },
                {
                    kind: "code",
                    archivo: "U02_Constructores/Libro.java",
                    codigo: `public class Libro {
    String titulo;
    String autor;
    int paginas;

    Libro(String titulo, String autor, int paginas) {
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
    }

    Libro(String titulo, String autor) {
        this(titulo, autor, 0);
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U02_Constructores/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Libro libro1 = new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 863), libro2 = new Libro("La granja animal", "George Orwell");
        System.out.println(libro1.titulo + " / " + libro1.autor + " / " + libro1.paginas);
        System.out.println(libro2.titulo + " / " + libro2.autor + " / " + libro2.paginas);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Encapsulamiento",
                },
                {
                    kind: "p",
                    texto: "Encapsular es ocultar los atributos con private y dejar que el resto del programa los use solo a través de métodos públicos. Los getters leen el valor y los setters lo modifican, y ahí es donde se valida que el dato tenga sentido.",
                },
                {
                    kind: "p",
                    texto: "private solo es visible dentro de la propia clase. Los getters y setters públicos son la puerta controlada hacia fuera.",
                },
                {
                    kind: "code",
                    archivo: "U03_Encapsulamiento/Cuenta.java",
                    codigo: `public class Cuenta {
    private String titular;
    private double saldo;

    Cuenta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public double getSaldo() {
        return saldo;
    }

    public void setSaldo(double saldo) {
        if (saldo >= 0) {
            this.saldo = saldo;
        }
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U03_Encapsulamiento/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Cuenta cuenta1 = new Cuenta("Daniel", 123456.99), cuenta2 = new Cuenta("Agustin", 2000.56), cuenta3 = new Cuenta("Ejemplo", 0);

        /*
         * No se puede: cuenta1.titular = "...";  (private)
         * Solo getters (y setters cuando existan).
         */
        imprimirDatosCuenta(cuenta1);
        imprimirDatosCuenta(cuenta2);

        cuenta3.setSaldo(100);
        cuenta3.setSaldo(-50);
        System.out.println("Saldo tras setSaldo(-50) rechazado: " + cuenta3.getSaldo());
    }

    public static void imprimirDatosCuenta(Cuenta cuenta) {
        System.out.println(
                "¡Datos de la cuenta!\\n"
                        + "- Titular: " + cuenta.getTitular() + ".\\n"
                        + "- Saldo: " + cuenta.getSaldo() + ".\\n");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Estatico",
                },
                {
                    kind: "p",
                    texto: "Un miembro static pertenece a la clase y no a cada objeto. Todas las instancias comparten el mismo atributo estático, por ejemplo un contador de objetos creados que además sirve para generar identificadores únicos.",
                },
                {
                    kind: "p",
                    texto: "Un método estático se llama con el nombre de la clase, sin crear ningún objeto, y no puede usar atributos de instancia. Con static final se declaran constantes.",
                },
                {
                    kind: "code",
                    archivo: "U04_Estatico/Usuario.java",
                    codigo: `public class Usuario {
    static final String PREFIJO = "ID";
    static int contador = 0;
    String id;

    Usuario() {
        contador++;
        this.id = PREFIJO + contador;
    }

    static int getContador() {
        return contador;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U04_Estatico/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Usuario usuario1 = new Usuario(), usuario2 = new Usuario(), usuario3 = new Usuario();

        System.out.println("Usuarios creados: " + Usuario.getContador());
        System.out.println(usuario1.id + ", " + usuario2.id + ", " + usuario3.id);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Instancias",
                },
                {
                    kind: "p",
                    texto: "Cada objeto guarda su propio estado: si cambias un atributo en una instancia, las demás no se enteran. Lo que se comparte es la clase (el código), no los valores.",
                },
                {
                    kind: "p",
                    texto: "Un objeto puede guardar otro objeto (composición): el tiene un de kilómetros; cada coche avanza el suyo.",
                },
                {
                    kind: "p",
                    texto: "Si queremos ver un objeto en consola de forma legible, sobrescribimos toString con @Override.",
                },
                {
                    kind: "code",
                    archivo: "U05_Instancias/Coche.java",
                    codigo: `public class Coche {
    private String marca;
    private String color;
    private int velocidadMax;
    private Contador kilometros;

    Coche(String marca, String color, int velocidadMax) {
        this.marca = marca;
        this.color = color;
        this.velocidadMax = velocidadMax;
        this.kilometros = new Contador();
    }

    void avanzar() {
        kilometros.incrementar();
    }

    @Override
    public String toString() {
        return "Coche{" + marca + ", " + color + ", " + velocidadMax
            + " km/h, km=" + kilometros.valor + "}";
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U05_Instancias/Contador.java",
                    codigo: `public class Contador {
    int valor;

    void incrementar() {
        valor++;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U05_Instancias/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Contador contador1, contador2;
        Coche coche1, coche2;

        // 1) Estado propio: dos contadores sueltos.
        contador1 = new Contador();
        contador2 = new Contador();
        contador1.incrementar();
        contador1.incrementar();
        contador2.incrementar();
        System.out.println("contador1 = " + contador1.valor + ", contador2 = " + contador2.valor);

        // 2) Composición: cada coche tiene su propio Contador de kilómetros.
        coche1 = new Coche("Seat", "Rojo", 180);
        coche2 = new Coche("Ford", "Azul", 200);
        coche1.avanzar();
        coche1.avanzar();
        coche2.avanzar();
        System.out.println(coche1);
        System.out.println(coche2);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Metodos",
                },
                {
                    kind: "p",
                    texto: "Los métodos de instancia definen el comportamiento del objeto. Se llaman con el operador punto sobre un objeto concreto y pueden usar sus atributos. Aquí calcularArea devuelve un valor y toString (con @Override) devuelve el texto que se muestra al imprimir el objeto.",
                },
                {
                    kind: "code",
                    archivo: "U06_Metodos/Rectangulo.java",
                    codigo: `public class Rectangulo {
    private double base;
    private double altura;

    Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    double calcularArea() {
        return base * altura;
    }

    @Override
    public String toString() {
        return "¡Datos de la figura!\\n"
                + "- Base: " + this.base + "\\n"
                + "- Altura: " + this.altura + "\\n"
                + "- Area: " + this.calcularArea() + "\\n";
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U06_Metodos/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Rectangulo figura1 = new Rectangulo(10, 10), figura2 = new Rectangulo(15, 20);

        System.out.println("Area figura 1 --> " + figura1.calcularArea());
        System.out.println("Area figura 2 --> " + figura2.calcularArea());
        System.out.println(figura1);
        System.out.println(figura2);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Objetos",
                },
                {
                    kind: "p",
                    texto: "De una misma clase se pueden crear varios objetos. Cada uno es independiente y tiene sus propios valores de atributo.",
                },
                {
                    kind: "p",
                    texto: "La demo ampliada con varias clases del dominio juego está en practicas/internojuego/Main.java (Jugador, Partida, Inventario).",
                },
                {
                    kind: "code",
                    archivo: "U07_Objetos/Persona.java",
                    codigo: `public class Persona {
    String nombre;
    int edad;
}`,
                },
                {
                    kind: "code",
                    archivo: "U07_Objetos/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Persona ana = new Persona(), luis = new Persona();

        ana.nombre = "Ana";
        ana.edad = 20;

        luis.nombre = "Luis";
        luis.edad = 24;

        System.out.println(ana.nombre + ", " + ana.edad);
        System.out.println(luis.nombre + ", " + luis.edad);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U08 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso Moto con menu.",
                },
                {
                    kind: "code",
                    archivo: "U08_Repaso/Moto.java",
                    codigo: `public class Moto {

    private String matricula;
    private String marca;
    private String titular;
    private int velocidadMax;
    private boolean itv;

    public Moto(String matricula, String marca, String titular, int velocidadMax) {
        this.matricula = matricula;
        this.marca = marca;
        this.titular = titular;
        this.velocidadMax = velocidadMax;
        this.itv = true;
    }

    public void hacerRuido() {
        System.out.println("Runnnnnn");
    }

    @Override
    public String toString() {
        return "Moto " + marca + " (" + matricula + ") titular " + titular;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U08_Repaso/Main.java",
                    codigo: `import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner teclado;
        int opcion;
        Moto moto1;
        Moto moto2;

        teclado = new Scanner(System.in);
        moto1 = new Moto("ABC123", "Kawasaki", "Daniel", 180);
        moto2 = new Moto("DF5432", "Yamaha", "Agustin", 120);

        do {
            System.out.println("\\n¡Opciones del menu!\\n"
                    + "[1] - Crear motos (mostrar)\\n"
                    + "[2] - hacerRuido\\n"
                    + "[3] - toString\\n"
                    + "[0] - Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
            case 1:
                System.out.println("Motos en memoria:");
                System.out.println(moto1);
                System.out.println(moto2);
                break;
            case 2:
                moto1.hacerRuido();
                moto2.hacerRuido();
                break;
            case 3:
                System.out.println(moto1.toString());
                System.out.println(moto2.toString());
                break;
            case 0:
                System.out.println("Hasta luego");
                break;
            default:
                System.out.println("Opcion no valida");
                break;
            }
        } while (opcion != 0);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Clase y Objeto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define una clase Coche con los atributos marca (String) y\nvelocidad (int). En main crea un objeto con new, asígnale marca\ny velocidad con el operador punto y muestra los datos por consola.",
                    solucion: `public class E01_ClaseYObjeto_Resuelto {

    static class Coche {
        String marca;
        int velocidad;
    }

    public static void main(String[] args) {
        Coche coche = new Coche();

        coche.marca = "Toyota";
        coche.velocidad = 120;

        System.out.println("Marca: " + coche.marca);
        System.out.println("Velocidad: " + coche.velocidad + " km/h");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Objetos Persona",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea dos objetos de la clase Persona (atributos nombre y\nedad) con datos diferentes y muestra ambos por consola.",
                    solucion: `public class E02_ObjetosPersona_Resuelto {

    static class Persona {
        String nombre;
        int edad;
    }

    public static void main(String[] args) {
        Persona persona1 = new Persona(), persona2 = new Persona();

        persona1.nombre = "Ana";
        persona1.edad = 20;

        persona2.nombre = "Luis";
        persona2.edad = 24;

        System.out.println(persona1.nombre + " - " + persona1.edad);
        System.out.println(persona2.nombre + " - " + persona2.edad);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Instancias Independientes",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Comprueba que dos instancias de ContadorSimple mantienen estado\nindependiente. Incrementa solo el primero dos veces y muestra el valor de ambos\ncontadores.",
                    solucion: `public class E03_InstanciasIndependientes_Resuelto {

    static class ContadorSimple {
        int valor;

        void incrementar() {
            valor++;
        }
    }

    public static void main(String[] args) {
        ContadorSimple contador1 = new ContadorSimple(), contador2 = new ContadorSimple();

        contador1.incrementar();
        contador1.incrementar();

        System.out.println("Contador 1: " + contador1.valor);
        System.out.println("Contador 2: " + contador2.valor);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Metodos Basicos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa los métodos de instancia de Rectangulo para calcular el área\ny el perímetro. En main crea un rectángulo de base 8 y altura 5 y muestra ambos\nresultados.",
                    solucion: `public class E04_MetodosBasicos_Resuelto {

    static class Rectangulo {
        double base;
        double altura;

        Rectangulo(double base, double altura) {
            this.base = base;
            this.altura = altura;
        }

        double calcularArea() {
            return base * altura;
        }

        double calcularPerimetro() {
            return 2 * (base + altura);
        }
    }

    public static void main(String[] args) {
        Rectangulo rectangulo = new Rectangulo(8, 5);

        System.out.println("Area: " + rectangulo.calcularArea());
        System.out.println("Perimetro: " + rectangulo.calcularPerimetro());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Clase Mascota",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define una clase Mascota con nombre (String), edad\n(int) y vacunada (boolean). Crea dos mascotas, una vacunada y otra no, y\nmuestra todos sus datos.",
                    solucion: `public class E05_ClaseMascota_Resuelto {

    static class Mascota {
        String nombre;
        int edad;
        boolean vacunada;
    }

    public static void main(String[] args) {
        Mascota mascota1 = new Mascota(), mascota2 = new Mascota();

        mascota1.nombre = "Luna";
        mascota1.edad = 3;
        mascota1.vacunada = true;

        mascota2.nombre = "Toby";
        mascota2.edad = 1;
        mascota2.vacunada = false;

        System.out.println(mascota1.nombre + ", " + mascota1.edad + " años, vacunada: " + mascota1.vacunada);
        System.out.println(mascota2.nombre + ", " + mascota2.edad + " años, vacunada: " + mascota2.vacunada);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Objeto Alumno Teclado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lee por teclado el nombre y la nota de un alumno, guárdalos en un objeto\nAlumno y muestra si ha aprobado (nota mayor o igual que 5).",
                    solucion: `import java.util.Scanner;

public class E06_ObjetoAlumnoTeclado_Resuelto {

    static class Alumno {
        String nombre;
        double nota;
    }

    public static void main(String[] args) {
        Scanner teclado;
        Alumno alumno;
        teclado = new Scanner(System.in);
        alumno = new Alumno();

        System.out.print("Nombre del alumno: ");
        alumno.nombre = teclado.nextLine();
        System.out.print("Nota: ");
        alumno.nota = teclado.nextDouble();

        if (alumno.nota >= 5) {
            System.out.println(alumno.nombre + " ha aprobado con " + alumno.nota);
        } else {
            System.out.println(alumno.nombre + " ha suspendido con " + alumno.nota);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Referencias de Objetos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un objeto Persona llamado original y una segunda\nvariable alias que apunte al mismo objeto. Cambia la edad usando alias\ny muestra la de original. Después crea otra con new y comprueba\nque no cambia.",
                    solucion: `public class E07_ReferenciasDeObjetos_Resuelto {

    static class Persona {
        String nombre;
        int edad;
    }

    public static void main(String[] args) {
        Persona original = new Persona(), alias = original, otra = new Persona();

        original.nombre = "Ana";
        original.edad = 20;

        otra.nombre = "Ana";
        otra.edad = 20;

        alias.edad = 30;

        System.out.println("original.edad = " + original.edad);
        System.out.println("alias.edad = " + alias.edad);
        System.out.println("otra.edad = " + otra.edad);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 To String Persona",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Sobrescribe toString en la clase Persona para que devuelva el\ntexto Persona{nombre=Ana, edad=20}. Imprime el objeto directamente con\nprintln.",
                    solucion: `public class E08_ToStringPersona_Resuelto {

    static class Persona {
        String nombre;
        int edad;

        @Override
        public String toString() {
            return "Persona{nombre=" + nombre + ", edad=" + edad + "}";
        }
    }

    public static void main(String[] args) {
        Persona persona = new Persona();

        persona.nombre = "Ana";
        persona.edad = 20;

        System.out.println(persona);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Metodos de Estado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea una clase Luz con un atributo booleano encendida y los\nmétodos encender, apagar y alternar. Úsalos en main y\nmuestra el estado después de cada llamada.",
                    solucion: `public class E09_MetodosDeEstado_Resuelto {

    static class Luz {
        boolean encendida;

        void encender() {
            encendida = true;
        }

        void apagar() {
            encendida = false;
        }

        void alternar() {
            encendida = !encendida;
        }
    }

    public static void main(String[] args) {
        Luz luz = new Luz();

        luz.encender();
        System.out.println("Tras encender: " + luz.encendida);
        luz.apagar();
        System.out.println("Tras apagar: " + luz.encendida);
        luz.alternar();
        System.out.println("Tras alternar: " + luz.encendida);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Objeto Como Parametro",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe dos métodos estáticos en la clase del ejercicio:\nmostrarPersona(Persona) que imprime nombre y edad, y\ncumplirAnios(Persona) que suma 1 a la edad. Llama a ambos desde main y\ncomprueba que la edad cambia fuera del método.",
                    solucion: `public class E10_ObjetoComoParametro_Resuelto {

    static class Persona {
        String nombre;
        int edad;
    }

    static void mostrarPersona(Persona persona) {
        System.out.println(persona.nombre + " tiene " + persona.edad + " años");
    }

    static void cumplirAnios(Persona persona) {
        persona.edad++;
    }

    public static void main(String[] args) {
        Persona persona = new Persona();

        persona.nombre = "Ana";
        persona.edad = 20;

        mostrarPersona(persona);
        cumplirAnios(persona);
        mostrarPersona(persona);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT5 · POO, excepciones e I/O",
            nivel: "Intermedio",
            slug: "excepciones",
            orden: 16,
            titulo: "Excepciones",
            resumen: "manejar errores en tiempo de ejecucion con try-catch-finally,\nthrow, throws y excepciones propias, sin detener todo el programa.\nSe apoya en temas previos: Inte",
            lecturaMin: 27,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Excepciones",
                },
                {
                    kind: "p",
                    texto: "manejar errores en tiempo de ejecucion con try-catch-finally,\nthrow, throws y excepciones propias, sin detener todo el programa.\nSe apoya en temas previos: Integer.parseInt (UT3), arrays (UT4) y\nencapsulamiento (Cuenta en POO basica).",
                },
                {
                    kind: "p",
                    texto: "Orden de estudio: : que es una excepcion y tipos habituales. : try, catch y finally. : throw, throws y clases propias. : validacion de negocio en una Cuenta. : menu de repaso del subtema.",
                },
                {
                    kind: "p",
                    texto: "Practica: ejercicios E01 a E14 en ejercicios/ y el proyecto practicas/ejemplointernoexcepciones/.",
                },
                {
                    kind: "code",
                    archivo: "U01_Excepciones.java",
                    codigo: `public class U01_Excepciones {

    public static void main(String[] args) {
        System.out.println("Excepciones, orden de estudio:");
        System.out.println("  1. U02_ExcepcionesConceptos");
        System.out.println("  2. U03_TryCatchFinally");
        System.out.println("  3. U04_ThrowThrowsYExcepcionesPropias");
        System.out.println("  4. U05_ExcepcionesYPooDemo");
        System.out.println("  5. U06_Repaso");
        System.out.println("Practica: ejercicios/ (E01 a E14) + ejemplointernoexcepciones");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Excepciones Conceptos",
                },
                {
                    kind: "p",
                    texto: "ver fallos en tiempo de ejecucion (el codigo compila, pero al correr puede\nromper) y reconocer las excepciones mas usadas en este subtema, enlazando con parseo de\nStrings (UT3), division y arrays (UT4).",
                },
                {
                    kind: "p",
                    texto: "Indice: . Siguiente: .",
                },
                {
                    kind: "code",
                    archivo: "U02_ExcepcionesConceptos.java",
                    codigo: `public class U02_ExcepcionesConceptos {

    public static void main(String[] args) {
        int dividendo, resultado;
        String texto;
        int[] numeros;

        dividendo = 10;
        texto = null;
        numeros = new int[] {10, 20};

        System.out.println("EXCEPCIONES: CONCEPTOS\\n");

        /*
         * Sin try-catch el programa se detiene y muestra el stack trace.
         * Aqui capturamos para poder ver varios tipos en la misma demo.
         */
        System.out.println("1) NumberFormatException (UT3: Integer.parseInt)");
        try {
            Integer.parseInt("abc");
        } catch (NumberFormatException e) {
            System.out.println("   Capturado: " + e.getClass().getSimpleName());
            System.out.println("   Mensaje: " + e.getMessage());
        }
        System.out.println();

        System.out.println("2) ArithmeticException (division entera entre cero)");
        try {
            resultado = dividendo / 0;
            System.out.println(resultado);
        } catch (ArithmeticException e) {
            System.out.println("   Capturado: " + e.getClass().getSimpleName());
            System.out.println("   Mensaje: " + e.getMessage());
        }
        System.out.println();

        System.out.println("3) NullPointerException (usar un String null)");
        try {
            System.out.println(texto.length());
        } catch (NullPointerException e) {
            System.out.println("   Capturado: " + e.getClass().getSimpleName());
            System.out.println("   Mensaje: " + e.getMessage());
        }
        System.out.println();

        /*
         * Posiciones => [0][1]
         * Valores    => [10][20]
         * numeros[5] no existe -> ArrayIndexOutOfBoundsException
         */
        System.out.println("4) ArrayIndexOutOfBoundsException (UT4 arrays)");
        try {
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("   Capturado: " + e.getClass().getSimpleName());
            System.out.println("   Mensaje: " + e.getMessage());
        }

        System.out.println("\\nResumen:");
        System.out.println("  NumberFormatException           -> parseo incorrecto");
        System.out.println("  ArithmeticException             -> division entre cero");
        System.out.println("  NullPointerException            -> objeto null");
        System.out.println("  ArrayIndexOutOfBoundsException  -> indice invalido");
        System.out.println("\\nSiguiente: U03_TryCatchFinally");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Try Catch Finally",
                },
                {
                    kind: "p",
                    texto: "capturar errores en tiempo de ejecucion sin detener todo el programa y ejecutar\ncodigo de limpieza con finally. Con varios catch, el orden va de lo mas\nconcreto a lo mas general. La entrada por teclado sigue el estilo de UT3 (Scanner\nmas parseInt).",
                },
                {
                    kind: "p",
                    texto: "Indice: . Anterior: . Siguiente: .",
                },
                {
                    kind: "code",
                    archivo: "U03_TryCatchFinally.java",
                    codigo: `import java.util.Scanner;

public class U03_TryCatchFinally {

    public static void main(String[] args) {
        System.out.println("TRY - CATCH - FINALLY\\n");

        ejemploBasico();
        System.out.println();

        ejemploMultiplesCatch("20", "0");
        ejemploMultiplesCatch("hola", "5");
        System.out.println();

        ejemploFinally();
        System.out.println();

        ejemploCatchGenerico();
        System.out.println();

        ejemploScanner();
    }

    private static void ejemploBasico() {
        int resultado;

        System.out.println("1) TRY-CATCH BASICO (division entre cero)");
        try {
            resultado = 10 / 0;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        }
    }

    private static void ejemploMultiplesCatch(String textoNumero, String textoDivisor) {
        int numero, divisor, resultado;

        System.out.println("2) VARIOS CATCH con entradas: " + textoNumero + " y " + textoDivisor);
        /*
         * Java entra en el primer catch que coincida.
         * Orden: de mas concreto a mas general.
         */
        try {
            numero = Integer.parseInt(textoNumero);
            divisor = Integer.parseInt(textoDivisor);
            resultado = numero / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error: debes escribir numeros validos.");
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        }
    }

    private static void ejemploFinally() {
        int valor;

        System.out.println("3) FINALLY (siempre se ejecuta)");
        try {
            System.out.println("Dentro del try.");
            valor = 5 / 0;
            System.out.println(valor);
        } catch (ArithmeticException e) {
            System.out.println("Se capturo: " + e.getClass().getSimpleName());
        } finally {
            System.out.println("finally: bloque de limpieza o cierre de operacion.");
        }
    }

    private static void ejemploCatchGenerico() {
        System.out.println("4) CATCH GENERICO (Exception), util al empezar (ejercicios E01 a E04)");
        try {
            Integer.parseInt("xyz");
        } catch (Exception e) {
            System.out.println("Error controlado: " + e.getClass().getSimpleName()
                    + " -> " + e.getMessage());
        }
    }

    private static void ejemploScanner() {
        Scanner teclado = new Scanner(System.in);
        String linea;
        int numero;

        System.out.println("5) SCANNER + parseInt (estilo UT3)");
        System.out.print("Escribe un entero --> ");
        linea = teclado.nextLine().trim();
        try {
            numero = Integer.parseInt(linea);
            System.out.println("Numero leido: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("No es un entero valido: \\"" + linea + "\\"");
        } finally {
            System.out.println("finally: fin de la lectura.");
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Throw Throws y Excepciones Propias",
                },
                {
                    kind: "p",
                    texto: "lanzar excepciones cuando una regla de negocio no se cumple y declarar metodos\nque pueden fallar con throws.",
                },
                {
                    kind: "p",
                    texto: "Unchecked ( y subclases, por ejemplo ): no obligan a throws ni a capturar.",
                },
                {
                    kind: "p",
                    texto: "Checked (extienden pero no RuntimeException): el compilador exige try-catch o throws en la cabecera del metodo.",
                },
                {
                    kind: "code",
                    archivo: "U04_ThrowThrowsYExcepcionesPropias/EdadInvalidaException.java",
                    codigo: `public class EdadInvalidaException extends Exception {

    public EdadInvalidaException(String mensaje) {
        super(mensaje);
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U04_ThrowThrowsYExcepcionesPropias/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        System.out.println("THROW, THROWS Y EXCEPCIONES PROPIAS\\n");

        ejemploThrowUnchecked(150);
        ejemploThrowUnchecked(-5);
        System.out.println();

        ejemploThrowsChecked(25);
        ejemploThrowsChecked(-3);
        System.out.println();

        ejemploDivisionConReglas(150, 3);
        ejemploDivisionConReglas(50, 2);
    }

    private static void ejemploThrowUnchecked(int descuento) {
        System.out.println("1) THROW unchecked (IllegalArgumentException)");
        System.out.println("   Descuento: " + descuento);
        try {
            validarDescuento(descuento);
            System.out.println("   Descuento aceptado.");
        } catch (IllegalArgumentException e) {
            System.out.println("   Error: " + e.getMessage());
        }
    }

    private static void validarDescuento(int descuento) {
        if (descuento < 0 || descuento > 100) {
            throw new IllegalArgumentException("El descuento debe estar entre 0 y 100.");
        }
    }

    private static void ejemploThrowsChecked(int edad) {
        System.out.println("2) THROWS checked (excepcion propia EdadInvalidaException)");
        System.out.println("   Edad: " + edad);
        try {
            validarEdad(edad);
            System.out.println("   Edad valida.");
        } catch (EdadInvalidaException e) {
            System.out.println("   Error: " + e.getMessage());
        }
    }

    private static void validarEdad(int edad) throws EdadInvalidaException {
        if (edad < 0 || edad > 120) {
            throw new EdadInvalidaException("Edad fuera de rango (0-120).");
        }
    }

    private static void ejemploDivisionConReglas(int dividendo, int divisor) {
        double resultado;

        System.out.println("3) Varias reglas con throw (como E11)");
        System.out.println("   Operacion: " + dividendo + " / " + divisor);
        try {
            resultado = dividirConReglas(dividendo, divisor);
            System.out.println("   Resultado: " + resultado);
        } catch (IllegalArgumentException e) {
            System.out.println("   Error de validacion: " + e.getMessage());
        } finally {
            System.out.println("   finally: fin del ejemplo.");
        }
    }

    private static double dividirConReglas(int dividendo, int divisor) {
        if (divisor == 0) {
            throw new IllegalArgumentException("El divisor no puede ser cero.");
        }
        if (dividendo <= 0) {
            throw new IllegalArgumentException("El dividendo debe ser positivo.");
        }
        if (dividendo <= 100) {
            throw new IllegalArgumentException("El dividendo debe ser mayor que 100.");
        }
        return (double) dividendo / divisor;
    }

    /** Excepcion propia COMPROBADA: extiende Exception. */
    static class EdadInvalidaException extends Exception {

        public EdadInvalidaException(String mensaje) {
            super(mensaje);
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Excepciones y Poo Demo",
                },
                {
                    kind: "p",
                    texto: "combinar encapsulamiento (private saldo) con throw y\ntry-catch-finally. Si el importe no es valido o no hay saldo,\nCuenta.retirar(double) lanza .",
                },
                {
                    kind: "p",
                    texto: "Puente con el encapsulamiento de u01poobasica/teoria. Practica: E14_CuentaRetirar y ejemplointernoexcepciones.",
                },
                {
                    kind: "code",
                    archivo: "U05_ExcepcionesYPooDemo/Cuenta.java",
                    codigo: `public class Cuenta {
    private final String titular;
    private double saldo;

    Cuenta(String titular, double saldoInicial) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    public String getTitular() {
        return titular;
    }

    public double getSaldo() {
        return saldo;
    }

    /**
     * Resta importe del saldo o lanza IllegalArgumentException si el importe es
     * menor o igual que cero o si el saldo no alcanza.
     */
    public void retirar(double importe) {
        if (importe <= 0) {
            throw new IllegalArgumentException("El importe debe ser positivo.");
        }
        if (importe > saldo) {
            throw new IllegalArgumentException(
                    "Saldo insuficiente (saldo=" + saldo + ", importe=" + importe + ").");
        }
        saldo -= importe;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U05_ExcepcionesYPooDemo/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Cuenta cuenta;

        cuenta = new Cuenta("Daniel", 100.0);
        System.out.println("Cuenta de " + cuenta.getTitular() + ", saldo inicial: " + cuenta.getSaldo());

        intentarRetiro(cuenta, 30);
        intentarRetiro(cuenta, -5);
        intentarRetiro(cuenta, 200);
        System.out.println("Saldo final: " + cuenta.getSaldo());
    }

    private static void intentarRetiro(Cuenta cuenta, double importe) {
        System.out.println("\\nIntentando retirar " + importe + "...");
        try {
            cuenta.retirar(importe);
            System.out.println("OK. Saldo ahora: " + cuenta.getSaldo());
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("finally: operacion de retiro cerrada.");
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Repaso",
                },
                {
                    kind: "p",
                    texto: "repasar con un menu (boolean continuar mas do-while mas\nswitch) todo lo visto en U02 a U05: excepciones habituales, varios catch,\nfinally, throw unchecked, throws checked con excepcion propia y\nvalidacion de negocio en una clase.",
                },
                {
                    kind: "p",
                    texto: "Cada opcion llama a un metodo con su truco de examen. Salir pone continuar a false. Practica: ejercicios E01 a E14 de ejercicios/.",
                },
                {
                    kind: "p",
                    texto: "Indice: . Anterior: .",
                },
                {
                    kind: "code",
                    archivo: "U06_Repaso/Cuenta.java",
                    codigo: `public class Cuenta {
    private double saldo;

    Cuenta(double saldoInicial) {
        this.saldo = saldoInicial;
    }

    public double getSaldo() {
        return saldo;
    }

    public void retirar(double importe) {
        if (importe <= 0) {
            throw new IllegalArgumentException("El importe debe ser positivo.");
        }
        if (importe > saldo) {
            throw new IllegalArgumentException("Saldo insuficiente.");
        }
        saldo -= importe;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U06_Repaso/EdadInvalidaException.java",
                    codigo: `public class EdadInvalidaException extends Exception {

    public EdadInvalidaException(String mensaje) {
        super(mensaje);
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U06_Repaso/Main.java",
                    codigo: `import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean continuar;
        int opcion;

        continuar = true;
        do {
            System.out.println(""
                    + "\\nOpciones del menu de repaso\\n"
                    + "[1] - Excepciones habituales.\\n"
                    + "[2] - Varios catch: de concreto a general.\\n"
                    + "[3] - Finally: siempre se ejecuta.\\n"
                    + "[4] - Throw unchecked (IllegalArgumentException).\\n"
                    + "[5] - Throws checked con excepcion propia.\\n"
                    + "[6] - Excepciones y POO (Cuenta).\\n"
                    + "[0] - Salir.\\n");
            System.out.print("Opcion: ");

            if (!teclado.hasNextInt()) {
                System.out.println("Escribe un numero de opcion.");
                teclado.next();
                opcion = -1;
            } else {
                opcion = teclado.nextInt();
            }

            switch (opcion) {
                case 1:
                    repasoExcepcionesHabituales();
                    break;
                case 2:
                    repasoVariosCatch();
                    break;
                case 3:
                    repasoFinally();
                    break;
                case 4:
                    repasoThrowUnchecked();
                    break;
                case 5:
                    repasoThrowsChecked();
                    break;
                case 6:
                    repasoExcepcionesYPoo();
                    break;
                case 0:
                    System.out.println("Listo. Suerte con las excepciones.");
                    continuar = false;
                    break;
                default:
                    System.out.println("Opcion no valida.");
                    break;
            }
        } while (continuar);
    }

    /**
     * U02: los cuatro tipos mas habituales.
     */
    public static void repasoExcepcionesHabituales() {
        String texto;
        int[] numeros;

        System.out.println("\\n1. Excepciones habituales");
        texto = null;
        numeros = new int[] {10, 20};

        try {
            Integer.parseInt("abc");
        } catch (NumberFormatException e) {
            System.out.println("parseInt(\\"abc\\") -> " + e.getClass().getSimpleName());
        }
        try {
            System.out.println(10 / 0);
        } catch (ArithmeticException e) {
            System.out.println("10 / 0 -> " + e.getClass().getSimpleName());
        }
        try {
            System.out.println(texto.length());
        } catch (NullPointerException e) {
            System.out.println("null.length() -> " + e.getClass().getSimpleName());
        }
        try {
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("numeros[5] -> " + e.getClass().getSimpleName());
        }
        System.out.println("TRUCO: compila bien, falla al ejecutar (tiempo de ejecucion).");
    }

    /**
     * U03: el primer catch que coincide gana.
     */
    public static void repasoVariosCatch() {
        String[] entradas;
        int numero, indice;

        System.out.println("\\n2. Varios catch");
        entradas = new String[] {"5", "0", "x"};
        for (indice = 0; indice < entradas.length; indice++) {
            try {
                numero = 100 / Integer.parseInt(entradas[indice]);
                System.out.println("100 / " + entradas[indice] + " = " + numero);
            } catch (NumberFormatException e) {
                System.out.println("\\"" + entradas[indice] + "\\" no es un numero.");
            } catch (ArithmeticException e) {
                System.out.println("\\"" + entradas[indice] + "\\" provoca division entre cero.");
            }
        }
        System.out.println("TRUCO: de lo mas concreto a lo mas general (Exception al final).");
    }

    /**
     * U03: finally se ejecuta con o sin error.
     */
    public static void repasoFinally() {
        System.out.println("\\n3. Finally");
        intentarDividir(10, 2);
        intentarDividir(10, 0);
        System.out.println("TRUCO: finally cierra recursos y mensajes de fin de operacion.");
    }

    private static void intentarDividir(int dividendo, int divisor) {
        System.out.println("Dividir " + dividendo + " entre " + divisor);
        try {
            System.out.println("Resultado: " + dividendo / divisor);
        } catch (ArithmeticException e) {
            System.out.println("Error: division entre cero.");
        } finally {
            System.out.println("finally: fin del intento.");
        }
    }

    /**
     * U04: throw con RuntimeException; no obliga a capturar.
     */
    public static void repasoThrowUnchecked() {
        System.out.println("\\n4. Throw unchecked");
        try {
            validarDescuento(150);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("TRUCO: throw lanza el objeto; throws solo avisa en la cabecera.");
    }

    private static void validarDescuento(int descuento) {
        if (descuento < 0 || descuento > 100) {
            throw new IllegalArgumentException("El descuento debe estar entre 0 y 100.");
        }
    }

    /**
     * U04: excepcion propia comprobada; el compilador obliga a gestionarla.
     */
    public static void repasoThrowsChecked() {
        System.out.println("\\n5. Throws checked");
        try {
            validarEdad(-3);
        } catch (EdadInvalidaException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("TRUCO: extends Exception = checked (try-catch o throws obligatorio).");
        System.out.println("TRUCO: extends RuntimeException = unchecked.");
    }

    private static void validarEdad(int edad) throws EdadInvalidaException {
        if (edad < 0 || edad > 120) {
            throw new EdadInvalidaException("Edad fuera de rango (0-120).");
        }
    }

    /**
     * U05: la regla de negocio vive en la clase; main solo orquesta.
     */
    public static void repasoExcepcionesYPoo() {
        Cuenta cuenta;

        System.out.println("\\n6. Excepciones y POO");
        cuenta = new Cuenta(100);
        try {
            cuenta.retirar(40);
            System.out.println("Saldo tras retirar 40: " + cuenta.getSaldo());
            cuenta.retirar(200);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("finally: operacion cerrada. Saldo: " + cuenta.getSaldo());
        }
        System.out.println("TRUCO: el atributo es private; solo retirar() lo cambia.");
    }

    /** Excepcion propia comprobada. */
    static class EdadInvalidaException extends Exception {

        public EdadInvalidaException(String mensaje) {
            super(mensaje);
        }
    }

    /** Cuenta minima con saldo encapsulado. */
    static class Cuenta {
        private double saldo;

        Cuenta(double saldoInicial) {
            this.saldo = saldoInicial;
        }

        public double getSaldo() {
            return saldo;
        }

        public void retirar(double importe) {
            if (importe <= 0) {
                throw new IllegalArgumentException("El importe debe ser positivo.");
            }
            if (importe > saldo) {
                throw new IllegalArgumentException("Saldo insuficiente.");
            }
            saldo -= importe;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Number Format",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Convierte el texto \"abc\" a entero con Integer.parseInt dentro de un\r\ntry. Captura el fallo con UN solo catch de NumberFormatException y\r\nmuestra un mensaje claro.",
                    solucion: `public class E01_NumberFormat_Resuelto {

    public static void main(String[] args) {
        int numero;

        try {
            numero = Integer.parseInt("abc");
            System.out.println("Numero leido: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("Error controlado: " + e.getClass().getSimpleName());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Aritmetica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Divide 10 entre 0 dentro de un try. Captura ArithmeticException\r\ncon UN solo catch y muestra un mensaje claro.",
                    solucion: `public class E02_Aritmetica_Resuelto {

    public static void main(String[] args) {
        int dividendo, divisor, resultado;

        dividendo = 10;
        divisor = 0;
        try {
            resultado = dividendo / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error controlado: no se puede dividir entre cero.");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Array Indice",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Accede a la posicion 5 de un array de tres elementos dentro de un try.\r\nCaptura ArrayIndexOutOfBoundsException con UN solo catch y muestra un\r\nmensaje claro.",
                    solucion: `public class E03_ArrayIndice_Resuelto {

    public static void main(String[] args) {
        int[] numeros;

        numeros = new int[] {1, 2, 3};
        try {
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango. Longitud del array: " + numeros.length);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Parse o Division",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Convierte el texto \"0\" a entero y usalo como divisor de 10 dentro de un\r\ntry. Anade VARIOS catch (al menos dos) para NumberFormatException y\r\nArithmeticException, con mensajes distintos.",
                    solucion: `public class E04_ParseODivision_Resuelto {

    public static void main(String[] args) {
        String texto;
        int numero, resultado;

        texto = "0";
        try {
            numero = Integer.parseInt(texto);
            resultado = 10 / numero;
            System.out.println("Resultado: " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico.");
        } catch (ArithmeticException e) {
            System.out.println("Error aritmetico: division entre cero.");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Null o Indice",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un metodo consultar(String texto, int[] valores, int posicion) con un\r\ntry que lea la longitud del texto y un valor del array. Captura\r\nNullPointerException y ArrayIndexOutOfBoundsException con mensajes\r\ndistintos. Llamalo con (null, valores, 0) y con (\"hola\", valores, 2).",
                    solucion: `public class E05_NullOIndice_Resuelto {

    public static void main(String[] args) {
        int[] valores;

        valores = new int[] {1};
        consultar(null, valores, 0);
        consultar("hola", valores, 2);
    }

    private static void consultar(String texto, int[] valores, int posicion) {
        try {
            System.out.println("Longitud del texto: " + texto.length());
            System.out.println("Valor: " + valores[posicion]);
        } catch (NullPointerException e) {
            System.out.println("Referencia nula: el texto no existe.");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango: " + posicion);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Parse o Indice",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un metodo leerValor(String texto, int[] valores) que convierta el\r\ntexto en posicion y muestre ese elemento del array. Captura NumberFormatException y\r\nArrayIndexOutOfBoundsException con mensajes distintos. Llamalo con \"hola\" y con \"3\"\r\nsobre un array de una posicion.",
                    solucion: `public class E06_ParseOIndice_Resuelto {

    public static void main(String[] args) {
        int[] valores;

        valores = new int[] {1};
        leerValor("hola", valores);
        leerValor("3", valores);
    }

    private static void leerValor(String texto, int[] valores) {
        int posicion;

        try {
            posicion = Integer.parseInt(texto);
            System.out.println("Valor en la posicion " + posicion + ": " + valores[posicion]);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico: \\"" + texto + "\\"");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango para el texto: \\"" + texto + "\\"");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Finally Lectura Numerica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Convierte el texto \"456\" a entero dentro de un try. Captura\r\nNumberFormatException y anade un finally que SIEMPRE muestre un mensaje\r\nfinal.",
                    solucion: `public class E07_FinallyLecturaNumerica_Resuelto {

    public static void main(String[] args) {
        String texto;
        int numero;

        texto = "456";
        try {
            numero = Integer.parseInt(texto);
            System.out.println("Numero leido: " + numero);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico.");
        } finally {
            System.out.println("Finally: fin de la lectura.");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Finally Division",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un metodo dividir(int dividendo, int divisor) con try,\r\ncatch de ArithmeticException y finally. Llamalo con (100, 5)\r\ny con (100, 0) para comprobar que el finally se ejecuta en ambos casos.",
                    solucion: `public class E08_FinallyDivision_Resuelto {

    public static void main(String[] args) {
        dividir(100, 5);
        dividir(100, 0);
    }

    private static void dividir(int dividendo, int divisor) {
        int resultado;

        System.out.println("\\nDividir " + dividendo + " entre " + divisor);
        try {
            resultado = dividendo / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error aritmetico: division entre cero.");
        } finally {
            System.out.println("Finally: fin de la operacion.");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Finally Parse Division",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un metodo calcular(String texto) que convierta el texto a entero y\r\ncalcule 10 / numero. Usa varios catch (NumberFormatException y\r\nArithmeticException) y un finally. Pruebalo con \"2\", \"0\" y \"x\".",
                    solucion: `public class E09_FinallyParseDivision_Resuelto {

    public static void main(String[] args) {
        calcular("2");
        calcular("0");
        calcular("x");
    }

    private static void calcular(String texto) {
        int numero, resultado;

        System.out.println("\\nEntrada: " + texto);
        try {
            numero = Integer.parseInt(texto);
            resultado = 10 / numero;
            System.out.println("10 / " + numero + " = " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error de formato numerico.");
        } catch (ArithmeticException e) {
            System.out.println("Error aritmetico: division entre cero.");
        } finally {
            System.out.println("Finally: fin del intento.");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Finally Null Indice",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un metodo leer(String texto, int[] valores, int posicion) que muestre\r\nla primera letra del texto y un valor del array. Captura NullPointerException y\r\nArrayIndexOutOfBoundsException y anade un finally. Llamalo con un caso\r\ncorrecto, uno con texto null y uno con posicion fuera de rango.",
                    solucion: `public class E10_FinallyNullIndice_Resuelto {

    public static void main(String[] args) {
        int[] valores;

        valores = new int[] {1, 2};
        leer("java", valores, 0);
        leer(null, valores, 0);
        leer("java", valores, 9);
    }

    private static void leer(String texto, int[] valores, int posicion) {
        char letra;

        System.out.println("\\nLeer posicion " + posicion);
        try {
            letra = texto.charAt(0);
            System.out.println("Primera letra: " + letra);
            System.out.println("Valor: " + valores[posicion]);
        } catch (NullPointerException e) {
            System.out.println("Referencia nula: el texto no existe.");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indice fuera de rango: " + posicion);
        } finally {
            System.out.println("Finally: fin de la lectura.");
        }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT5 · POO, excepciones e I/O",
            nivel: "Intermedio",
            slug: "ficheros-io",
            orden: 17,
            titulo: "Ficheros e I/O",
            resumen: "entender que es un fichero, como se representa una ruta,\nque son los streams, por que se usa try-with-resources y que tipos\nde fichero existen antes de entrar e",
            lecturaMin: 18,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Ficheros",
                },
                {
                    kind: "p",
                    texto: "entender que es un fichero, como se representa una ruta,\nque son los streams, por que se usa try-with-resources y que tipos\nde fichero existen antes de entrar en texto, objeto y binario.",
                },
                {
                    kind: "code",
                    archivo: "U01_Ficheros.java",
                    codigo: `import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class U01_Ficheros {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO_PRUEBA = CARPETA_DEMO + "/conceptos_prueba.txt";

	public static void main(String[] args) {
		System.out.println("FICHEROS: CONCEPTOS BASE\\n");

		explicarPersistencia();
		consultarRutaConFile();
		consultarRutaConPath();
		demostrarTryWithResources();
		resumirTiposDeFichero();
	}

	private static void explicarPersistencia() {
		System.out.println("1) QUE ES UN FICHERO Y PARA QUE SIRVE");
		/*
		 * Hasta ahora las variables viven en la RAM: al cerrar el programa, se pierden.
		 * Un fichero guarda datos en disco de forma persistente.
		 *
		 * Entrada (input)  -> leer del fichero hacia el programa.
		 * Salida (output)  -> escribir del programa hacia el fichero.
		 *
		 * En Java el paquete principal es java.io (y java.nio.file para rutas modernas).
		 */
		System.out.println("   Los datos en variables se pierden al terminar el programa.");
		System.out.println("   Un fichero permite guardar y recuperar informacion en disco.");
		System.out.println("   I/O = Input/Output (entrada y salida de datos).");
		System.out.println();
	}

	private static void consultarRutaConFile() {
		File fichero;
		File carpeta;

		System.out.println("2) RUTA Y CLASE File");
		/*
		 * La ruta es un String. Puede ser relativa al directorio desde el que ejecutas
		 * el programa (en el IDE suele ser la raiz del proyecto java/).
		 *
		 * File NO lee ni escribe contenido: representa un fichero o carpeta en disco
		 * y permite consultar exists(), length(), getName(), delete()...
		 */
		fichero = new File(FICHERO_PRUEBA);
		carpeta = new File(CARPETA_DEMO);

		System.out.println("   Ruta relativa: " + FICHERO_PRUEBA);
		System.out.println("   Existe el fichero? " + fichero.exists());
		System.out.println("   Nombre: " + fichero.getName());
		System.out.println("   Es directorio la carpeta? " + carpeta.isDirectory());
		System.out.println("   Ruta absoluta: " + fichero.getAbsolutePath());
		System.out.println();
	}

	private static void consultarRutaConPath() {
		Path carpeta;
		Path fichero;

		System.out.println("3) CLASE Path Y Files (NIO)");
		/*
		 * Path.of(ruta) es la forma moderna de trabajar con rutas.
		 * Files ofrece utilidades: crear carpetas, borrar, leer todo el fichero...
		 */
		carpeta = Path.of(CARPETA_DEMO);
		fichero = Path.of(FICHERO_PRUEBA);

		try {
			Files.createDirectories(carpeta);
			System.out.println("   Carpeta creada o ya existente: " + carpeta);
			System.out.println("   Existe? " + Files.exists(fichero));
		} catch (IOException e) {
			System.out.println("   Error con Path/Files: " + e.getMessage());
		}
		System.out.println();
	}

	private static void demostrarTryWithResources() {
		File creado;

		System.out.println("4) STREAMS, IOException Y try-with-resources");
		/*
		 * Al leer/escribir se abre un canal (stream) con el disco.
		 * Ese canal debe CERRARSE siempre, haya error o no.
		 *
		 * try (recurso) { ... } cierra automaticamente al salir del bloque.
		 * Las operaciones de I/O lanzan IOException: hay que capturarla o declarar throws.
		 */
		try (BufferedWriter bw = new BufferedWriter(new FileWriter(FICHERO_PRUEBA))) {
			bw.write("Dato de prueba para conceptos");
			System.out.println("   Fichero escrito con try-with-resources.");
		} catch (IOException e) {
			System.out.println("   IOException capturada: " + e.getMessage());
		}

		creado = new File(FICHERO_PRUEBA);
		if (creado.exists()) {
			System.out.println("   Tamano en bytes: " + creado.length());
			creado.delete();
			System.out.println("   Fichero de prueba borrado.");
		}
		System.out.println();
	}

	private static void resumirTiposDeFichero() {
		System.out.println("5) TIPOS DE FICHERO EN ESTE SUBTEMA");
		/*
		 * Texto   -> caracteres legibles (.txt). Clases: FileWriter, BufferedReader...
		 * Objeto  -> instancias Java serializadas (.obj). Clases: ObjectOutputStream...
		 * Binario -> bytes en bruto (.jpg, .bin). Clases: FileInputStream, DataOutputStream...
		 *
		 * Cada tipo se practica en su clase de teoria (U02, U03, U04).
		 */
		System.out.println("   TEXTO   -> humanos pueden leerlo. Ej: logs, listas, CSV simple.");
		System.out.println("            Clases: FileWriter, BufferedWriter, FileReader, BufferedReader");
		System.out.println();
		System.out.println("   OBJETO  -> guardas un objeto Java entero (serializacion).");
		System.out.println("            Clases: ObjectOutputStream, ObjectInputStream + Serializable");
		System.out.println();
		System.out.println("   BINARIO -> secuencia de bytes (imagenes, audio, datos primitivos).");
		System.out.println("            Clases: FileInputStream, FileOutputStream, DataInputStream...");
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Ficheros Texto",
                },
                {
                    kind: "p",
                    texto: "trabajar con archivos legibles por humanos (`.txt`) usando\nFileWriter, BufferedWriter, FileReader y BufferedReader.",
                },
                {
                    kind: "code",
                    archivo: "U02_FicherosTexto.java",
                    codigo: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class U02_FicherosTexto {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO = CARPETA_DEMO + "/demo_texto.txt";

	public static void main(String[] args) {
		System.out.println("FICHEROS DE TEXTO\\n");

		crearCarpetaDemo();
		crearYEscribir();
		anadirLinea();
		leer();
		borrar();
	}

	private static void crearCarpetaDemo() {
		try {
			Files.createDirectories(Path.of(CARPETA_DEMO));
		} catch (IOException e) {
			System.out.println("No se pudo crear la carpeta demo: " + e.getMessage());
		}
	}

	private static void crearYEscribir() {
		System.out.println("1) CREAR y ESCRIBIR (sobrescribe si el fichero ya existe)");
		/*
		 * FileWriter abre el fichero para escribir caracteres.
		 * BufferedWriter mejora el rendimiento y ofrece newLine().
		 * try-with-resources cierra el fichero automaticamente al salir del bloque.
		 */
		try (BufferedWriter bw = new BufferedWriter(new FileWriter(FICHERO))) {
			bw.write("Linea 1: Hola");
			bw.newLine();
			bw.write("Linea 2: Fichero de texto en Java");
			bw.newLine();
			bw.write("Linea 3: RA5 - entrada/salida");
			System.out.println("   Escritura completada en: " + FICHERO);
		} catch (IOException e) {
			System.out.println("   Error al escribir: " + e.getMessage());
		}
		System.out.println();
	}

	private static void anadirLinea() {
		System.out.println("2) ANADIR al final (append = true)");
		try (BufferedWriter bw = new BufferedWriter(new FileWriter(FICHERO, true))) {
			bw.newLine();
			bw.write("Linea 4: anadida con append");
			System.out.println("   Linea anadida.");
		} catch (IOException e) {
			System.out.println("   Error al anadir: " + e.getMessage());
		}
		System.out.println();
	}

	private static void leer() {
		System.out.println("3) LEER linea a linea");
		/*
		 * readLine() devuelve null cuando no quedan mas lineas.
		 * El while clasico de los ejercicios 4, 5 y 6 del subtema.
		 */
		try (BufferedReader br = new BufferedReader(new FileReader(FICHERO))) {
			String linea;
			while ((linea = br.readLine()) != null) {
				System.out.println("   " + linea);
			}
		} catch (IOException e) {
			System.out.println("   Error al leer: " + e.getMessage());
		}
		System.out.println();
	}

	private static void borrar() {
		System.out.println("4) BORRAR el fichero");
		File fichero = new File(FICHERO);
		/*
		 * delete() devuelve true si el fichero existia y se elimino.
		 * Alternativa moderna: Files.deleteIfExists(Path.of(FICHERO))
		 */
		if (fichero.exists() && fichero.delete()) {
			System.out.println("   Fichero borrado: " + FICHERO);
		} else {
			System.out.println("   No se pudo borrar (o no existia).");
		}
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Ficheros Objeto",
                },
                {
                    kind: "p",
                    texto: "guardar un objeto Java en disco con ObjectOutputStream,\nrecuperarlo con ObjectInputStream, actualizarlo y eliminar el fichero.",
                },
                {
                    kind: "p",
                    texto: "Conceptos previos: . Texto: .",
                },
                {
                    kind: "code",
                    archivo: "U03_FicherosObjeto.java",
                    codigo: `import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.nio.file.Files;
import java.nio.file.Path;

public class U03_FicherosObjeto {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO = CARPETA_DEMO + "/demo_alumno.obj";

	public static void main(String[] args) {
		System.out.println("FICHEROS DE OBJETO (SERIALIZACION)\\n");

		crearCarpetaDemo();
		AlumnoDemo original = new AlumnoDemo("Laura", 17, "1DAW");
		escribirObjeto(original);
		leerObjeto("2) LEER objeto recien guardado");
		modificarObjeto();
		leerObjeto("4) LEER objeto tras modificar");
		borrarFichero();
	}

	private static void crearCarpetaDemo() {
		try {
			Files.createDirectories(Path.of(CARPETA_DEMO));
		} catch (IOException e) {
			System.out.println("No se pudo crear la carpeta demo: " + e.getMessage());
		}
	}

	private static void escribirObjeto(AlumnoDemo alumno) {
		System.out.println("1) CREAR fichero y GUARDAR objeto");
		/*
		 * La clase debe implementar Serializable.
		 * ObjectOutputStream escribe el objeto en formato binario propio de Java.
		 * Si el fichero ya existe, writeObject lo SOBRESCRIBE por completo.
		 */
		try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(FICHERO))) {
			oos.writeObject(alumno);
			System.out.println("   Objeto guardado: " + alumno);
			System.out.println("   Ruta: " + FICHERO);
		} catch (IOException e) {
			System.out.println("   Error al escribir objeto: " + e.getMessage());
		}
		System.out.println();
	}

	private static void leerObjeto(String titulo) {
		System.out.println(titulo);
		try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(FICHERO))) {
			/*
			 * readObject() devuelve Object: hay que hacer cast al tipo real.
			 * Puede lanzar ClassNotFoundException si la clase no existe en el classpath.
			 */
			AlumnoDemo recuperado = (AlumnoDemo) ois.readObject();
			System.out.println("   Objeto leido: " + recuperado);
		} catch (IOException | ClassNotFoundException e) {
			System.out.println("   Error al leer objeto: " + e.getMessage());
		}
		System.out.println();
	}

	private static void modificarObjeto() {
		System.out.println("3) MODIFICAR objeto (leer -> cambiar -> volver a guardar)");
		/*
		 * No se puede editar un .obj linea a linea como un .txt.
		 * El flujo es: deserializar, cambiar el objeto en memoria y serializar de nuevo.
		 * El segundo writeObject sustituye todo el contenido anterior del fichero.
		 */
		try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(FICHERO))) {
			AlumnoDemo alumno = (AlumnoDemo) ois.readObject();
			System.out.println("   Antes de modificar: " + alumno);

			alumno.setEdad(18);
			alumno.setCurso("2DAW");

			try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(FICHERO))) {
				oos.writeObject(alumno);
			}
			System.out.println("   Despues de modificar y guardar: " + alumno);
		} catch (IOException | ClassNotFoundException e) {
			System.out.println("   Error al modificar: " + e.getMessage());
		}
		System.out.println();
	}

	private static void borrarFichero() {
		System.out.println("5) BORRAR el fichero de objeto");
		/*
		 * Borrar el fichero elimina el objeto del disco.
		 * No queda rastro del objeto hasta que vuelvas a serializarlo.
		 */
		File fichero = new File(FICHERO);
		if (fichero.exists() && fichero.delete()) {
			System.out.println("   Fichero borrado: " + FICHERO);
		} else {
			System.out.println("   No se pudo borrar (o no existia).");
		}
	}

	/*
	 * Clase serializable de ejemplo.
	 * serialVersionUID identifica la version del objeto guardado en disco.
	 * Los campos transient NO se guardan al serializar.
	 */
	static class AlumnoDemo implements Serializable {

		private static final long serialVersionUID = 1L;

		private String nombre;
		private int edad;
		private String curso;
		private transient int intentosLogin;

		AlumnoDemo(String nombre, int edad, String curso) {
			this.nombre = nombre;
			this.edad = edad;
			this.curso = curso;
			this.intentosLogin = 0;
		}

		void setEdad(int edad) {
			this.edad = edad;
		}

		void setCurso(String curso) {
			this.curso = curso;
		}

		@Override
		public String toString() {
			return "AlumnoDemo{nombre='" + nombre + "', edad=" + edad
					+ ", curso='" + curso + "', intentosLogin=" + intentosLogin + " (transient)}";
		}
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Ficheros Binarios",
                },
                {
                    kind: "p",
                    texto: "trabajar con bytes en bruto (imagenes, copias, datos primitivos)\nusando FileInputStream, FileOutputStream, DataInputStream\ny DataOutputStream.",
                },
                {
                    kind: "p",
                    texto: "Texto — caracteres legibles (readLine()).",
                },
                {
                    kind: "p",
                    texto: "Objeto — serializacion de instancias Java (writeObject()).",
                },
                {
                    kind: "p",
                    texto: "Binario — secuencia de bytes; no se lee con readLine().",
                },
                {
                    kind: "code",
                    archivo: "U04_FicherosBinarios.java",
                    codigo: `import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class U04_FicherosBinarios {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO_DATOS = CARPETA_DEMO + "/demo_datos.bin";
	private static final String FICHERO_COPIA = CARPETA_DEMO + "/demo_copia.bin";

	public static void main(String[] args) {
		System.out.println("FICHEROS BINARIOS\\n");

		crearCarpetaDemo();
		escribirDatosPrimitivos();
		leerDatosPrimitivos();
		copiarConBuffer();
		borrar();
	}

	private static void crearCarpetaDemo() {
		try {
			Files.createDirectories(Path.of(CARPETA_DEMO));
		} catch (IOException e) {
			System.out.println("No se pudo crear la carpeta demo: " + e.getMessage());
		}
	}

	private static void escribirDatosPrimitivos() {
		System.out.println("1) CREAR fichero binario con tipos primitivos");
		/*
		 * DataOutputStream escribe int, double, boolean, String (UTF)...
		 * en formato binario. No es un .txt legible.
		 */
		try (DataOutputStream dos = new DataOutputStream(new FileOutputStream(FICHERO_DATOS))) {
			dos.writeInt(42);
			dos.writeDouble(3.14);
			dos.writeBoolean(true);
			dos.writeUTF("Java binario");
			System.out.println("   Datos escritos en: " + FICHERO_DATOS);
		} catch (IOException e) {
			System.out.println("   Error al escribir: " + e.getMessage());
		}
		System.out.println();
	}

	private static void leerDatosPrimitivos() {
		System.out.println("2) LEER datos binarios (mismo orden que al escribir)");
		try (DataInputStream dis = new DataInputStream(new FileInputStream(FICHERO_DATOS))) {
			int entero = dis.readInt();
			double decimal = dis.readDouble();
			boolean activo = dis.readBoolean();
			String texto = dis.readUTF();
			System.out.println("   int: " + entero);
			System.out.println("   double: " + decimal);
			System.out.println("   boolean: " + activo);
			System.out.println("   String UTF: " + texto);
		} catch (IOException e) {
			System.out.println("   Error al leer: " + e.getMessage());
		}
		System.out.println();
	}

	private static void copiarConBuffer() {
		System.out.println("3) COPIAR bytes (como una imagen .jpg en ejercicios 7-9)");
		/*
		 * Para ficheros que no son texto ni objetos Java (imagenes, audio, PDF...)
		 * se copian byte a byte o con un buffer byte[].
		 * read() devuelve -1 cuando no quedan bytes.
		 */
		byte[] buffer = new byte[1024];
		try (FileInputStream fis = new FileInputStream(FICHERO_DATOS);
			 FileOutputStream fos = new FileOutputStream(FICHERO_COPIA)) {
			int leidos;
			while ((leidos = fis.read(buffer)) != -1) {
				fos.write(buffer, 0, leidos);
			}
			File copia = new File(FICHERO_COPIA);
			System.out.println("   Copia creada: " + FICHERO_COPIA);
			System.out.println("   Tamano bytes: " + copia.length());
		} catch (IOException e) {
			System.out.println("   Error al copiar: " + e.getMessage());
		}
		System.out.println();
	}

	private static void borrar() {
		System.out.println("4) BORRAR ficheros binarios");
		borrarSiExiste(FICHERO_DATOS);
		borrarSiExiste(FICHERO_COPIA);
	}

	private static void borrarSiExiste(String ruta) {
		File fichero = new File(ruta);
		if (fichero.exists() && fichero.delete()) {
			System.out.println("   Borrado: " + ruta);
		}
	}
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Repaso",
                },
                {
                    kind: "p",
                    texto: "Repaso I/O — escribir y leer un fichero de texto con NIO.",
                },
                {
                    kind: "code",
                    archivo: "U05_Repaso.java",
                    codigo: `import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class U05_Repaso {

    public static void main(String[] args) throws IOException {
        Path ruta = Path.of(System.getProperty("java.io.tmpdir"), "repaso-ficheros-ut5.txt");
        Files.writeString(ruta, "linea uno\\nlinea dos\\n", StandardCharsets.UTF_8);
        String contenido = Files.readString(ruta, StandardCharsets.UTF_8);
        System.out.println(contenido);
        Files.deleteIfExists(ruta);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Escribir una Linea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea la carpeta de trabajo y un fichero de texto salida_una_linea.txt con\r\nuna sola linea: \"Hola fichero\". Usa BufferedWriter con try-with-resources y\r\ncaptura IOException.",
                    solucion: `import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class E01_EscribirUnaLinea_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        Path carpeta;

        carpeta = Path.of(RUTA_BASE);
        try {
            Files.createDirectories(carpeta);
            try (BufferedWriter escritor =
                    new BufferedWriter(new FileWriter(RUTA_BASE + "/salida_una_linea.txt"))) {
                escritor.write("Hola fichero");
            }
            System.out.println("Fichero creado en " + RUTA_BASE);
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Escribir Varias Lineas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Escribe cinco lineas (\"Linea 1\" a \"Linea 5\") en salida_lineas.txt con\r\nBufferedWriter y un bucle. Este fichero lo usaran los ejercicios E03 a E10.",
                    solucion: `import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class E02_EscribirVariasLineas_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        Path carpeta;
        int numeroLinea;

        carpeta = Path.of(RUTA_BASE);
        try {
            Files.createDirectories(carpeta);
            try (BufferedWriter escritor =
                    new BufferedWriter(new FileWriter(RUTA_BASE + "/salida_lineas.txt"))) {
                for (numeroLinea = 1; numeroLinea <= 5; numeroLinea++) {
                    escritor.write("Linea " + numeroLinea);
                    escritor.newLine();
                }
            }
            System.out.println("Cinco lineas escritas.");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Anadir Linea Append",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Anade una linea al final de salida_lineas.txt sin borrar lo que ya hay.\r\nUsa el segundo parametro true (modo append) de FileWriter. Ejecuta antes\r\nE02.",
                    solucion: `import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class E03_AnadirLineaAppend_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        Path carpeta;

        carpeta = Path.of(RUTA_BASE);
        try {
            Files.createDirectories(carpeta);
            try (BufferedWriter escritor =
                    new BufferedWriter(new FileWriter(RUTA_BASE + "/salida_lineas.txt", true))) {
                escritor.write("Linea anadida en append");
                escritor.newLine();
            }
            System.out.println("Linea anadida al final.");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Leer Linea a Linea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lee salida_lineas.txt linea a linea con BufferedReader y muestra\r\ncada linea por consola. Comprueba antes que el fichero existe. Ejecuta antes E02.",
                    solucion: `import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;

public class E04_LeerLineaALinea_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File fichero;
        String linea;

        fichero = new File(RUTA_BASE + "/salida_lineas.txt");
        if (!fichero.exists()) {
            System.out.println("No existe " + fichero.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
            while ((linea = lector.readLine()) != null) {
                System.out.println(linea);
            }
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Copiar Texto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Copia el contenido de salida_lineas.txt en copia_lineas.txt: lee\r\ncon BufferedReader y escribe con BufferedWriter en el mismo\r\ntry-with-resources. Ejecuta antes E02.",
                    solucion: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class E05_CopiarTexto_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        String linea;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (BufferedReader lector = new BufferedReader(new FileReader(origen));
                BufferedWriter escritor =
                        new BufferedWriter(new FileWriter(RUTA_BASE + "/copia_lineas.txt"))) {
            while ((linea = lector.readLine()) != null) {
                escritor.write(linea);
                escritor.newLine();
            }
            System.out.println("Copia creada: copia_lineas.txt");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Contar Lineas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cuenta cuantas lineas tiene salida_lineas.txt y muestra el total. Usa un\r\ncontador descriptivo y readLine(). Ejecuta antes E02.",
                    solucion: `import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;

public class E06_ContarLineas_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File fichero;
        int contadorLineas;

        fichero = new File(RUTA_BASE + "/salida_lineas.txt");
        contadorLineas = 0;
        if (!fichero.exists()) {
            System.out.println("No existe " + fichero.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
            while (lector.readLine() != null) {
                contadorLineas++;
            }
            System.out.println("Lineas: " + contadorLineas);
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Copiar Binario Byte a Byte",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Copia salida_lineas.txt en copia_byte.dat leyendo y escribiendo UN\r\nbyte cada vez con FileInputStream y FileOutputStream. La tecnica es la misma\r\npara una imagen .jpg: solo cambia la ruta. Ejecuta antes E02.",
                    solucion: `import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class E07_CopiarBinarioByteAByte_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        int unByte;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(RUTA_BASE + "/copia_byte.dat")) {
            while ((unByte = entrada.read()) != -1) {
                salida.write(unByte);
            }
            System.out.println("Copia byte a byte creada: copia_byte.dat");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Copiar Binario Con Buffer",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Copia salida_lineas.txt en copia_buffer.dat con un byte[]\r\nde 4096 posiciones. Escribe solo los bytes realmente leidos. Ejecuta antes E02.",
                    solucion: `import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class E08_CopiarBinarioConBuffer_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        byte[] buffer;
        int bytesLeidos;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        buffer = new byte[4096];
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(RUTA_BASE + "/copia_buffer.dat")) {
            while ((bytesLeidos = entrada.read(buffer)) != -1) {
                salida.write(buffer, 0, bytesLeidos);
            }
            System.out.println("Copia con buffer creada: copia_buffer.dat");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Copiar Si Existe",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un metodo copiarSiExiste(String origen, String destino) que devuelva\r\nboolean: false si el origen no existe y true si copia el fichero con\r\nbuffer. Pruebalo con salida_lineas.txt y con no_existe.dat.",
                    solucion: `import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class E09_CopiarSiExiste_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        boolean copiado;

        copiado = copiarSiExiste(RUTA_BASE + "/salida_lineas.txt", RUTA_BASE + "/copia_segura.dat");
        System.out.println("salida_lineas.txt copiado? " + copiado);

        copiado = copiarSiExiste(RUTA_BASE + "/no_existe.dat", RUTA_BASE + "/copia_inexistente.dat");
        System.out.println("no_existe.dat copiado? " + copiado);
    }

    private static boolean copiarSiExiste(String rutaOrigen, String rutaDestino) {
        File origen;
        byte[] buffer;
        int bytesLeidos;

        origen = new File(rutaOrigen);
        buffer = new byte[4096];
        if (!origen.exists()) {
            System.out.println("No existe: " + origen.getName());
            return false;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(rutaDestino)) {
            while ((bytesLeidos = entrada.read(buffer)) != -1) {
                salida.write(buffer, 0, bytesLeidos);
            }
            return true;
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
            return false;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Reporte Tras Copiar",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Tras copiar salida_lineas.txt en copia_reporte.dat, crea\r\nreporte_copia.txt con dos lineas: el nombre de la copia y su tamano en bytes\r\n(File.length()). Ejecuta antes E02.",
                    solucion: `import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.FileWriter;
import java.io.IOException;

public class E10_ReporteTrasCopiar_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen, copia;
        byte[] buffer;
        int bytesLeidos;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        copia = new File(RUTA_BASE + "/copia_reporte.dat");
        buffer = new byte[4096];
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(copia)) {
            while ((bytesLeidos = entrada.read(buffer)) != -1) {
                salida.write(buffer, 0, bytesLeidos);
            }
        } catch (IOException e) {
            System.out.println("Error al copiar: " + e.getMessage());
            return;
        }
        try (BufferedWriter escritor =
                new BufferedWriter(new FileWriter(RUTA_BASE + "/reporte_copia.txt"))) {
            escritor.write("Nombre: " + copia.getName());
            escritor.newLine();
            escritor.write("Tamano en bytes: " + copia.length());
            escritor.newLine();
            System.out.println("Reporte creado: reporte_copia.txt");
        } catch (IOException e) {
            System.out.println("Error al escribir el reporte: " + e.getMessage());
        }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT5 · POO, excepciones e I/O",
            nivel: "Intermedio",
            slug: "gui-eventos-basico",
            orden: 18,
            titulo: "GUI y eventos básicos",
            resumen: "Puente a JavaFX: eventos y listeners. UI completa en material/javafx/.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Gui Eventos",
                },
                {
                    kind: "p",
                    texto: "Puente a JavaFX: eventos y listeners. UI completa en material/javafx/.",
                },
                {
                    kind: "code",
                    archivo: "U01_GuiEventos.java",
                    codigo: `public class U01_GuiEventos {

    interface BotonListener {
        void alPulsar();
    }

    static class BotonConsola {
        private BotonListener listener;

        void setOnClick(BotonListener listener) {
            this.listener = listener;
        }

        void click() {
            System.out.println("Evento CLICK");
            if (listener != null) {
                listener.alPulsar();
            }
        }
    }

    public static void main(String[] args) {
        BotonConsola boton;
        boton = new BotonConsola();
        boton.setOnClick(() -> System.out.println("Reaccion (como setOnAction en JavaFX)"));
        boton.click();
        System.out.println("Modulo: material/javafx/");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Idea de Evento",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: BotonConsola, listener, simularClick.",
                    solucion: `public class E01_IdeaDeEvento_Resuelto {
    interface AccionListener {
        void alPulsar();
    }

    static class BotonConsola {
        private AccionListener listener;

        void setListener(AccionListener listener) {
            this.listener = listener;
        }

        void simularClick() {
            System.out.println("Evento: CLICK");
            if (listener != null) {
                listener.alPulsar();
            }
        }
    }
    public static void main(String[] args) {
        BotonConsola boton;
        boton = new BotonConsola();
        boton.setListener(() -> System.out.println("Listener: accion ejecutada"));
        boton.simularClick();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Listener Runnable",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: TemporizadorConsola y Runnable.",
                    solucion: `public class E02_ListenerRunnable_Resuelto {
    static class TemporizadorConsola {
        void programarTarea(Runnable tarea) {
            System.out.println("Temporizador: tarea programada");
            tarea.run();
        }
    }
    public static void main(String[] args) {
        TemporizadorConsola temporizador;
        temporizador = new TemporizadorConsola();
        temporizador.programarTarea(() -> System.out.println("Runnable: tiempo cumplido"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Flujo Click",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Vista, Controlador, tres pasos del flujo.",
                    solucion: `public class E03_FlujoClick_Resuelto {
    static class Controlador {
        void onClick() {
            System.out.println("3) Handler: sumar 1 al contador");
        }
    }

    static class Vista {
        void pulsarBoton(Controlador controlador) {
            System.out.println("1) Vista: boton pulsado");
            System.out.println("2) Evento: ActionEvent enviado");
            controlador.onClick();
        }
    }
    public static void main(String[] args) {
        Vista vista;
        Controlador controlador;
        vista = new Vista();
        controlador = new Controlador();
        vista.pulsarBoton(controlador);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Separar Modelo Vista",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: ModeloContador y VistaConsola separados.",
                    solucion: `public class E04_SepararModeloVista_Resuelto {
    static class ModeloContador {
        private int valor;

        void incrementar() {
            valor = valor + 1;
        }

        int getValor() {
            return valor;
        }
    }

    static class VistaConsola {
        void mostrar(int valor) {
            System.out.println("Vista muestra: " + valor);
        }
    }
    public static void main(String[] args) {
        ModeloContador modelo;
        VistaConsola vista;
        modelo = new ModeloContador();
        vista = new VistaConsola();
        modelo.incrementar();
        vista.mostrar(modelo.getValor());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Callback Simple",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Callback onExito tras tarea.",
                    solucion: `public class E05_CallbackSimple_Resuelto {
    interface Callback {
        void onExito(String mensaje);
    }

    static class DescargaSimulada {
        void ejecutar(Callback callback) {
            System.out.println("Descargando...");
            callback.onExito("Archivo listo");
        }
    }
    public static void main(String[] args) {
        DescargaSimulada descarga;
        descarga = new DescargaSimulada();
        descarga.ejecutar(msg -> System.out.println("Callback: " + msg));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Lista Observadores",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lista de observadores y notificar.",
                    solucion: `public class E06_ListaObservadores_Resuelto {
    static class Termometro {
        private final java.util.List<Runnable> observadores = new java.util.ArrayList<>();

        void agregarObservador(Runnable observador) {
            observadores.add(observador);
        }

        void setTemperatura(int grados) {
            Runnable obs;
            System.out.println("Temperatura: " + grados);
            for (Runnable elemento : observadores) {
                obs = elemento;
                obs.run();
            }
        }
    }
    public static void main(String[] args) {
        Termometro termometro;
        termometro = new Termometro();
        termometro.agregarObservador(() -> System.out.println("Observador A: aviso"));
        termometro.agregarObservador(() -> System.out.println("Observador B: aviso"));
        termometro.setTemperatura(38);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Sin Bloquear Hilo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Thread con Runnable y join.",
                    solucion: `public class E07_SinBloquearHilo_Resuelto {
    static class TrabajoFondo implements Runnable {
        @Override
        public void run() {
            System.out.println("Hilo fondo: procesando...");
        }
    }
    public static void main(String[] args) {
        Thread hilo;
        hilo = new Thread(new TrabajoFondo());
        System.out.println("UI: sigue respondiendo");
        hilo.start();
        try {
            hilo.join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        System.out.println("UI: trabajo terminado");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Enlace Java Fx Modulo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ruta material/javafx y setOnAction.",
                    solucion: `public class E08_EnlaceJavaFxModulo_Resuelto {

    public static void main(String[] args) {
        System.out.println("Modulo JavaFX: material/javafx/");
        System.out.println("Consola: boton.setListener(() -> ...)");
        System.out.println("JavaFX: boton.setOnAction(evento -> ...);");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Formulario Concepto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Scanner teclado, enviar nombre.",
                    solucion: `public class E09_FormularioConcepto_Resuelto {
    static class FormularioConsola {
        java.util.function.Consumer<String> alEnviar;

        void enviar(String nombre) {
            if (alEnviar != null) {
                alEnviar.accept(nombre);
            }
        }
    }
    public static void main(String[] args) {
        java.util.Scanner teclado;
        FormularioConsola formulario;
        String nombre;
        teclado = new java.util.Scanner(System.in);
        formulario = new FormularioConsola();
        formulario.alEnviar = n -> System.out.println("Enviado: " + n);
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        formulario.enviar(nombre);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Gui Eventos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Runnable listener y mencion JavaFX.",
                    solucion: `public class E10_RepasoGuiEventos_Resuelto {

    public static void main(String[] args) {
        Runnable alPulsar;
        alPulsar = () -> System.out.println("Listener ejecutado");
        System.out.println("Evento -> listener -> accion");
        alPulsar.run();
        System.out.println("En JavaFX: controls + setOnAction en material/javafx/");
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV2",
            unidad: "UT5 · POO, excepciones e I/O",
            nivel: "Intermedio",
            slug: "repaso-poo-io",
            orden: 19,
            titulo: "Repaso de POO e I/O",
            resumen: "unir en un solo programa clases, encapsulacion, static, herencia,\npolimorfismo y excepciones propias con try, catch y finally.",
            lecturaMin: 12,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Repaso Poo y Excepciones",
                },
                {
                    kind: "p",
                    texto: "unir en un solo programa clases, encapsulacion, static, herencia,\npolimorfismo y excepciones propias con try, catch y finally.",
                },
                {
                    kind: "p",
                    texto: "Encapsulacion: atributos private y acceso mediante metodos.",
                },
                {
                    kind: "p",
                    texto: "static: pertenece a la clase (contadores compartidos).",
                },
                {
                    kind: "p",
                    texto: "Herencia: extends, super y @Override.",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoPooYExcepciones.java",
                    codigo: `import java.util.ArrayList;
import java.util.Scanner;

public class U01_RepasoPooYExcepciones {

    static class SaldoInsuficienteException extends Exception {
        public SaldoInsuficienteException(String mensaje) {
            super(mensaje);
        }
    }

    static class Cuenta {
        private static int totalCuentas = 0;
        private final String titular;
        private double saldo;

        public Cuenta(String titular, double saldo) {
            this.titular = titular;
            this.saldo = saldo;
            totalCuentas++;
        }

        public static int getTotalCuentas() {
            return totalCuentas;
        }

        public void ingresar(double cantidad) {
            if (cantidad > 0) {
                saldo += cantidad;
            }
        }

        public void retirar(double cantidad) throws SaldoInsuficienteException {
            if (cantidad > saldo) {
                throw new SaldoInsuficienteException("Faltan " + (cantidad - saldo) + " euros");
            }
            saldo -= cantidad;
        }

        public String describir() {
            return "Cuenta de " + titular + " con " + saldo + " euros";
        }
    }

    static class CuentaJoven extends Cuenta {
        public CuentaJoven(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        public String describir() {
            return "Cuenta joven. " + super.describir();
        }
    }

    private static void demoPooYPolimorfismo() {
        ArrayList<Cuenta> cuentas = new ArrayList<>();

        System.out.println("\\nClases, herencia y polimorfismo");
        cuentas.add(new Cuenta("Ana", 200));
        cuentas.add(new CuentaJoven("Luis", 50));

        for (Cuenta cuenta : cuentas) {
            System.out.println(cuenta.describir());
        }
        System.out.println("Cuentas creadas (static): " + Cuenta.getTotalCuentas());
    }

    private static void demoExcepcionPropia(Scanner teclado) {
        Cuenta cuenta = new Cuenta("Marta", 100);
        double retirada;

        System.out.println("\\nExcepcion propia y try/catch/finally");
        System.out.print("Cuanto quieres retirar de 100 euros?: ");
        try {
            retirada = Double.parseDouble(teclado.nextLine());
            cuenta.retirar(retirada);
            System.out.println("Retirada correcta");
        } catch (SaldoInsuficienteException error) {
            System.out.println("Rechazada: " + error.getMessage());
        } catch (NumberFormatException error) {
            System.out.println("Eso no es un numero");
        } finally {
            System.out.println(cuenta.describir());
        }
    }

    private static void demoExcepcionesDelSistema() {
        int[] datos;
        String texto;
        datos = {10, 20, 30};
        texto = "abc";
        int resultado;

        System.out.println("\\nExcepciones del sistema");
        try {
            resultado = datos[3];
            System.out.println(resultado);
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println("Indice fuera de rango: " + error.getMessage());
        }

        try {
            resultado = Integer.parseInt(texto);
            System.out.println(resultado);
        } catch (NumberFormatException error) {
            System.out.println("No es un entero: " + texto);
        }

        try {
            resultado = datos[0] / (datos[1] - 20);
            System.out.println(resultado);
        } catch (ArithmeticException error) {
            System.out.println("Division entre cero");
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoPooYPolimorfismo();
        demoExcepcionPropia(teclado);
        demoExcepcionesDelSistema();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Repaso Ficheros Io",
                },
                {
                    kind: "p",
                    texto: "practicar el ciclo completo de persistencia (escribir, leer y borrar)\ncon ficheros de texto y con objetos serializados, sin dejar archivos en el proyecto.",
                },
                {
                    kind: "p",
                    texto: "File.createTempFile crea un fichero temporal en la carpeta del sistema.",
                },
                {
                    kind: "p",
                    texto: "BufferedWriter + FileWriter escriben texto; newLine() salta de linea.",
                },
                {
                    kind: "p",
                    texto: "BufferedReader + FileReader leen texto; readLine() devuelve null al final.",
                },
                {
                    kind: "code",
                    archivo: "U02_RepasoFicherosIO.java",
                    codigo: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class U02_RepasoFicherosIO {

    static class Alumno implements Serializable {
        private static final long serialVersionUID = 1L;
        private final String nombre;
        private final int edad;

        public Alumno(String nombre, int edad) {
            this.nombre = nombre;
            this.edad = edad;
        }

        @Override
        public String toString() {
            return nombre + " (" + edad + " anios)";
        }
    }

    private static void demoFicheroTexto(Scanner teclado) {
        File fichero = null;
        String linea;
        int contador, lineasLeidas = 0;

        System.out.println("\\nFichero de texto: escribir y leer");
        try {
            fichero = File.createTempFile("repaso_teoria", ".txt");

            try (BufferedWriter escritor = new BufferedWriter(new FileWriter(fichero))) {
                for (contador = 1; contador <= 2; contador++) {
                    System.out.print("Linea " + contador + ": ");
                    linea = teclado.nextLine();
                    escritor.write(linea);
                    escritor.newLine();
                }
            }

            try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
                linea = lector.readLine();
                while (linea != null) {
                    lineasLeidas++;
                    System.out.println(lineasLeidas + ": " + linea);
                    linea = lector.readLine();
                }
            }
        } catch (IOException error) {
            System.out.println("Error de entrada/salida: " + error.getMessage());
        } finally {
            if (fichero != null) {
                System.out.println("Borrado: " + fichero.delete());
            }
        }
    }

    private static void demoSerializacion() {
        File fichero;
        Alumno original;
        fichero = null;
        original = new Alumno("Pablo", 19), copia;

        System.out.println("\\nObjetos: serializar y deserializar");
        try {
            fichero = File.createTempFile("repaso_alumno", ".dat");

            try (ObjectOutputStream salida = new ObjectOutputStream(new FileOutputStream(fichero))) {
                salida.writeObject(original);
            }
            try (ObjectInputStream entrada = new ObjectInputStream(new FileInputStream(fichero))) {
                copia = (Alumno) entrada.readObject();
                System.out.println("Original: " + original);
                System.out.println("Copia leida: " + copia);
                System.out.println("Son el mismo objeto? " + (original == copia));
            }
        } catch (IOException | ClassNotFoundException error) {
            System.out.println("Error con el objeto: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }
    }

    private static void demoFicheroInexistente() {
        String ruta = "ruta_que_no_existe.txt";

        System.out.println("\\nFichero inexistente");
        try (BufferedReader lector = new BufferedReader(new FileReader(ruta))) {
            System.out.println(lector.readLine());
        } catch (FileNotFoundException error) {
            System.out.println("No se encuentra el fichero: " + ruta);
        } catch (IOException error) {
            System.out.println("Error de lectura: " + error.getMessage());
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoFicheroTexto(teclado);
        demoSerializacion();
        demoFicheroInexistente();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Cuenta Bancaria Encapsulada",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase CuentaBancaria con titular y saldo privados, constructor, getters y\nlos metodos ingresar(double) y retirar(double) (este devuelve false si no hay saldo). Lee por\nteclado titular, saldo inicial, un ingreso y una retirada, y muestra el saldo final.",
                    solucion: `import java.util.Scanner;

public class E01_CuentaBancariaEncapsulada_Resuelto {
    static class CuentaBancaria {
        private final String titular;
        private double saldo;

        public CuentaBancaria(String titular, double saldo) {
            this.titular = titular;
            this.saldo = saldo;
        }

        public void ingresar(double cantidad) {
            if (cantidad > 0) {
                saldo += cantidad;
            }
        }

        public boolean retirar(double cantidad) {
            boolean hecho = false;

            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
                hecho = true;
            }
            return hecho;
        }

        public String getTitular() {
            return titular;
        }

        public double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        CuentaBancaria cuenta;
        String titular;
        double saldoInicial, ingreso, retirada;
        boolean retirado;

        System.out.print("Titular: ");
        titular = teclado.nextLine();
        System.out.print("Saldo inicial: ");
        saldoInicial = Double.parseDouble(teclado.nextLine());
        System.out.print("Ingreso: ");
        ingreso = Double.parseDouble(teclado.nextLine());
        System.out.print("Retirada: ");
        retirada = Double.parseDouble(teclado.nextLine());

        cuenta = new CuentaBancaria(titular, saldoInicial);
        cuenta.ingresar(ingreso);
        retirado = cuenta.retirar(retirada);

        System.out.println(retirado ? "Retirada realizada" : "Saldo insuficiente");
        System.out.println(cuenta.getTitular() + " tiene " + cuenta.getSaldo() + " euros");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Contador Instancias Static",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase Producto con nombre, precio y un atributo static totalCreados que\naumente en el constructor. Lee tres productos por teclado, guardalos en un array, muestralos\ny escribe cuantos se han creado usando el metodo static.",
                    solucion: `import java.util.Scanner;

public class E02_ContadorInstanciasStatic_Resuelto {
    static class Producto {
        private static int totalCreados = 0;
        private final String nombre;
        private final double precio;

        public Producto(String nombre, double precio) {
            this.nombre = nombre;
            this.precio = precio;
            totalCreados++;
        }

        public static int getTotalCreados() {
            return totalCreados;
        }

        @Override
        public String toString() {
            return nombre + " (" + precio + " euros)";
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Producto[] productos;
        teclado = new Scanner(System.in);
        productos = new Producto[3];
        String nombre;
        double precio;
        int indice;

        for (indice = 0; indice < productos.length; indice++) {
            System.out.print("Nombre del producto " + (indice + 1) + ": ");
            nombre = teclado.nextLine();
            System.out.print("Precio: ");
            precio = Double.parseDouble(teclado.nextLine());
            productos[indice] = new Producto(nombre, precio);
        }

        for (indice = 0; indice < productos.length; indice++) {
            System.out.println(productos[indice]);
        }
        System.out.println("Productos creados: " + Producto.getTotalCreados());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Herencia y Polimorfismo Animales",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase Animal con nombre y un metodo hablar(), y dos subclases Perro y Gato\nque lo sobrescriban. Lee por teclado el nombre de un perro y de un gato, guardalos en un\nArrayList y recorre la lista llamando a hablar().",
                    solucion: `import java.util.ArrayList;
import java.util.Scanner;

public class E03_HerenciaYPolimorfismoAnimales_Resuelto {
    static class Animal {
        protected final String nombre;

        public Animal(String nombre) {
            this.nombre = nombre;
        }

        public String hablar() {
            return nombre + " hace un ruido";
        }
    }

    static class Perro extends Animal {
        public Perro(String nombre) {
            super(nombre);
        }

        @Override
        public String hablar() {
            return nombre + " dice guau";
        }
    }

    static class Gato extends Animal {
        public Gato(String nombre) {
            super(nombre);
        }

        @Override
        public String hablar() {
            return nombre + " dice miau";
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<Animal> animales;
        teclado = new Scanner(System.in);
        animales = new ArrayList<>();
        String nombrePerro, nombreGato;

        System.out.print("Nombre del perro: ");
        nombrePerro = teclado.nextLine();
        System.out.print("Nombre del gato: ");
        nombreGato = teclado.nextLine();

        animales.add(new Perro(nombrePerro));
        animales.add(new Gato(nombreGato));

        for (Animal animal : animales) {
            System.out.println(animal.hablar());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Punto To String Equals",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase Punto con x e y que sobrescriba toString (devuelve (x, y)) y equals\n(dos puntos son iguales si coinciden x e y). Lee las coordenadas de dos puntos por teclado y\nmuestra el resultado de comparar con == y con equals.",
                    solucion: `import java.util.Objects;
import java.util.Scanner;

public class E04_PuntoToStringEquals_Resuelto {
    static class Punto {
        private final int x;
        private final int y;

        public Punto(int x, int y) {
            this.x = x;
            this.y = y;
        }

        @Override
        public String toString() {
            return "(" + x + ", " + y + ")";
        }

        @Override
        public boolean equals(Object otro) {
            Punto punto;
            boolean iguales = false;

            if (otro instanceof Punto) {
                punto = (Punto) otro;
                iguales = x == punto.x && y == punto.y;
            }
            return iguales;
        }

        @Override
        public int hashCode() {
            return Objects.hash(x, y);
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Punto puntoUno, puntoDos;
        int coordenadaX, coordenadaY;

        System.out.print("X del primer punto: ");
        coordenadaX = Integer.parseInt(teclado.nextLine());
        System.out.print("Y del primer punto: ");
        coordenadaY = Integer.parseInt(teclado.nextLine());
        puntoUno = new Punto(coordenadaX, coordenadaY);

        System.out.print("X del segundo punto: ");
        coordenadaX = Integer.parseInt(teclado.nextLine());
        System.out.print("Y del segundo punto: ");
        coordenadaY = Integer.parseInt(teclado.nextLine());
        puntoDos = new Punto(coordenadaX, coordenadaY);

        System.out.println(puntoUno + " y " + puntoDos);
        System.out.println("Con ==: " + (puntoUno == puntoDos));
        System.out.println("Con equals: " + puntoUno.equals(puntoDos));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Try Catch Division",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Lee dos numeros enteros como texto y dividelos. Controla con try-catch tanto el\ntexto que no es un numero (NumberFormatException) como la division entre cero\n(ArithmeticException), con un mensaje distinto para cada caso.",
                    solucion: `import java.util.Scanner;

public class E05_TryCatchDivision_Resuelto {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String textoDividendo, textoDivisor;
        int dividendo, divisor, cociente;

        System.out.print("Dividendo: ");
        textoDividendo = teclado.nextLine();
        System.out.print("Divisor: ");
        textoDivisor = teclado.nextLine();

        try {
            dividendo = Integer.parseInt(textoDividendo);
            divisor = Integer.parseInt(textoDivisor);
            cociente = dividendo / divisor;
            System.out.println(dividendo + " / " + divisor + " = " + cociente);
        } catch (NumberFormatException error) {
            System.out.println("Alguno de los datos no es un numero entero");
        } catch (ArithmeticException error) {
            System.out.println("No se puede dividir entre cero");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Excepcion Propia Saldo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una excepcion propia SaldoInsuficienteException (hereda de Exception) y una\nclase Monedero cuyo metodo retirar la lance si la cantidad supera el saldo. Lee por teclado\nel saldo y una retirada, y captura la excepcion en main.",
                    solucion: `import java.util.Scanner;

public class E06_ExcepcionPropiaSaldo_Resuelto {
    static class SaldoInsuficienteException extends Exception {
        public SaldoInsuficienteException(String mensaje) {
            super(mensaje);
        }
    }

    static class Monedero {
        private double saldo;

        public Monedero(double saldo) {
            this.saldo = saldo;
        }

        public void retirar(double cantidad) throws SaldoInsuficienteException {
            if (cantidad > saldo) {
                throw new SaldoInsuficienteException("Faltan " + (cantidad - saldo) + " euros");
            }
            saldo -= cantidad;
        }

        public double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Monedero monedero;
        double saldoInicial, retirada;

        System.out.print("Saldo inicial: ");
        saldoInicial = Double.parseDouble(teclado.nextLine());
        System.out.print("Cantidad a retirar: ");
        retirada = Double.parseDouble(teclado.nextLine());
        monedero = new Monedero(saldoInicial);

        try {
            monedero.retirar(retirada);
            System.out.println("Retirada correcta. Saldo: " + monedero.getSaldo());
        } catch (SaldoInsuficienteException error) {
            System.out.println("Operacion rechazada: " + error.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Finally Indice Array",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Tienes un array con tres nombres. Pide un indice por teclado y muestra el nombre.\nControla el indice fuera de rango (ArrayIndexOutOfBoundsException) y el texto que no es\nnumero (NumberFormatException). En todos los casos, un bloque finally debe escribir Consulta\nterminada.",
                    solucion: `import java.util.Scanner;

public class E07_FinallyIndiceArray_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        String[] nombres;
        teclado = new Scanner(System.in);
        nombres = {"Ana", "Luis", "Marta"};
        String textoIndice;
        int posicion;

        System.out.print("Indice (0-2): ");
        textoIndice = teclado.nextLine();

        try {
            posicion = Integer.parseInt(textoIndice);
            System.out.println("Nombre: " + nombres[posicion]);
        } catch (ArrayIndexOutOfBoundsException error) {
            System.out.println("Ese indice no existe en el array");
        } catch (NumberFormatException error) {
            System.out.println("Debes escribir un numero entero");
        } finally {
            System.out.println("Consulta terminada");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Escribir y Leer Fichero Texto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea un fichero temporal, escribe en el tres lineas leidas por teclado con\nBufferedWriter y despues leelo con BufferedReader mostrando cada linea. Usa\ntry-with-resources, captura IOException y borra el fichero al final.",
                    solucion: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.Scanner;

public class E08_EscribirYLeerFicheroTexto_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        File fichero;
        teclado = new Scanner(System.in);
        fichero = null;
        String linea;
        int contador;

        try {
            fichero = File.createTempFile("repaso_u05", ".txt");

            try (BufferedWriter escritor = new BufferedWriter(new FileWriter(fichero))) {
                for (contador = 1; contador <= 3; contador++) {
                    System.out.print("Linea " + contador + ": ");
                    linea = teclado.nextLine();
                    escritor.write(linea);
                    escritor.newLine();
                }
            }

            System.out.println("Contenido del fichero:");
            try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
                linea = lector.readLine();
                while (linea != null) {
                    System.out.println(linea);
                    linea = lector.readLine();
                }
            }
        } catch (IOException error) {
            System.out.println("Error de entrada/salida: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Contar Lineas y Fichero Inexistente",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea un fichero temporal con tres lineas de texto fijas y cuenta cuantas lineas y\ncuantas palabras tiene leyendolo con BufferedReader. Despues pide por teclado la ruta de otro\nfichero e intentalo abrir: si no existe, captura FileNotFoundException y avisa.",
                    solucion: `import java.io.BufferedReader;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileReader;
import java.io.IOException;
import java.nio.file.Files;
import java.util.Arrays;
import java.util.Scanner;

public class E09_ContarLineasYFicheroInexistente_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        File fichero;
        teclado = new Scanner(System.in);
        fichero = null;
        String linea, ruta;
        int lineas = 0, palabras = 0;

        try {
            fichero = File.createTempFile("repaso_u05", ".txt");
            Files.write(fichero.toPath(), Arrays.asList("Java es potente", "Los ficheros guardan datos", "Fin"));

            try (BufferedReader lector = new BufferedReader(new FileReader(fichero))) {
                linea = lector.readLine();
                while (linea != null) {
                    lineas++;
                    palabras += linea.trim().split("\\\\s+").length;
                    linea = lector.readLine();
                }
            }
            System.out.println("Lineas: " + lineas + ", palabras: " + palabras);
        } catch (IOException error) {
            System.out.println("Error con el fichero temporal: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }

        System.out.print("Ruta de otro fichero: ");
        ruta = teclado.nextLine();
        try (BufferedReader lector = new BufferedReader(new FileReader(ruta))) {
            System.out.println("Primera linea: " + lector.readLine());
        } catch (FileNotFoundException error) {
            System.out.println("El fichero no existe: " + ruta);
        } catch (IOException error) {
            System.out.println("Error de lectura: " + error.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Serializar Objeto Alumno",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO:Crea una clase Alumno (nombre y edad) que implemente Serializable. Lee los datos por\nteclado, guarda el objeto en un fichero temporal con ObjectOutputStream, recuperalo con\nObjectInputStream y muestra la copia leida. Borra el fichero al final.",
                    solucion: `import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class E10_SerializarObjetoAlumno_Resuelto {
    static class Alumno implements Serializable {
        private static final long serialVersionUID = 1L;
        private final String nombre;
        private final int edad;

        public Alumno(String nombre, int edad) {
            this.nombre = nombre;
            this.edad = edad;
        }

        @Override
        public String toString() {
            return nombre + " (" + edad + " anios)";
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        File fichero;
        teclado = new Scanner(System.in);
        fichero = null;
        Alumno original, copia;
        String nombre;
        int edad;

        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        System.out.print("Edad: ");
        edad = Integer.parseInt(teclado.nextLine());
        original = new Alumno(nombre, edad);

        try {
            fichero = File.createTempFile("alumno_u05", ".dat");

            try (ObjectOutputStream salida = new ObjectOutputStream(new FileOutputStream(fichero))) {
                salida.writeObject(original);
            }
            try (ObjectInputStream entrada = new ObjectInputStream(new FileInputStream(fichero))) {
                copia = (Alumno) entrada.readObject();
                System.out.println("Alumno recuperado: " + copia);
            }
        } catch (IOException | ClassNotFoundException error) {
            System.out.println("Error al guardar o leer el objeto: " + error.getMessage());
        } finally {
            if (fichero != null) {
                fichero.delete();
            }
        }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "herencia",
            orden: 20,
            titulo: "Herencia",
            resumen: "ampliar POO basica (UT5) con jerarquias, en este orden:",
            lecturaMin: 13,
            bloques: [
                {
                    kind: "h3",
                    texto: "U00 Herencia Polimorfismo Indice",
                },
                {
                    kind: "p",
                    texto: "ampliar POO basica (UT5) con jerarquias, en este orden:",
                },
                {
                    kind: "p",
                    texto: "u01herencia — extends, super, @Override,",
                },
                {
                    kind: "p",
                    texto: "u02polimorfismo — array de supertipo, enlace dinamico,",
                },
                {
                    kind: "p",
                    texto: "u03abstraccion — abstract class / metodos abstractos",
                },
                {
                    kind: "code",
                    archivo: "U00_HerenciaPolimorfismoIndice.java",
                    codigo: `public class U00_HerenciaPolimorfismoIndice {

    public static void main(String[] args) {
        System.out.println("UT6 — POO avanzada. Orden de estudio:");
        System.out.println("  1. u01herencia/teoria/Animal/U01_HerenciaIntro");
        System.out.println("  2. u02polimorfismo/teoria/Figura/Main (+ Vehiculo, Cuenta, Empleado)");
        System.out.println("  3. u03abstraccion/teoria/Cuenta/U01_AbstraccionIntro");
        System.out.println("  4. u04interfaces/teoria/Volable/U01_InterfacesIntro");
        System.out.println("Ejecuta el main de cada *Intro / Main en su carpeta.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U01 Herencia",
                },
                {
                    kind: "p",
                    texto: "Herencia con extends — reutilizar y especializar.",
                },
                {
                    kind: "p",
                    texto: "Animal es la base; Perro redefine describir().",
                },
                {
                    kind: "code",
                    archivo: "U01_Herencia/Animal.java",
                    codigo: `public class Animal {
    protected final String nombre;

    Animal(String nombre) {
        this.nombre = nombre;
    }

    String describir() {
        return "Animal: " + nombre;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U01_Herencia/Perro.java",
                    codigo: `public class Perro extends Animal {
    Perro(String nombre) {
        super(nombre);
    }

    @Override
    String describir() {
        return "Perro: " + nombre;
    }
}`,
                },
                {
                    kind: "code",
                    archivo: "U01_Herencia/Main.java",
                    codigo: `public class Main {
    public static void main(String[] args) {
        Animal generico;
        Perro rex;
        generico = new Animal("criatura");
        rex = new Perro("Rex");
        System.out.println(generico.describir());
        System.out.println(rex.describir());
    }

    static class Animal {
        protected final String nombre;

        Animal(String nombre) {
            this.nombre = nombre;
        }

        String describir() {
            return "Animal: " + nombre;
        }
    }

    static class Perro extends Animal {
        Perro(String nombre) {
            super(nombre);
        }

        @Override
        String describir() {
            return "Perro: " + nombre;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Clase Base",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define una clase base Vehiculo con marca y toString.",
                    solucion: `public class E01_ClaseBase_Resuelto {
    public static void main(String[] args) {
        Vehiculo coche = new Vehiculo("Seat");
        System.out.println(coche);
    }

    static class Vehiculo {
        private final String marca;
        Vehiculo(String marca) { this.marca = marca; }
        @Override public String toString() { return "Vehiculo " + marca; }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Subclase",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea Coche que extends Vehiculo y anade puertas.",
                    solucion: `public class E02_Subclase_Resuelto {
    public static void main(String[] args) {
        Coche utilitario = new Coche("Renault", 5);
        System.out.println(utilitario);
    }

    static class Vehiculo {
        protected final String marca;
        Vehiculo(String marca) { this.marca = marca; }
    }

    static class Coche extends Vehiculo {
        private final int puertas;
        Coche(String marca, int puertas) {
            super(marca);
            this.puertas = puertas;
        }
        @Override public String toString() {
            return marca + " puertas=" + puertas;
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Super Constructor",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Obliga a llamar super(...) en la subclase.",
                    solucion: `public class E03_SuperConstructor_Resuelto {
    public static void main(String[] args) {
        Programador ana = new Programador("Ana", "Java");
        System.out.println(ana.resumen());
    }

    static class Empleado {
        protected final String nombre;
        Empleado(String nombre) { this.nombre = nombre; }
    }

    static class Programador extends Empleado {
        private final String lenguaje;
        Programador(String nombre, String lenguaje) {
            super(nombre);
            this.lenguaje = lenguaje;
        }
        String resumen() { return nombre + " codea " + lenguaje; }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Override To String",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Sobrescribe toString en la subclase.",
                    solucion: `public class E04_OverrideToString_Resuelto {
    public static void main(String[] args) {
        System.out.println(new Gato("Misu"));
    }

    static class Animal {
        protected final String nombre;
        Animal(String nombre) { this.nombre = nombre; }
        @Override public String toString() { return "Animal " + nombre; }
    }

    static class Gato extends Animal {
        Gato(String nombre) { super(nombre); }
        @Override public String toString() { return "Gato " + nombre; }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Jerarquia Animal",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Jerarquia Animal <- Perro y Gato; imprime ambos.",
                    solucion: `public class E05_JerarquiaAnimal_Resuelto {
    public static void main(String[] args) {
        Animal[] animales = { new Perro("Rex"), new Gato("Misu") };
        for (Animal animal : animales) {
            System.out.println(animal.sonido());
        }
    }

    static class Animal {
        String sonido() { return "..."; }
    }
    static class Perro extends Animal {
        private final String nombre;
        Perro(String nombre) { this.nombre = nombre; }
        @Override String sonido() { return nombre + ": guau"; }
    }
    static class Gato extends Animal {
        private final String nombre;
        Gato(String nombre) { this.nombre = nombre; }
        @Override String sonido() { return nombre + ": miau"; }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Protected Vs Private",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Muestra que protected es visible en la subclase y private no.",
                    solucion: `public class E06_ProtectedVsPrivate_Resuelto {
    public static void main(String[] args) {
        Hija hija = new Hija();
        System.out.println(hija.leerProtegido());
    }

    static class Padre {
        protected String visible;
        private String oculto;
        visible = "ok";
        oculto = "secret";
        String getOculto() { return oculto; }
    }

    static class Hija extends Padre {
        String leerProtegido() {
            return visible + " / " + getOculto();
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Casting Seguro",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Haz cast de Animal a Perro solo tras instanceof.",
                    solucion: `public class E07_CastingSeguro_Resuelto {
    public static void main(String[] args) {
        Animal animal = new Perro();
        if (animal instanceof Perro) {
            Perro perro = (Perro) animal;
            perro.ladrar();
        }
    }

    static class Animal {}
    static class Perro extends Animal {
        void ladrar() { System.out.println("guau"); }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Instanceof",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Clasifica objetos con instanceof.",
                    solucion: `public class E08_Instanceof_Resuelto {
    public static void main(String[] args) {
        Object dato = "hola";
        if (dato instanceof String) {
            System.out.println("es String longitud=" + ((String) dato).length());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Final Clase",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Documenta con codigo que una clase final no se puede extender (comentario + demo).",
                    solucion: `public class E09_FinalClase_Resuelto {
    public static void main(String[] args) {
        Util util = new Util();
        System.out.println(util.ayuda());
        // No compilaría: class Otra extends Util {}
    }

    static final class Util {
        String ayuda() { return "clase final"; }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Herencia",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Repaso: base, subclase, override y instanceof.",
                    solucion: `public class E10_RepasoHerencia_Resuelto {
    public static void main(String[] args) {
        Figura figura = new Circulo(2);
        System.out.println(figura.area());
        if (figura instanceof Circulo) {
            System.out.println("es circulo");
        }
    }

    static class Figura {
        double area() { return 0; }
    }

    static class Circulo extends Figura {
        private final double radio;
        Circulo(double radio) { this.radio = radio; }
        @Override double area() { return Math.PI * radio * radio; }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "polimorfismo",
            orden: 21,
            titulo: "Polimorfismo",
            resumen: "Polimorfismo: referencia de tipo base a objeto de subclase.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Polimorfismo",
                },
                {
                    kind: "p",
                    texto: "Polimorfismo: referencia de tipo base a objeto de subclase.",
                },
                {
                    kind: "code",
                    archivo: "U01_Polimorfismo.java",
                    codigo: `public class U01_Polimorfismo {
    abstract static class Figura { abstract double area(); }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    public static void main(String[] args) {
        Figura f = new Cuadrado(4);
        System.out.println(f.area());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Lista Base",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lista Figura con cuadrado y circulo; imprime areas con for-each.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E01_ListaBase_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    public static void main(String[] args) {
        java.util.List<Figura> figuras;
        Figura f;

        figuras = new java.util.ArrayList<>();
        figuras.add(new Cuadrado(2));
        figuras.add(new Circulo(1));
        for (Figura figura : figuras) {
            f = figura;
            System.out.println(f.area());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Override Metodo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Instrumento con tocar(); Guitarra y Piano sobrescriben.",
                    solucion: `public class E02_OverrideMetodo_Resuelto {
    static class Instrumento { String tocar() { return "gen"; } }
    static class Guitarra extends Instrumento {
        String tocar() { return "guitarra"; }
    }
    static class Piano extends Instrumento {
        String tocar() { return "piano"; }
    }
    public static void main(String[] args) {
        Instrumento ref = new Guitarra();
        System.out.println(ref.tocar());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Array Polimorfico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Figura[] y suma de areas.",
                    solucion: `public class E03_ArrayPolimorfico_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    public static void main(String[] args) {
        Figura[] figs;
        double suma;
        figs = { new Cuadrado(2), new Circulo(1) };
        suma = 0;
        int indice;
        for (indice = 0; indice < figs.length; indice++) {
            suma += figs[indice].area();
        }
        System.out.println(suma);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Parametro Base",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: mostrarArea(Figura f).",
                    solucion: `public class E04_ParametroBase_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    static void mostrarArea(Figura f) {
        System.out.println(f.area());
    }
    public static void main(String[] args) {
        mostrarArea(new Cuadrado(3));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Retorno Base",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: fabricarFigura devuelve Figura.",
                    solucion: `public class E05_RetornoBase_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    static Figura fabricarFigura(boolean cuadrado) {
        if (cuadrado) {
            return new Cuadrado(4);
        }
        return new Circulo(2);
    }
    public static void main(String[] args) {
        Figura f = fabricarFigura(true);
        System.out.println(f.area());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Instanceof Pattern",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: describirFigura con pattern instanceof.",
                    solucion: `public class E06_InstanceofPattern_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    static String describirFigura(Figura f) {
        if (f instanceof Cuadrado c) {
            return "Cuadrado " + c.area();
        }
        if (f instanceof Circulo c) {
            return "Circulo " + c.area();
        }
        return "?";
    }
    public static void main(String[] args) {
        System.out.println(describirFigura(new Cuadrado(1)));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Abstract Vs Concrete",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Figura ref vs Cuadrado concreto.",
                    solucion: `public class E07_AbstractVsConcrete_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    public static void main(String[] args) {
        Figura ref;
        Cuadrado c;
        ref = new Cuadrado(2);
        c = new Cuadrado(2);
        System.out.println(ref.area());
        System.out.println(c.area());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Interfaces Poli",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dibujable y polimorfismo.",
                    solucion: `public class E08_InterfacesPoli_Resuelto {
    interface Dibujable { void dibujar(); }
    static class Punto implements Dibujable {
        public void dibujar() { System.out.println("."); }
    }
    static class Linea implements Dibujable {
        public void dibujar() { System.out.println(""); }
    }
    public static void main(String[] args) {
        Dibujable[] d = { new Punto(), new Linea() };
        int indice;
        for (indice = 0; indice < d.length; indice++) {
            d[indice].dibujar();
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Demo Figuras",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Tres figuras: nombre de clase y area.",
                    solucion: `public class E09_DemoFiguras_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    public static void main(String[] args) {
        Figura[] figs = { new Cuadrado(1), new Circulo(2), new Cuadrado(3) };
        int indice;
        for (indice = 0; indice < figs.length; indice++) {
            System.out.println(figs[indice].getClass().getSimpleName() + " " + figs[indice].area());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Polimorfismo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: sumarAreas(Figura[]).",
                    solucion: `public class E10_RepasoPolimorfismo_Resuelto {

    abstract static class Figura {
        abstract double area();
    }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    static class Circulo extends Figura {
        double radio;
        Circulo(double radio) { this.radio = radio; }
        double area() { return 3.14159 * radio * radio; }
    }

    static double sumarAreas(Figura[] figuras) {
        double suma = 0;
        int indice;
        for (indice = 0; indice < figuras.length; indice++) {
            suma += figuras[indice].area();
        }
        return suma;
    }
    public static void main(String[] args) {
        Figura[] figs = { new Cuadrado(2), new Circulo(1) };
        System.out.println(sumarAreas(figs));
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "abstraccion",
            orden: 22,
            titulo: "Abstracción",
            resumen: "Clase abstracta con metodo abstracto implementado en subclase.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Abstraccion",
                },
                {
                    kind: "p",
                    texto: "Clase abstracta con metodo abstracto implementado en subclase.",
                },
                {
                    kind: "code",
                    archivo: "U01_Abstraccion.java",
                    codigo: `public class U01_Abstraccion {
    abstract static class Animal { abstract String sonido(); }
    static class Perro extends Animal {
        String sonido() { return "guau"; }
    }
    public static void main(String[] args) {
        Animal a = new Perro();
        System.out.println(a.sonido());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Clase Abstracta",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declarar Cuenta abstracta con retirar abstracto e imprimir tras operaciones.",
                    solucion: `public class E01_ClaseAbstracta_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Metodo Abstracto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Implementa retirar en CuentaCorriente con comprobacion de saldo.",
                    solucion: `public class E02_MetodoAbstracto_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Metodo Concreto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Anade depositar concreto en Cuenta y usalo antes de retirar.",
                    solucion: `public class E03_MetodoConcreto_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 No Instanciar",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: En main solo crea CuentaCorriente; no uses new Cuenta.",
                    solucion: `public class E04_NoInstanciar_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Cuenta Bancaria",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: CuentaCorriente y CuentaAhorro con retirar distinto.",
                    solucion: `public class E05_CuentaBancaria_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Plantilla Metodo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Informe abstracto con plantilla generar() que llama a encabezado(), cuerpo(), pie().",
                    solucion: `public class E06_PlantillaMetodo_Resuelto {

    abstract static class Informe {
        final void generar() {
            encabezado();
            cuerpo();
            pie();
        }
        abstract void encabezado();
        abstract void cuerpo();
        abstract void pie();
    }
    static class VentasInforme extends Informe {
        @Override
        void encabezado() {
            System.out.println("Ventas");
        }

        @Override
        void cuerpo() {
            System.out.println("Linea 1");
            System.out.println("Linea 2");
        }

        @Override
        void pie() {
            System.out.println("Fin");
        }
    }

    public static void main(String[] args) {
        VentasInforme informe;

        informe = new VentasInforme();
        informe.generar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Vs Interfaz",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cuenta abstracta frente a interfaz Transferible con transferir; clase lo implementa.",
                    solucion: `public class E07_VsInterfaz_Resuelto {

    interface Transferible {
        void transferir(double cantidad);
    }

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta implements Transferible {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }

        @Override
        public void transferir(double cantidad) {
            retirar(cantidad);
            System.out.println("Transferido " + cantidad);
        }
    }

    public static void main(String[] args) {
        Transferible cuenta;

        cuenta = new CuentaCorriente("Ana", 100);
        cuenta.transferir(30);
        ((CuentaCorriente) cuenta).mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Heredar Abstracta",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: CuentaPremium extends Cuenta con retirar que aplica comision.",
                    solucion: `public class E08_HeredarAbstracta_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Forzar Implementacion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Nueva subclase debe implementar retirar o no compila (comentario en pendiente).",
                    solucion: `public class E09_ForzarImplementacion_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Abstraccion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Array Cuenta[] con Corriente y Ahorro; operaciones y mostrar.",
                    solucion: `public class E10_RepasoAbstraccion_Resuelto {

    abstract static class Cuenta {
        protected String titular;
        protected double saldo;

        Cuenta(String titular, double saldoInicial) {
            this.titular = titular;
            this.saldo = saldoInicial;
        }

        abstract void retirar(double cantidad);

        void mostrar() {
            System.out.println(titular + " saldo " + saldo);
        }
    }

    static class CuentaCorriente extends Cuenta {
        CuentaCorriente(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 0 && cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    static class CuentaAhorro extends Cuenta {
        CuentaAhorro(String titular, double saldo) {
            super(titular, saldo);
        }

        @Override
        void retirar(double cantidad) {
            if (cantidad > 50) {
                System.out.println("Maximo 50 por operacion");
                return;
            }
            if (cantidad <= saldo) {
                saldo -= cantidad;
            }
        }
    }

    public static void main(String[] args) {
        Cuenta corriente, ahorro;

        corriente = new CuentaCorriente("Luis", 200);
        ahorro = new CuentaAhorro("Marta", 100);
        corriente.retirar(50);
        ahorro.retirar(60);
        corriente.mostrar();
        ahorro.mostrar();
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "interfaces",
            orden: 23,
            titulo: "Interfaces",
            resumen: "Interfaz y varias implementaciones polimorficas.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Interfaces",
                },
                {
                    kind: "p",
                    texto: "Interfaz y varias implementaciones polimorficas.",
                },
                {
                    kind: "code",
                    archivo: "U01_Interfaces.java",
                    codigo: `public class U01_Interfaces {
    interface Sonido { void emitir(); }
    static class Campana implements Sonido {
        public void emitir() { System.out.println("ding"); }
    }
    static class Alarma implements Sonido {
        public void emitir() { System.out.println("beep"); }
    }
    public static void main(String[] args) {
        Sonido[] cosas = { new Campana(), new Alarma() };
        int indice;
        for (indice = 0; indice < cosas.length; indice++) {
            cosas[indice].emitir();
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Definir Interfaz",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define la interfaz Impuesto con double aplicar(double base). Implementa una clase\r\nIva21 y calcula el importe sobre 100 euros en main.",
                    solucion: `public class E01_DefinirInterfaz_Resuelto {

    interface Impuesto {
        double aplicar(double baseImponible);
    }

    static class Iva21 implements Impuesto {

        @Override
        public double aplicar(double baseImponible) {
            return baseImponible * 0.21;
        }
    }

    public static void main(String[] args) {
        Impuesto iva;
        double base, cuota;

        iva = new Iva21();
        base = 100.0;
        cuota = iva.aplicar(base);

        System.out.println("Base: " + base + " €");
        System.out.println("IVA 21%: " + cuota + " €");
        System.out.println("Total: " + (base + cuota) + " €");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Implementar",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Clase IvaGeneral implements Impuesto con 21%.",
                    solucion: `public class E02_Implementar_Resuelto {
    interface Impuesto { double aplicar(double base); }
    static class IvaGeneral implements Impuesto {
        public double aplicar(double base) { return base * 1.21; }
    }
    public static void main(String[] args) {
        Impuesto iva = new IvaGeneral();
        System.out.println(iva.aplicar(100));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Varias Interfaces",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Impuesto y Formateable en la misma clase.",
                    solucion: `public class E03_VariasInterfaces_Resuelto {
    interface Impuesto { double aplicar(double base); }
    interface Etiquetable { String etiqueta(); }
    static class Producto implements Impuesto, Etiquetable {
        public double aplicar(double base) { return base * 1.10; }
        public String etiqueta() { return "Producto"; }
    }
    public static void main(String[] args) {
        Producto p = new Producto();
        System.out.println(p.etiqueta() + " " + p.aplicar(50));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Default Method",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Interfaz con default descripcion() y override opcional.",
                    solucion: `public class E04_DefaultMethod_Resuelto {
    interface Saludo {
        default void hola() { System.out.println("Hola desde default"); }
    }
    static class Alumno implements Saludo { }
    static class Profesor implements Saludo {
        public void hola() { System.out.println("Hola, soy profesor"); }
    }
    public static void main(String[] args) {
        Saludo[] personas = { new Alumno(), new Profesor() };
        int indice;
        for (indice = 0; indice < personas.length; indice++) {
            personas[indice].hola();
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Funcional Runnable",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Runnable con lambda que imprime mensaje; ejecuta en Thread.",
                    solucion: `public class E05_FuncionalRunnable_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Hilo con lambda");
        hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Volable Demo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Interfaz Volador con volar(); Pajaro y Avion.",
                    solucion: `public class E06_VolableDemo_Resuelto {
    interface Volador { void volar(); }
    static class Pajaro implements Volador {
        public void volar() { System.out.println("Aleteo"); }
    }
    static class Avion implements Volador {
        public void volar() { System.out.println("Reactor"); }
    }
    public static void main(String[] args) {
        Volador[] cosas = { new Pajaro(), new Avion() };
        int indice;
        for (indice = 0; indice < cosas.length; indice++) {
            cosas[indice].volar();
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Comparable Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Producto implements Comparable por precio; ordena array.",
                    solucion: `import java.util.Arrays;

public class E07_ComparableIdea_Resuelto {

    static class Producto implements Comparable<Producto> {
        String nombre;
        double precio;
        Producto(String nombre, double precio) {
            this.nombre = nombre;
            this.precio = precio;
        }
        public int compareTo(Producto otro) {
            return Double.compare(this.precio, otro.precio);
        }
        public String toString() { return nombre + ":" + precio; }
    }
    public static void main(String[] args) {
        Producto[] lista = { new Producto("A", 30), new Producto("B", 10) };
        Arrays.sort(lista);
        int indice;
        for (indice = 0; indice < lista.length; indice++) {
            System.out.println(lista[indice]);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Segregar Interfaces",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprimible y Escaneable en vez de una gigante.",
                    solucion: `public class E08_SegregarInterfaces_Resuelto {
    interface Imprimible { void imprimir(); }
    interface Escaneable { void escanear(); }
    static class Multifuncion implements Imprimible, Escaneable {
        public void imprimir() { System.out.println("Imprimiendo"); }
        public void escanear() { System.out.println("Escaneando"); }
    }
    public static void main(String[] args) {
        Multifuncion mf = new Multifuncion();
        mf.imprimir();
        mf.escanear();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Cast a Interfaz",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Objeto concreto guardado como Interfaz y cast de vuelta.",
                    solucion: `public class E09_CastAInterfaz_Resuelto {
    interface Pagable { void pagar(double importe); }
    static class Tarjeta implements Pagable {
        public void pagar(double importe) {
            System.out.println("Pagado " + importe);
        }
    }
    public static void main(String[] args) {
        Pagable medio;
        Tarjeta tarjeta;

        medio = new Tarjeta();
        medio.pagar(19.99);
        tarjeta = (Tarjeta) medio;
        System.out.println("Cast OK: " + (tarjeta != null));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Interfaces",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Array de Impuesto[] con dos implementaciones y total.",
                    solucion: `public class E10_RepasoInterfaces_Resuelto {
    interface Impuesto { double aplicar(double base); }
    static class Iva implements Impuesto {
        public double aplicar(double base) { return base * 0.21; }
    }
    static class Igic implements Impuesto {
        public double aplicar(double base) { return base * 0.07; }
    }
    public static void main(String[] args) {
        Impuesto[] impuestos;
        double base;
        impuestos = { new Iva(), new Igic() };
        base = 100, suma = 0;
        int indice;
        for (indice = 0; indice < impuestos.length; indice++) {
            suma += impuestos[indice].aplicar(base);
        }
        System.out.println("Impuesto total sobre " + base + ": " + suma);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "colecciones-estructuras",
            orden: 24,
            titulo: "Colecciones y estructuras",
            resumen: "Teoria: lista dinamica con ArrayList.",
            lecturaMin: 24,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Array List",
                },
                {
                    kind: "p",
                    texto: "Teoria: lista dinamica con ArrayList.",
                },
                {
                    kind: "p",
                    texto: "Una lista guarda elementos en orden y permite repetidos. ArrayList crece sola, a diferencia del array fijo. Ejemplo: add, add por posicion, get, set, remove, contains, indexOf y size. Con List se usan las envolventes: remove(int) quita por posicion y remove(Integer.valueOf(x)) quita por valor.",
                },
                {
                    kind: "code",
                    archivo: "U01_ArrayList.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;

public class U01_ArrayList {

    public static void main(String[] args) {
        List<String> modulos;
        List<Integer> notas;
        int indice, suma;
        boolean existe;

        modulos = new ArrayList<>();
        modulos.add("Programacion");
        modulos.add("Bases de datos");
        modulos.add("Entornos");
        modulos.add(1, "Lenguajes de marcas");

        System.out.println("Modulos (" + modulos.size() + "):");
        for (indice = 0; indice < modulos.size(); indice++) {
            System.out.println("  " + indice + " -> " + modulos.get(indice));
        }

        modulos.set(0, "Programacion Java");
        modulos.remove("Entornos");
        existe = modulos.contains("Bases de datos");
        System.out.println("\\nContiene Bases de datos: " + existe);
        System.out.println("Posicion de Bases de datos: " + modulos.indexOf("Bases de datos"));
        System.out.println("Lista final: " + modulos);

        notas = new ArrayList<>();
        notas.add(7);
        notas.add(9);
        notas.add(5);
        notas.remove(0);
        notas.remove(Integer.valueOf(9));
        suma = 0;
        for (int nota : notas) {
            suma += nota;
        }
        System.out.println("\\nNotas tras quitar por posicion y por valor: " + notas + " (suma " + suma + ")");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U01 Colecciones Estructuras",
                },
                {
                    kind: "p",
                    texto: "Colecciones y estructuras avanzadas.",
                },
                {
                    kind: "code",
                    archivo: "U01_ColeccionesEstructuras.java",
                    codigo: `public class U01_ColeccionesEstructuras {
    public static void main(String[] args) {
        System.out.println("Map/Set/Queue y estructuras propias (grafo, hash)");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Linked List",
                },
                {
                    kind: "p",
                    texto: "Teoria: lista enlazada con LinkedList.",
                },
                {
                    kind: "p",
                    texto: "LinkedList guarda cada elemento enlazado al siguiente. Es comoda para insertar o quitar en los extremos con addFirst, addLast, removeFirst y removeLast. Para leer por posicion con get, ArrayList suele ser mejor. La misma clase sirve como cola (Queue) y como lista (List).",
                },
                {
                    kind: "code",
                    archivo: "U02_LinkedList.java",
                    codigo: `import java.util.LinkedList;

public class U02_LinkedList {

    public static void main(String[] args) {
        LinkedList<String> vagones;
        String primero, ultimo;

        vagones = new LinkedList<>();
        vagones.add("Mercancias");
        vagones.addFirst("Locomotora");
        vagones.addLast("Cola");
        vagones.add(2, "Pasajeros");

        System.out.println("Tren: " + vagones);
        primero = vagones.getFirst();
        ultimo = vagones.getLast();
        System.out.println("Primero: " + primero + " | Ultimo: " + ultimo);

        vagones.removeFirst();
        vagones.removeLast();
        System.out.println("Tras quitar extremos: " + vagones);
        System.out.println("Tamano: " + vagones.size());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Conjuntos",
                },
                {
                    kind: "p",
                    texto: "Teoria: conjuntos con HashSet, LinkedHashSet y TreeSet.",
                },
                {
                    kind: "p",
                    texto: "Un conjunto (Set) no admite elementos repetidos. HashSet no garantiza orden, LinkedHashSet respeta el orden de insercion y TreeSet ordena de forma natural. El metodo add devuelve false si el elemento ya estaba. Demo con operaciones de conjuntos: union (addAll), interseccion (retainAll) y diferencia (removeAll).",
                },
                {
                    kind: "code",
                    archivo: "U03_Conjuntos.java",
                    codigo: `import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.TreeSet;

public class U03_Conjuntos {

    public static void main(String[] args) {
        Set<String> etiquetas;
        Set<Integer> pares;
        Set<Integer> multiplosTres;
        Set<Integer> union;
        Set<Integer> interseccion;
        Set<Integer> diferencia;
        boolean nuevo;
        int numero;

        etiquetas = new LinkedHashSet<>();
        etiquetas.add("java");
        etiquetas.add("sql");
        nuevo = etiquetas.add("java");
        System.out.println("Etiquetas: " + etiquetas + " (java repetida se anade: " + nuevo + ")");

        pares = new TreeSet<>();
        multiplosTres = new TreeSet<>();
        for (numero = 1; numero <= 12; numero++) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
            if (numero % 3 == 0) {
                multiplosTres.add(numero);
            }
        }

        union = new TreeSet<>(pares);
        union.addAll(multiplosTres);
        interseccion = new TreeSet<>(pares);
        interseccion.retainAll(multiplosTres);
        diferencia = new TreeSet<>(pares);
        diferencia.removeAll(multiplosTres);

        System.out.println("\\nPares: " + pares);
        System.out.println("Multiplos de 3: " + multiplosTres);
        System.out.println("Union: " + union);
        System.out.println("Interseccion: " + interseccion);
        System.out.println("Pares que no son multiplo de 3: " + diferencia);
        System.out.println("HashSet vacio: " + new HashSet<String>().isEmpty());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Mapas",
                },
                {
                    kind: "p",
                    texto: "Teoria: mapas clave-valor con HashMap y TreeMap.",
                },
                {
                    kind: "p",
                    texto: "Un mapa asocia una clave unica a un valor. HashMap no ordena, LinkedHashMap respeta la insercion y TreeMap ordena por clave. Metodos clave: put, get, getOrDefault, containsKey, remove, merge y entrySet para recorrer pares. Ejemplo: contar letras de una palabra y recorrer el resultado ordenado.",
                },
                {
                    kind: "code",
                    archivo: "U04_Mapas.java",
                    codigo: `import java.util.HashMap;
import java.util.Map;
import java.util.TreeMap;

public class U04_Mapas {

    public static void main(String[] args) {
        Map<String, Integer> edades;
        Map<Character, Integer> letras;
        String palabra;
        int indice;
        char letra;

        edades = new HashMap<>();
        edades.put("Ana", 19);
        edades.put("Luis", 21);
        edades.put("Ana", 20);
        System.out.println("Edad de Ana: " + edades.get("Ana"));
        System.out.println("Edad de Pedro: " + edades.getOrDefault("Pedro", -1));
        System.out.println("Existe Luis: " + edades.containsKey("Luis"));
        edades.remove("Luis");
        System.out.println("Mapa final: " + edades);

        palabra = "colecciones";
        letras = new TreeMap<>();
        for (indice = 0; indice < palabra.length(); indice++) {
            letra = palabra.charAt(indice);
            letras.merge(letra, 1, Integer::sum);
        }

        System.out.println("\\nLetras de " + palabra + ":");
        for (Map.Entry<Character, Integer> entrada : letras.entrySet()) {
            System.out.println("  " + entrada.getKey() + " = " + entrada.getValue());
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Colas Pilas",
                },
                {
                    kind: "p",
                    texto: "Teoria: colas y pilas con Queue y Deque.",
                },
                {
                    kind: "p",
                    texto: "Una cola (FIFO) atiende primero al que llego antes: offer, peek y poll. Una pila (LIFO) saca primero el ultimo que entro: push, peek y pop sobre ArrayDeque. Se recomienda ArrayDeque en lugar de la clase antigua Stack.",
                },
                {
                    kind: "code",
                    archivo: "U05_ColasPilas.java",
                    codigo: `import java.util.ArrayDeque;
import java.util.Deque;
import java.util.LinkedList;
import java.util.Queue;

public class U05_ColasPilas {

    public static void main(String[] args) {
        Queue<String> cola;
        Deque<String> pila;
        String atendido, deshecho;

        cola = new LinkedList<>();
        cola.offer("Cliente 1");
        cola.offer("Cliente 2");
        cola.offer("Cliente 3");
        System.out.println("Primero en la cola: " + cola.peek());
        while (!cola.isEmpty()) {
            atendido = cola.poll();
            System.out.println("Atendido: " + atendido + " (quedan " + cola.size() + ")");
        }

        pila = new ArrayDeque<>();
        pila.push("Escribir titulo");
        pila.push("Anadir parrafo");
        pila.push("Poner negrita");
        System.out.println("\\nCima de la pila: " + pila.peek());
        while (!pila.isEmpty()) {
            deshecho = pila.pop();
            System.out.println("Deshecho: " + deshecho);
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Ordenacion",
                },
                {
                    kind: "p",
                    texto: "Teoria: ordenar colecciones con Collections.sort, Comparable y Comparator.",
                },
                {
                    kind: "p",
                    texto: "Collections.sort ordena listas de tipos con orden natural (String, Integer). Para tus propias clases hay dos caminos: implementar Comparable y definir compareTo, o pasar un Comparator externo. Con Comparator se pueden encadenar criterios usando thenComparing.",
                },
                {
                    kind: "code",
                    archivo: "U06_Ordenacion.java",
                    codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class U06_Ordenacion {

    static class Alumno implements Comparable<Alumno> {
        private final String nombre;
        private final int nota;

        Alumno(String nombre, int nota) {
            this.nombre = nombre;
            this.nota = nota;
        }

        String getNombre() {
            return nombre;
        }

        int getNota() {
            return nota;
        }

        @Override
        public int compareTo(Alumno otro) {
            return nombre.compareTo(otro.nombre);
        }

        @Override
        public String toString() {
            return nombre + "(" + nota + ")";
        }
    }

    public static void main(String[] args) {
        List<String> ciudades;
        List<Alumno> alumnos;

        ciudades = new ArrayList<>();
        ciudades.add("Sevilla");
        ciudades.add("Madrid");
        ciudades.add("Bilbao");
        Collections.sort(ciudades);
        System.out.println("Orden natural: " + ciudades);
        Collections.reverse(ciudades);
        System.out.println("Al reves: " + ciudades);

        alumnos = new ArrayList<>();
        alumnos.add(new Alumno("Marta", 8));
        alumnos.add(new Alumno("Ana", 8));
        alumnos.add(new Alumno("Luis", 5));

        Collections.sort(alumnos);
        System.out.println("\\nComparable (por nombre): " + alumnos);

        alumnos.sort(Comparator.comparingInt(Alumno::getNota).reversed().thenComparing(Alumno::getNombre));
        System.out.println("Comparator (nota desc, nombre asc): " + alumnos);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Frecuencia Map",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cuenta frecuencias de palabras con Map.",
                    solucion: `public class E01_FrecuenciaMap_Resuelto {
    public static void main(String[] args) {
        String[] palabras;
        java.util.Map<String, Integer> frecuencias;
        palabras = { "hola", "mundo", "hola", "java" };
        frecuencias = new java.util.HashMap<>();
        for (String palabra : palabras) {
            int actual = frecuencias.getOrDefault(palabra, 0);
            frecuencias.put(palabra, actual + 1);
        }
        System.out.println(frecuencias);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Frecuencias Map",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Recorre un array de palabras y devuelve un mapa con cuantas veces aparece cada una.\nUsa getOrDefault o containsKey para acumular.",
                    solucion: `import java.util.HashMap;
import java.util.Map;

public class E01_FrecuenciasMap_Resuelto {

    public static Map<String, Integer> contarFrecuencias(String[] datos) {
        Map<String, Integer> frecuencias;

        frecuencias = new HashMap<>();
        for (String dato : datos) {
            frecuencias.put(dato, frecuencias.getOrDefault(dato, 0) + 1);
        }
        return frecuencias;
    }

    public static void main(String[] args) {
        String[] palabras;

        palabras = new String[]{"java", "sql", "java", "poo", "sql", "java"};
        System.out.println(contarFrecuencias(palabras));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Lista Nombres",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un ArrayList de nombres con Ana, Luis, Marta y Pedro. Elimina a Luis, inserta\na Sara en la posicion 1 y muestra el tamano y cada nombre con su posicion.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E02_ListaNombres_Resuelto {

    public static void main(String[] args) {
        List<String> nombres;
        int indice;

        nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Marta");
        nombres.add("Pedro");
        nombres.remove("Luis");
        nombres.add(1, "Sara");

        System.out.println("Total: " + nombres.size());
        for (indice = 0; indice < nombres.size(); indice++) {
            System.out.println(indice + " -> " + nombres.get(indice));
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Set Unicos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Elimina duplicados con Set.",
                    solucion: `public class E02_SetUnicos_Resuelto {
    public static void main(String[] args) {
        java.util.List<String> lista;
        java.util.Set<String> unicos;
        lista = java.util.Arrays.asList("a", "b", "a", "c");
        unicos = new java.util.HashSet<>(lista);
        System.out.println(unicos);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Queue Cola",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Usa una cola (Queue) FIFO.",
                    solucion: `public class E03_QueueCola_Resuelto {
    public static void main(String[] args) {
        java.util.Queue<String> cola = new java.util.ArrayDeque<>();
        cola.offer("uno");
        cola.offer("dos");
        System.out.println(cola.poll());
        System.out.println(cola.poll());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Suma Media Maximo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dada una lista de notas 7, 4, 9, 6 y 10, calcula la suma, la media y la nota\nmaxima. Usa Collections.max para el maximo.",
                    solucion: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class E03_SumaMediaMaximo_Resuelto {

    public static void main(String[] args) {
        List<Integer> notas;
        int suma, maxima;
        double media;

        notas = new ArrayList<>(List.of(7, 4, 9, 6, 10));
        suma = 0;
        for (int nota : notas) {
            suma += nota;
        }
        media = (double) suma / notas.size();
        maxima = Collections.max(notas);

        System.out.println("Suma: " + suma);
        System.out.println("Media: " + media);
        System.out.println("Maxima: " + maxima);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Sin Duplicados Set",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dado un array de correos con repetidos, guarda solo los distintos respetando el\norden de llegada y cuenta cuantos duplicados se han descartado.",
                    solucion: `import java.util.LinkedHashSet;
import java.util.Set;

public class E04_SinDuplicadosSet_Resuelto {

    public static void main(String[] args) {
        String[] correos;
        Set<String> unicos;
        int duplicados;

        correos = new String[]{"a@mail.es", "b@mail.es", "a@mail.es", "c@mail.es", "b@mail.es"};
        unicos = new LinkedHashSet<>();
        duplicados = 0;

        for (String correo : correos) {
            if (!unicos.add(correo)) {
                duplicados++;
            }
        }

        System.out.println("Correos unicos: " + unicos);
        System.out.println("Duplicados descartados: " + duplicados);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Stack Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Simula una pila LIFO con Deque.",
                    solucion: `public class E04_StackIdea_Resuelto {
    public static void main(String[] args) {
        java.util.Deque<String> pila = new java.util.ArrayDeque<>();
        pila.push("fondo");
        pila.push("cima");
        System.out.println(pila.pop());
        System.out.println(pila.pop());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Tabla Hash Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Explica tabla hash con Map put/get.",
                    solucion: `public class E05_TablaHashIdea_Resuelto {
    public static void main(String[] args) {
        java.util.Map<Integer, String> tabla = new java.util.HashMap<>();
        tabla.put(1, "Ana");
        tabla.put(2, "Luis");
        System.out.println(tabla.get(1));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Union Interseccion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con los numeros del 1 al 12, crea el conjunto de pares y el de multiplos de 3.\nMuestra la union, la interseccion y los pares que no son multiplo de 3.",
                    solucion: `import java.util.Set;
import java.util.TreeSet;

public class E05_UnionInterseccion_Resuelto {

    public static void main(String[] args) {
        Set<Integer> pares;
        Set<Integer> multiplosTres;
        Set<Integer> union;
        Set<Integer> interseccion;
        Set<Integer> diferencia;
        int numero;

        pares = new TreeSet<>();
        multiplosTres = new TreeSet<>();
        for (numero = 1; numero <= 12; numero++) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
            if (numero % 3 == 0) {
                multiplosTres.add(numero);
            }
        }

        union = new TreeSet<>(pares);
        union.addAll(multiplosTres);
        interseccion = new TreeSet<>(pares);
        interseccion.retainAll(multiplosTres);
        diferencia = new TreeSet<>(pares);
        diferencia.removeAll(multiplosTres);

        System.out.println("Union: " + union);
        System.out.println("Interseccion: " + interseccion);
        System.out.println("Diferencia: " + diferencia);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "concurrencia",
            orden: 25,
            titulo: "Concurrencia y multihilo",
            resumen: "Crear un hilo con Runnable y esperar con join.",
            lecturaMin: 25,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Concurrencia",
                },
                {
                    kind: "p",
                    texto: "Crear un hilo con Runnable y esperar con join.",
                },
                {
                    kind: "code",
                    archivo: "U01_Concurrencia.java",
                    codigo: `public class U01_Concurrencia {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new Thread(() -> System.out.println("Hilo secundario"));
        hilo.start();
        hilo.join();
        System.out.println("Main tras join");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U01 Hilo Thread",
                },
                {
                    kind: "p",
                    texto: "Teoria: crear un hilo heredando de Thread.",
                },
                {
                    kind: "p",
                    texto: "Un hilo es un flujo de ejecucion independiente dentro del mismo programa. La forma mas directa es extender Thread y sobrescribir run. Se arranca con start (nunca con run, que ejecutaria en el hilo principal). El orden de salida entre hilos no esta garantizado, por eso se usa join para esperar al final.",
                },
                {
                    kind: "code",
                    archivo: "U01_HiloThread.java",
                    codigo: `public class U01_HiloThread {

    static class HiloSaludo extends Thread {
        private final String saludo;

        HiloSaludo(String nombre, String saludo) {
            super(nombre);
            this.saludo = saludo;
        }

        @Override
        public void run() {
            int paso;

            for (paso = 1; paso <= 3; paso++) {
                System.out.println(getName() + ": " + saludo + " " + paso);
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        HiloSaludo hiloUno, hiloDos;

        hiloUno = new HiloSaludo("Hilo-A", "hola");
        hiloDos = new HiloSaludo("Hilo-B", "adios");

        System.out.println("Hilo actual: " + Thread.currentThread().getName());
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();
        System.out.println("\\nLos dos hilos han terminado.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Runnable",
                },
                {
                    kind: "p",
                    texto: "Teoria: tareas con Runnable y expresiones lambda.",
                },
                {
                    kind: "p",
                    texto: "Runnable separa la tarea (que hacer) del hilo (quien lo ejecuta). Es la opcion preferida porque la clase puede heredar de otra. Como Runnable tiene un solo metodo, tambien se puede escribir como lambda. Ejemplo: una clase Runnable con parametros y una tarea lambda.",
                },
                {
                    kind: "code",
                    archivo: "U02_Runnable.java",
                    codigo: `public class U02_Runnable {

    static class TablaMultiplicar implements Runnable {
        private final int numero;

        TablaMultiplicar(int numero) {
            this.numero = numero;
        }

        @Override
        public void run() {
            int factor;

            for (factor = 1; factor <= 3; factor++) {
                System.out.println(Thread.currentThread().getName() + ": " + numero + " x " + factor + " = " + (numero * factor));
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread hiloTabla, hiloLambda;
        Runnable tareaLambda;

        hiloTabla = new Thread(new TablaMultiplicar(7), "Tabla-7");
        tareaLambda = () -> System.out.println(Thread.currentThread().getName() + ": tarea escrita como lambda");
        hiloLambda = new Thread(tareaLambda, "Lambda");

        hiloTabla.start();
        hiloLambda.start();
        hiloTabla.join();
        hiloLambda.join();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Join y Sleep",
                },
                {
                    kind: "p",
                    texto: "Teoria: esperar con sleep y join.",
                },
                {
                    kind: "p",
                    texto: "Thread.sleep pausa el hilo actual unos milisegundos y obliga a tratar InterruptedException. join hace que un hilo espere a que otro termine. Ejemplo: un hilo hace una cuenta atras con pausas mientras el principal espera antes de continuar.",
                },
                {
                    kind: "code",
                    archivo: "U03_JoinYSleep.java",
                    codigo: `public class U03_JoinYSleep {

    public static void main(String[] args) throws InterruptedException {
        Thread cuentaAtras;

        cuentaAtras = new Thread(() -> {
            int segundo;

            try {
                for (segundo = 3; segundo >= 1; segundo--) {
                    System.out.println("Faltan " + segundo);
                    Thread.sleep(300);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "CuentaAtras");

        System.out.println("Principal: lanzo la cuenta atras");
        cuentaAtras.start();
        cuentaAtras.join();
        System.out.println("Principal: despegue");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Synchronized",
                },
                {
                    kind: "p",
                    texto: "Teoria: condicion de carrera y synchronized.",
                },
                {
                    kind: "p",
                    texto: "Cuando varios hilos modifican la misma variable sin coordinacion se produce una condicion de carrera: contador++ son tres pasos (leer, sumar, escribir) y se pueden pisar. La palabra clave synchronized garantiza que solo un hilo a la vez ejecuta el bloque. Ejemplo: con 4 hilos y 100000 pasos cada uno, el contador inseguro puede quedar por debajo de 400000 (depende de la maquina) y el seguro siempre llega a 400000.",
                },
                {
                    kind: "code",
                    archivo: "U04_Synchronized.java",
                    codigo: `public class U04_Synchronized {

    private static int contadorInseguro = 0;
    private static int contadorSeguro = 0;
    private static final Object CERROJO = new Object();

    private static void incrementarSeguro() {
        synchronized (CERROJO) {
            contadorSeguro++;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread[] hilos;
        int indice;
        Runnable tarea;

        tarea = () -> {
            int paso;

            for (paso = 0; paso < 100000; paso++) {
                contadorInseguro++;
                incrementarSeguro();
            }
        };

        hilos = new Thread[4];
        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice] = new Thread(tarea);
            hilos[indice].start();
        }
        for (indice = 0; indice < hilos.length; indice++) {
            hilos[indice].join();
        }

        System.out.println("Inseguro (varia en cada ejecucion): " + contadorInseguro);
        System.out.println("Seguro con synchronized: " + contadorSeguro);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Atomic y Executor",
                },
                {
                    kind: "p",
                    texto: "Teoria: AtomicInteger y ExecutorService.",
                },
                {
                    kind: "p",
                    texto: "AtomicInteger ofrece operaciones atomicas (incrementAndGet) sin bloquear con synchronized. ExecutorService gestiona un grupo de hilos reutilizables: se le envian tareas con submit o execute, se llama a shutdown y se espera con awaitTermination. Callable es como Runnable pero devuelve un valor que se recoge con Future.get.",
                },
                {
                    kind: "code",
                    archivo: "U05_AtomicYExecutor.java",
                    codigo: `import java.util.concurrent.Callable;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

public class U05_AtomicYExecutor {

    public static void main(String[] args) throws InterruptedException, ExecutionException {
        ExecutorService piscina;
        AtomicInteger tareasHechas;
        Callable<Integer> cuadrado;
        Future<Integer> resultado;
        int indice;

        piscina = Executors.newFixedThreadPool(3);
        tareasHechas = new AtomicInteger(0);

        for (indice = 0; indice < 10; indice++) {
            piscina.execute(() -> tareasHechas.incrementAndGet());
        }

        cuadrado = () -> 12 * 12;
        resultado = piscina.submit(cuadrado);
        System.out.println("Resultado del Callable: " + resultado.get());

        piscina.shutdown();
        piscina.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println("Tareas Runnable completadas: " + tareasHechas.get());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Productor Consumidor",
                },
                {
                    kind: "p",
                    texto: "Teoria: productor y consumidor con BlockingQueue.",
                },
                {
                    kind: "p",
                    texto: "BlockingQueue es una cola segura entre hilos: put espera si esta llena y take espera si esta vacia, asi no hace falta wait ni notify a mano. Ejemplo: un productor envia numeros del 1 al 5 y un valor centinela -1 para avisar del final; el consumidor suma lo que recibe.",
                },
                {
                    kind: "code",
                    archivo: "U06_ProductorConsumidor.java",
                    codigo: `import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

public class U06_ProductorConsumidor {

    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<Integer> cola;
        Thread productor, consumidor;
        int[] suma;

        cola = new ArrayBlockingQueue<>(2);
        suma = new int[1];

        productor = new Thread(() -> {
            int numero;

            try {
                for (numero = 1; numero <= 5; numero++) {
                    cola.put(numero);
                    System.out.println("Produzco " + numero);
                }
                cola.put(-1);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "Productor");

        consumidor = new Thread(() -> {
            int recibido;

            try {
                recibido = cola.take();
                while (recibido != -1) {
                    suma[0] += recibido;
                    System.out.println("Consumo " + recibido);
                    recibido = cola.take();
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        }, "Consumidor");

        productor.start();
        consumidor.start();
        productor.join();
        consumidor.join();
        System.out.println("Suma consumida: " + suma[0]);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Contador Hilos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dos hilos incrementan 1000 veces un contador compartido. Protege el incremento para\r\nque el resultado final sea siempre 2000 y muestralo tras esperar a ambos hilos.",
                    solucion: `public class E01_ContadorHilos_Resuelto {

    private static int contador = 0;
    private static final Object CERROJO = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hiloUno, hiloDos;

        tarea = () -> {
            int paso;

            for (paso = 0; paso < 1000; paso++) {
                synchronized (CERROJO) {
                    contador++;
                }
            }
        };

        hiloUno = new Thread(tarea);
        hiloDos = new Thread(tarea);
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();

        System.out.println("Contador final: " + contador);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Crear Thread",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un Thread con Runnable que imprima su nombre y arrancalo con start.",
                    solucion: `public class E01_CrearThread_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Hilo: " + Thread.currentThread().getName());
        hilo = new Thread(tarea);
        hilo.start();
        hilo.join();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Hilo Extends Thread",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea una clase HiloSaludo que extienda Thread, reciba un nombre y un saludo y los\nimprima tres veces. Lanza dos hilos distintos y espera a que terminen.",
                    solucion: `public class E02_HiloExtendsThread_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo = new MiHilo();
        hilo.start();
        hilo.join();
    }

    static class MiHilo extends Thread {
        @Override
        public void run() {
            System.out.println("hola desde Thread");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Runnable Lambda",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Mismo ejercicio con lambda como Runnable.",
                    solucion: `public class E02_RunnableLambda_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> System.out.println("Lambda en " + Thread.currentThread().getName()));
        hilo.start();
        hilo.join();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Runnable Tablas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Runnable imprime tabla del 5 en un hilo.",
                    solucion: `public class E03_RunnableTablas_Resuelto {

    static class TablaMultiplicar implements Runnable {
        private final int numero;

        TablaMultiplicar(int numero) {
            this.numero = numero;
        }

        @Override
        public void run() {
            int factor;

            for (factor = 1; factor <= 5; factor++) {
                System.out.println(Thread.currentThread().getName() + ": " + numero + " x " + factor + " = " + (numero * factor));
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread hiloDos, hiloCinco;

        hiloDos = new Thread(new TablaMultiplicar(2), "Tabla-2");
        hiloCinco = new Thread(new TablaMultiplicar(5), "Tabla-5");
        hiloDos.start();
        hiloCinco.start();
        hiloDos.join();
        hiloCinco.join();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Start Vs Run",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Compara run() (sincrono) y start() (nuevo hilo) imprimiendo el nombre del hilo.",
                    solucion: `public class E03_StartVsRun_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Runnable tarea;
        Thread hilo;

        tarea = () -> System.out.println("Nombre: " + Thread.currentThread().getName());
        System.out.println("Llamando run en main:");
        tarea.run();
        hilo = new Thread(tarea);
        System.out.println("Llamando start:");
        hilo.start();
        hilo.join();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Join Basico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Espera a un hilo con join.",
                    solucion: `public class E04_JoinBasico_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread trabajo = new Thread(() -> System.out.println("trabajo"));
        trabajo.start();
        trabajo.join();
        System.out.println("main continua");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Join Suma Parcial",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dos hilos suman mitades de 1..100; join y total.",
                    solucion: `public class E04_JoinSumaParcial_Resuelto {

    static class SumaRango implements Runnable {
        private final int[] datos;
        private final int desde;
        private final int hasta;
        private long resultado;

        SumaRango(int[] datos, int desde, int hasta) {
            this.datos = datos;
            this.desde = desde;
            this.hasta = hasta;
        }

        @Override
        public void run() {
            int indice;

            resultado = 0;
            for (indice = desde; indice < hasta; indice++) {
                resultado += datos[indice];
            }
        }

        long getResultado() {
            return resultado;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        int[] datos;
        SumaRango primeraMitad, segundaMitad;
        Thread hiloUno, hiloDos;
        int indice;

        datos = new int[100];
        for (indice = 0; indice < datos.length; indice++) {
            datos[indice] = indice + 1;
        }

        primeraMitad = new SumaRango(datos, 0, 50);
        segundaMitad = new SumaRango(datos, 50, 100);
        hiloUno = new Thread(primeraMitad);
        hiloDos = new Thread(segundaMitad);
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();

        System.out.println("Suma total: " + (primeraMitad.getResultado() + segundaMitad.getResultado()));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Sleep Cuenta Atras",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Un hilo debe hacer una cuenta atras de 5 a 1 con una pausa de 400 ms entre numeros.\nEl principal espera a que acabe y despues escribe Despegue.",
                    solucion: `public class E05_SleepCuentaAtras_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        int contador = 3;
        while (contador >= 1) {
            System.out.println(contador);
            Thread.sleep(200);
            contador--;
        }
        System.out.println("ya");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Sleep Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Hilo que hace Sleep 500 ms entre mensajes.",
                    solucion: `public class E05_SleepIdea_Resuelto {
    public static void main(String[] args) throws InterruptedException {
        Thread hilo;

        hilo = new Thread(() -> {
            try {
                System.out.println("A");
                Thread.sleep(500);
                System.out.println("B");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        hilo.start();
        hilo.join();
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT6 · POO avanzada",
            nivel: "Avanzado",
            slug: "repaso-poo-avanzada",
            orden: 26,
            titulo: "Repaso de POO avanzada",
            resumen: "Teoria: repaso de herencia, clase abstracta e interfaz (UT6).",
            lecturaMin: 17,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Repaso Poo",
                },
                {
                    kind: "p",
                    texto: "Teoria: repaso de herencia, clase abstracta e interfaz (UT6).",
                },
                {
                    kind: "p",
                    texto: "Resumen en una sola demo de lo visto en u01 a u04: una clase abstracta fija el contrato comun (Figura), una interfaz anade una capacidad (Descriptible), las subclases heredan y sobrescriben, y el polimorfismo permite tratar todas las figuras como Figura dentro de una lista. Antes de examen, revisa tambien las practicas de u08examenes.",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoPoo.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;

public class U01_RepasoPoo {

    interface Descriptible {
        String describir();
    }

    abstract static class Figura implements Descriptible {
        protected final String nombre;

        Figura(String nombre) {
            this.nombre = nombre;
        }

        abstract double area();

        @Override
        public String describir() {
            return nombre + " con area " + String.format("%.2f", area());
        }
    }

    static class Circulo extends Figura {
        private final double radio;

        Circulo(double radio) {
            super("Circulo");
            this.radio = radio;
        }

        @Override
        double area() {
            return Math.PI * radio * radio;
        }
    }

    static class Rectangulo extends Figura {
        private final double base;
        private final double altura;

        Rectangulo(double base, double altura) {
            super("Rectangulo");
            this.base = base;
            this.altura = altura;
        }

        @Override
        double area() {
            return base * altura;
        }
    }

    public static void main(String[] args) {
        List<Figura> figuras;
        double areaTotal;

        figuras = new ArrayList<>();
        figuras.add(new Circulo(2));
        figuras.add(new Rectangulo(3, 4));
        areaTotal = 0;

        for (Figura figura : figuras) {
            System.out.println(figura.describir());
            areaTotal += figura.area();
        }
        System.out.println("\\nArea total: " + String.format("%.2f", areaTotal));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U01 Repaso Ut 6",
                },
                {
                    kind: "p",
                    texto: "Mini repaso: herencia + polimorfismo en una lista.",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoUt6.java",
                    codigo: `public class U01_RepasoUt6 {
    static class Forma { String nombre; Forma(String n){nombre=n;} }
    static class Circulo extends Forma { Circulo(String n){super(n);} }
    public static void main(String[] args) {
        Forma[] f = { new Circulo("c1"), new Forma("f1") };
        int indice;
        for (indice = 0; indice < f.length; indice++) {
            System.out.println(f[indice].nombre);
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Repaso Colecciones",
                },
                {
                    kind: "p",
                    texto: "Teoria: repaso de List, Set, Map y Deque (UT6).",
                },
                {
                    kind: "p",
                    texto: "Eleccion rapida de coleccion: List si importa el orden y puede haber repetidos, Set si no debe haber repetidos, Map si hay que buscar por clave, Deque como pila o cola. En la demo se parte de una misma lista de pedidos y se obtiene cada estructura para ver la diferencia de resultado.",
                },
                {
                    kind: "code",
                    archivo: "U02_RepasoColecciones.java",
                    codigo: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;

public class U02_RepasoColecciones {

    public static void main(String[] args) {
        List<String> pedidos;
        Set<String> clientesDistintos;
        Map<String, Integer> pedidosPorCliente;
        Deque<String> pendientes;
        String proximo;

        pedidos = new ArrayList<>(List.of("Ana", "Luis", "Ana", "Marta", "Ana", "Luis"));
        clientesDistintos = new LinkedHashSet<>(pedidos);
        pedidosPorCliente = new TreeMap<>();
        pendientes = new ArrayDeque<>();

        for (String cliente : pedidos) {
            pedidosPorCliente.merge(cliente, 1, Integer::sum);
            pendientes.push(cliente);
        }

        System.out.println("List (con repetidos): " + pedidos);
        System.out.println("Set (sin repetidos): " + clientesDistintos);
        System.out.println("Map (pedidos por cliente): " + pedidosPorCliente);

        proximo = pendientes.pop();
        System.out.println("Deque como pila, sale el ultimo: " + proximo);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Repaso Hilos",
                },
                {
                    kind: "p",
                    texto: "Teoria: repaso de hilos y sincronizacion (UT6).",
                },
                {
                    kind: "p",
                    texto: "Receta minima para un programa con hilos: definir la tarea (Runnable), crear los Thread, lanzar con start, esperar con join y proteger todo dato compartido con synchronized o con una clase atomica. Ejemplo: dos hilos acumulan en una cuenta compartida y el principal comprueba el total.",
                },
                {
                    kind: "code",
                    archivo: "U03_RepasoHilos.java",
                    codigo: `public class U03_RepasoHilos {

    static class Cuenta {
        private int saldo;

        synchronized void ingresar(int cantidad) {
            saldo += cantidad;
        }

        synchronized int getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Cuenta cuenta;
        Runnable tarea;
        Thread hiloUno, hiloDos;

        cuenta = new Cuenta();
        tarea = () -> {
            int paso;

            for (paso = 0; paso < 500; paso++) {
                cuenta.ingresar(2);
            }
        };

        hiloUno = new Thread(tarea, "Hilo-1");
        hiloDos = new Thread(tarea, "Hilo-2");
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();

        System.out.println("Saldo esperado: 2000");
        System.out.println("Saldo obtenido: " + cuenta.getSaldo());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Animales Polimorfismo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea una clase abstracta Animal con un metodo abstracto sonido y las subclases\r\nPerro y Gato. Guarda varios animales en una List y haz que cada uno diga su\r\nsonido.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E01_AnimalesPolimorfismo_Resuelto {

    abstract static class Animal {
        protected final String nombre;

        Animal(String nombre) {
            this.nombre = nombre;
        }

        abstract String sonido();
    }

    static class Perro extends Animal {
        Perro(String nombre) {
            super(nombre);
        }

        @Override
        String sonido() {
            return "guau";
        }
    }

    static class Gato extends Animal {
        Gato(String nombre) {
            super(nombre);
        }

        @Override
        String sonido() {
            return "miau";
        }
    }

    public static void main(String[] args) {
        List<Animal> animales;

        animales = new ArrayList<>();
        animales.add(new Perro("Toby"));
        animales.add(new Gato("Misi"));
        animales.add(new Perro("Rex"));

        for (Animal animal : animales) {
            System.out.println(animal.nombre + " dice " + animal.sonido());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Herencia Rapida",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Clase Forma con color; Circulo extends y muestra color heredado.",
                    solucion: `public class E01_HerenciaRapida_Resuelto {
    static class Forma {
        String color;
        Forma(String color) { this.color = color; }
    }
    static class Circulo extends Forma {
        double radio;
        Circulo(String color, double radio) {
            super(color);
            this.radio = radio;
        }
    }
    public static void main(String[] args) {
        Circulo c = new Circulo("rojo", 2);
        System.out.println(c.color + " r=" + c.radio);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Figuras Area Mayor",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define una clase abstracta Figura con area() y las subclases Circulo y Rectangulo.\r\nCon una lista de figuras muestra la suma de areas y cual es la figura de mayor area.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E02_FigurasAreaMayor_Resuelto {

    abstract static class Figura {
        protected final String nombre;

        Figura(String nombre) {
            this.nombre = nombre;
        }

        abstract double area();
    }

    static class Circulo extends Figura {
        private final double radio;

        Circulo(double radio) {
            super("Circulo");
            this.radio = radio;
        }

        @Override
        double area() {
            return Math.PI * radio * radio;
        }
    }

    static class Rectangulo extends Figura {
        private final double base;
        private final double altura;

        Rectangulo(double base, double altura) {
            super("Rectangulo");
            this.base = base;
            this.altura = altura;
        }

        @Override
        double area() {
            return base * altura;
        }
    }

    public static void main(String[] args) {
        List<Figura> figuras;
        Figura mayor;
        double suma;

        figuras = new ArrayList<>();
        figuras.add(new Circulo(1.5));
        figuras.add(new Rectangulo(3, 4));
        figuras.add(new Circulo(2));
        mayor = null;
        suma = 0;

        for (Figura figura : figuras) {
            suma += figura.area();
            if (mayor == null || figura.area() > mayor.area()) {
                mayor = figura;
            }
        }

        System.out.println("Suma de areas: " + String.format("%.2f", suma));
        System.out.println("Mayor: " + mayor.nombre + " con " + String.format("%.2f", mayor.area()));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Poli Rapido",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Metodo pintar(Forma f) imprime color.",
                    solucion: `public class E02_PoliRapido_Resuelto {
    static class Forma { String color; Forma(String c){color=c;} }
    static void pintar(Forma f) { System.out.println("Color " + f.color); }
    static class Triangulo extends Forma { Triangulo(String c){super(c);} }
    public static void main(String[] args) {
        pintar(new Triangulo("azul"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Abstract Rapido",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Figura abstracta y Cuadrado.",
                    solucion: `public class E03_AbstractRapido_Resuelto {
    abstract static class Figura { abstract double area(); }
    static class Cuadrado extends Figura {
        double lado;
        Cuadrado(double lado) { this.lado = lado; }
        double area() { return lado * lado; }
    }
    public static void main(String[] args) {
        Figura f = new Cuadrado(3);
        System.out.println(f.area());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Interfaz Pagable",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea la interfaz Pagable con importe(). Haz que Empleado (salario mensual) y\r\nFactura (base mas IVA del 21 por ciento) la implementen. Suma lo que hay que pagar en total\r\nde una List.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E03_InterfazPagable_Resuelto {

    interface Pagable {
        double importe();
    }

    static class Empleado implements Pagable {
        private final double salarioMensual;

        Empleado(double salarioMensual) {
            this.salarioMensual = salarioMensual;
        }

        @Override
        public double importe() {
            return salarioMensual;
        }
    }

    static class Factura implements Pagable {
        private final double base;

        Factura(double base) {
            this.base = base;
        }

        @Override
        public double importe() {
            return base * 1.21;
        }
    }

    public static void main(String[] args) {
        List<Pagable> pagos;
        double total;

        pagos = new ArrayList<>();
        pagos.add(new Empleado(1800));
        pagos.add(new Factura(200));
        pagos.add(new Empleado(2100));
        total = 0;

        for (Pagable pago : pagos) {
            total += pago.importe();
        }

        System.out.println("Total a pagar: " + String.format("%.2f", total));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Interfaz Rapida",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Mostrable con mostrar().",
                    solucion: `public class E04_InterfazRapida_Resuelto {
    interface Mostrable { void mostrar(); }
    static class Mensaje implements Mostrable {
        String texto;
        Mensaje(String texto) { this.texto = texto; }
        public void mostrar() { System.out.println(texto); }
    }
    public static void main(String[] args) {
        Mostrable m = new Mensaje("Hola");
        m.mostrar();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Inventario Mapa",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Gestiona un inventario con un Map producto-stock. Anade tres productos, registra\r\nuna venta de 4 unidades y una reposicion de 10, y muestra los productos con menos de 5\r\nunidades.",
                    solucion: `import java.util.Map;
import java.util.TreeMap;

public class E04_InventarioMapa_Resuelto {

    public static void main(String[] args) {
        Map<String, Integer> stock;

        stock = new TreeMap<>();
        stock.put("Cuaderno", 12);
        stock.put("Boligrafo", 6);
        stock.put("Regla", 3);

        stock.merge("Boligrafo", -4, Integer::sum);
        stock.merge("Regla", 10, Integer::sum);

        for (Map.Entry<String, Integer> producto : stock.entrySet()) {
            System.out.println(producto.getKey() + ": " + producto.getValue());
            if (producto.getValue() < 5) {
                System.out.println("  stock bajo en " + producto.getKey());
            }
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Empleados Sin Duplicados",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea la clase Empleado con dni y nombre. Sobrescribe equals y hashCode usando solo\r\nel dni y comprueba con un HashSet que dos empleados con el mismo dni no se guardan dos veces.",
                    solucion: `import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class E05_EmpleadosSinDuplicados_Resuelto {

    static class Empleado {
        private final String dni;
        private final String nombre;

        Empleado(String dni, String nombre) {
            this.dni = dni;
            this.nombre = nombre;
        }

        @Override
        public boolean equals(Object objeto) {
            Empleado otro;

            if (this == objeto) {
                return true;
            }
            if (objeto == null || getClass() != objeto.getClass()) {
                return false;
            }
            otro = (Empleado) objeto;
            return dni.equals(otro.dni);
        }

        @Override
        public int hashCode() {
            return Objects.hash(dni);
        }

        @Override
        public String toString() {
            return nombre + " (" + dni + ")";
        }
    }

    public static void main(String[] args) {
        Set<Empleado> plantilla;
        boolean anadido;

        plantilla = new HashSet<>();
        plantilla.add(new Empleado("11111111A", "Ana"));
        plantilla.add(new Empleado("22222222B", "Luis"));
        anadido = plantilla.add(new Empleado("11111111A", "Ana Lopez"));

        System.out.println("Se anadio el repetido: " + anadido);
        System.out.println("Empleados distintos: " + plantilla.size());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Map Frecuencias",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Map palabra->frecuencia con tres palabras repetidas.",
                    solucion: `import java.util.HashMap;
import java.util.Map;

public class E05_MapFrecuencias_Resuelto {

    public static void main(String[] args) {
        Map<String, Integer> freq;
        String[] palabras;
        int indice, cuenta;
        String palabra;

        freq = new HashMap<>();
        palabras = new String[] { "sol", "sol", "mar", "sol" };
        for (indice = 0; indice < palabras.length; indice++) {
            palabra = palabras[indice];
            cuenta = freq.getOrDefault(palabra, 0);
            freq.put(palabra, cuenta + 1);
        }
        System.out.println(freq);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT7 · Persistencia y API",
            nivel: "Avanzado",
            slug: "jdbc",
            orden: 27,
            titulo: "JDBC",
            resumen: "tener el entorno listo antes de escribir la primera linea de JDBC y entender el\nvocabulario basico (driver, URL, conexion, sentencia, resultado).",
            lecturaMin: 38,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Entorno Xampp",
                },
                {
                    kind: "p",
                    texto: "tener el entorno listo antes de escribir la primera linea de JDBC y entender el\nvocabulario basico (driver, URL, conexion, sentencia, resultado).",
                },
                {
                    kind: "p",
                    texto: "1. XAMPP: instala XAMPP (https://www.apachefriends.org/), abre el panel de control y arranca MySQL. Apache solo hace falta si quieres phpMyAdmin en http://localhost/phpmyadmin (usuario root, contrasena vacia). Si el puerto 3306 esta ocupado, otro MySQL esta corriendo y hay que pararlo.",
                },
                {
                    kind: "p",
                    texto: "2. Conector: MySQL Connector/J es el driver que traduce las llamadas JDBC al protocolo de MySQL. Se descarga de https://dev.mysql.com/downloads/connector/j/ (Platform Independent) y el jar debe estar en el classpath. Sin el jar aparece ClassNotFoundException com.mysql.cj.jdbc.Driver.",
                },
                {
                    kind: "p",
                    texto: "3. Base de datos de teoria: ejecuta jdbc_teoria.sql (esta carpeta) en phpMyAdmin. Crea la base JdbcTeoria con la tabla libros (id, titulo, autor, precio, stock) y unas filas de ejemplo. Todos los demos y ejercicios de u01jdbc usan esa tabla.",
                },
                {
                    kind: "code",
                    archivo: "U01_EntornoXampp.java",
                    codigo: `public class U01_EntornoXampp {

    public static void main(String[] args) {
        String host, baseDatos, url;
        int puerto, paso;
        String[] pasos;

        host = "localhost";
        puerto = 3306;
        baseDatos = "JdbcTeoria";
        url = "jdbc:mysql://" + host + ":" + puerto + "/" + baseDatos;
        pasos = new String[] {
                "1. DriverManager.getConnection(url, usuario, clave)",
                "2. conexion.createStatement() o prepareStatement(sql)",
                "3. executeQuery (SELECT) o executeUpdate (INSERT, UPDATE, DELETE)",
                "4. while (filas.next()) para recorrer el ResultSet",
                "5. cerrar ResultSet, Statement y Connection (try-with-resources)"
        };

        System.out.println("Anatomia de la URL JDBC");
        System.out.println("  protocolo : jdbc:mysql://");
        System.out.println("  servidor  : " + host);
        System.out.println("  puerto    : " + puerto);
        System.out.println("  base      : " + baseDatos);
        System.out.println("  URL final : " + url);

        System.out.println("\\nLos cinco pasos de JDBC");
        for (paso = 0; paso < pasos.length; paso++) {
            System.out.println("  " + pasos[paso]);
        }

        System.out.println("\\nChecklist: MySQL activo, jdbc_teoria.sql ejecutado, Connector/J en el classpath.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Jdbc Teoria Connection",
                },
                {
                    kind: "p",
                    texto: "centralizar URL, usuario y contrasena en un solo sitio (DRY) para que cambiar de\nservidor no obligue a tocar cada ejercicio.",
                },
                {
                    kind: "p",
                    texto: "Datos por defecto de XAMPP: host localhost, puerto 3306, usuario root y contrasena vacia. La URL lleva useSSL=false, allowPublicKeyRetrieval=true y serverTimezone=UTC para evitar avisos de MySQL 8.",
                },
                {
                    kind: "p",
                    texto: "Class.forName carga el driver de forma explicita. Desde JDBC 4 no es obligatorio, pero se deja por didactica y para dar un mensaje claro si falta el jar.",
                },
                {
                    kind: "p",
                    texto: "El constructor es privado porque la clase solo tiene metodos estaticos. El main hace una prueba rapida: abre la conexion, imprime el AutoCommit y la cierra.",
                },
                {
                    kind: "code",
                    archivo: "U02_JdbcTeoriaConnection.java",
                    codigo: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

public class U02_JdbcTeoriaConnection {

    private static final String HOST = "localhost";
    private static final int PUERTO = 3306;
    private static final String BASE_DATOS = "JdbcTeoria";
    private static final String USUARIO = "root";
    private static final String CLAVE = "";

    private U02_JdbcTeoriaConnection() {
    }

    public static Connection getConnection() throws SQLException {
        String url;
        Properties propiedades;

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new SQLException("No se encontro el driver MySQL. Anade mysql-connector-j.jar al classpath.", e);
        }

        url = "jdbc:mysql://" + HOST + ":" + PUERTO + "/" + BASE_DATOS
                + "?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";

        propiedades = new Properties();
        propiedades.setProperty("user", USUARIO);
        propiedades.setProperty("password", CLAVE);
        return DriverManager.getConnection(url, propiedades);
    }

    public static void main(String[] args) {
        try (Connection conexion = getConnection()) {
            System.out.println("Conexion OK a " + BASE_DATOS + " en " + HOST + ":" + PUERTO);
            System.out.println("AutoCommit: " + conexion.getAutoCommit());
        } catch (SQLException e) {
            System.err.println("Error SQL: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Conexion Jdbc",
                },
                {
                    kind: "p",
                    texto: "abrir y cerrar una Connection con try-with-resources, leer DatabaseMetaData y\nreconocer los fallos tipicos de conexion.",
                },
                {
                    kind: "p",
                    texto: "Requisitos: MySQL activo en XAMPP, jdbc_teoria.sql ejecutado y Connector/J en el classpath. Credenciales en U02_JdbcTeoriaConnection.",
                },
                {
                    kind: "p",
                    texto: "Una Connection es la sesion con la base de datos. Es un recurso caro: se abre, se usa y se cierra. try-with-resources la cierra aunque haya excepcion, sin escribir finally.",
                },
                {
                    kind: "p",
                    texto: "DatabaseMetaData describe el servidor y el driver (producto, version, URL). Sirve para comprobar a que base te has conectado.",
                },
                {
                    kind: "code",
                    archivo: "U03_ConexionJdbc.java",
                    codigo: `import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.SQLException;

public class U03_ConexionJdbc {

    public static void main(String[] args) {
        System.out.println("1) CONEXION BASICA");
        ejemploConexionBasica();
        System.out.println("\\n2) METADATOS DE LA BASE DE DATOS");
        ejemploMetadatos();
        System.out.println("\\n3) ERRORES FRECUENTES");
        ejemploErroresComunes();
    }

    private static void ejemploConexionBasica() {
        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            System.out.println("Conectado correctamente.");
            System.out.println("Cerrada? " + conexion.isClosed());
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void ejemploMetadatos() {
        DatabaseMetaData metadatos;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            metadatos = conexion.getMetaData();
            System.out.println("Producto: " + metadatos.getDatabaseProductName());
            System.out.println("Version: " + metadatos.getDatabaseProductVersion());
            System.out.println("Driver: " + metadatos.getDriverName());
            System.out.println("URL: " + metadatos.getURL());
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void ejemploErroresComunes() {
        System.out.println("- Communications link failure: MySQL esta parado en XAMPP");
        System.out.println("- Unknown database: falta ejecutar jdbc_teoria.sql");
        System.out.println("- ClassNotFoundException del driver: falta el jar en el classpath");
        System.out.println("- Access denied: revisa USUARIO y CLAVE en U02_JdbcTeoriaConnection");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
        System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Statement Select",
                },
                {
                    kind: "p",
                    texto: "ejecutar consultas de lectura y recorrer el resultado fila a fila.",
                },
                {
                    kind: "p",
                    texto: "Patron: createStatement, executeQuery(sql) y while (filas.next()). El cursor del ResultSet empieza antes de la primera fila; cada next() avanza una fila y devuelve false cuando no quedan mas.",
                },
                {
                    kind: "p",
                    texto: "Se lee por nombre de columna (getString, getInt, getDouble) o por posicion empezando en 1. Es mas legible por nombre.",
                },
                {
                    kind: "p",
                    texto: "COUNT(*) devuelve siempre una fila: se lee con if (filas.next()) y no con while.",
                },
                {
                    kind: "code",
                    archivo: "U04_StatementSelect.java",
                    codigo: `import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class U04_StatementSelect {

    public static void main(String[] args) {
        System.out.println("1) LISTAR TODOS LOS LIBROS");
        listarTodos();
        System.out.println("\\n2) CONTAR REGISTROS");
        contarLibros();
        System.out.println("\\n3) SELECT CON WHERE (precio mayor que 30)");
        selectConCondicion();
    }

    private static void listarTodos() {
        String sql, titulo, autor;
        int id, stock;
        double precio;

        sql = "SELECT id, titulo, autor, precio, stock FROM libros ORDER BY id";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            while (filas.next()) {
                id = filas.getInt("id");
                titulo = filas.getString("titulo");
                autor = filas.getString("autor");
                precio = filas.getDouble("precio");
                stock = filas.getInt("stock");
                System.out.printf("  [%d] %s - %s (%.2f EUR, stock %d)%n", id, titulo, autor, precio, stock);
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void contarLibros() {
        String sql;

        sql = "SELECT COUNT(*) AS total FROM libros";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            if (filas.next()) {
                System.out.println("Total libros: " + filas.getInt("total"));
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void selectConCondicion() {
        String sql;

        sql = "SELECT titulo, precio FROM libros WHERE precio > 30 ORDER BY precio DESC";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            while (filas.next()) {
                System.out.println("  " + filas.getString("titulo") + ": " + filas.getDouble("precio") + " EUR");
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Prepared Statement Crud",
                },
                {
                    kind: "p",
                    texto: "ejecutar el CRUD completo con parametros seguros.",
                },
                {
                    kind: "p",
                    texto: "PreparedStatement lleva el SQL con marcadores de posicion (?) y los valores se asignan con setString, setInt, setDouble, etc. La numeracion de los ? empieza en 1.",
                },
                {
                    kind: "p",
                    texto: "executeUpdate devuelve el numero de filas afectadas: mayor que 0 significa que el UPDATE o DELETE encontro algo. Con RETURN_GENERATED_KEYS se recupera el id AUTO_INCREMENT del INSERT con getGeneratedKeys.",
                },
                {
                    kind: "p",
                    texto: "Inyeccion SQL: si se concatena la entrada del usuario dentro del SQL, un texto como ' OR '1'='1 cambia el significado de la consulta. Con ? el valor viaja aparte y nunca se interpreta como SQL.",
                },
                {
                    kind: "code",
                    archivo: "U05_PreparedStatementCrud.java",
                    codigo: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class U05_PreparedStatementCrud {

    public static void main(String[] args) {
        int idNuevo;
        boolean actualizado, borrado;

        idNuevo = insertarLibro("Patrones de diseno", "GoF", 42.00, 3);
        System.out.println("Insertado id: " + idNuevo);

        if (idNuevo > 0) {
            actualizado = actualizarPrecio(idNuevo, 38.50);
            System.out.println("Precio actualizado? " + actualizado);

            mostrarLibro(idNuevo);

            borrado = eliminarLibro(idNuevo);
            System.out.println("Eliminado? " + borrado);
        }

        demoInyeccionSql();
    }

    private static int insertarLibro(String titulo, String autor, double precio, int stock) {
        String sql;

        sql = "INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            preparada.setString(1, titulo);
            preparada.setString(2, autor);
            preparada.setDouble(3, precio);
            preparada.setInt(4, stock);
            preparada.executeUpdate();

            try (ResultSet claves = preparada.getGeneratedKeys()) {
                if (claves.next()) {
                    return claves.getInt(1);
                }
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
        return -1;
    }

    private static boolean actualizarPrecio(int id, double nuevoPrecio) {
        String sql;

        sql = "UPDATE libros SET precio = ? WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setDouble(1, nuevoPrecio);
            preparada.setInt(2, id);
            return preparada.executeUpdate() > 0;
        } catch (SQLException e) {
            imprimirError(e);
            return false;
        }
    }

    private static void mostrarLibro(int id) {
        String sql;

        sql = "SELECT titulo, precio FROM libros WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setInt(1, id);
            try (ResultSet filas = preparada.executeQuery()) {
                if (filas.next()) {
                    System.out.println("  " + filas.getString("titulo") + " cuesta " + filas.getDouble("precio") + " EUR");
                }
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static boolean eliminarLibro(int id) {
        String sql;

        sql = "DELETE FROM libros WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setInt(1, id);
            return preparada.executeUpdate() > 0;
        } catch (SQLException e) {
            imprimirError(e);
            return false;
        }
    }

    private static void demoInyeccionSql() {
        String entradaMaliciosa;

        entradaMaliciosa = "' OR '1'='1";
        System.out.println("\\nPor que no concatenar SQL");
        System.out.println("Entrada del usuario: " + entradaMaliciosa);
        System.out.println("Mal (concatenacion): SELECT * FROM libros WHERE titulo = '" + entradaMaliciosa + "'");
        System.out.println("Bien (PreparedStatement): SELECT * FROM libros WHERE titulo = ?  (el valor viaja aparte)");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Transacciones",
                },
                {
                    kind: "p",
                    texto: "agrupar varias sentencias en una unidad atomica: o se aplican todas o no se aplica\nninguna.",
                },
                {
                    kind: "p",
                    texto: "Por defecto cada sentencia se confirma sola (autocommit activado). Para agrupar se llama a setAutoCommit(false), se ejecutan las sentencias y se termina con commit(). Si algo falla, rollback() deshace todo desde el ultimo commit.",
                },
                {
                    kind: "p",
                    texto: "Buena practica: guardar el valor anterior de autocommit y restaurarlo en el finally, porque la conexion puede reutilizarse.",
                },
                {
                    kind: "p",
                    texto: "Ejemplo del demo: transferir stock de un libro a otro. Primero se resta al origen (solo si hay stock suficiente) y despues se suma al destino. Si el origen no tiene stock se lanza una SQLException y el rollback deja la tabla igual que estaba.",
                },
                {
                    kind: "code",
                    archivo: "U06_Transacciones.java",
                    codigo: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class U06_Transacciones {

    public static void main(String[] args) {
        System.out.println("1) TRANSFERENCIA CORRECTA");
        transferirStock(1, 2, 2);
        System.out.println("\\n2) TRANSFERENCIA IMPOSIBLE (rollback)");
        transferirStock(1, 2, 9999);
        System.out.println("  Los datos no deben haber cambiado por el rollback.");
    }

    private static void transferirStock(int idOrigen, int idDestino, int cantidad) {
        String sqlRestar, sqlSumar;
        boolean autoCommitAnterior;
        int filasRestadas;

        sqlRestar = "UPDATE libros SET stock = stock - ? WHERE id = ? AND stock >= ?";
        sqlSumar = "UPDATE libros SET stock = stock + ? WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            autoCommitAnterior = conexion.getAutoCommit();
            conexion.setAutoCommit(false);

            try (PreparedStatement restar = conexion.prepareStatement(sqlRestar);
                 PreparedStatement sumar = conexion.prepareStatement(sqlSumar)) {

                restar.setInt(1, cantidad);
                restar.setInt(2, idOrigen);
                restar.setInt(3, cantidad);
                filasRestadas = restar.executeUpdate();

                if (filasRestadas == 0) {
                    throw new SQLException("Stock insuficiente en el libro origen");
                }

                sumar.setInt(1, cantidad);
                sumar.setInt(2, idDestino);
                sumar.executeUpdate();

                conexion.commit();
                System.out.println("  Transaccion confirmada (commit).");
            } catch (SQLException e) {
                conexion.rollback();
                System.out.println("  Transaccion revertida (rollback): " + e.getMessage());
            } finally {
                conexion.setAutoCommit(autoCommitAnterior);
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void imprimirError(SQLException e) {
        SQLException causa;

        System.err.println("SQLException: " + e.getMessage());
        System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());

        causa = e.getNextException();
        while (causa != null) {
            System.err.println("  Causa encadenada: " + causa.getMessage());
            causa = causa.getNextException();
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Tipos Sql y Java",
                },
                {
                    kind: "p",
                    texto: "elegir el metodo correcto para leer o escribir cada columna.",
                },
                {
                    kind: "p",
                    texto: "INT se lee con getInt, BIGINT con getLong, DECIMAL con getBigDecimal (o getDouble si no importa la precision), VARCHAR y TEXT con getString, DATE con getDate, TIMESTAMP con getTimestamp y TINYINT(1) o BOOLEAN con getBoolean.",
                },
                {
                    kind: "p",
                    texto: "Los tipos primitivos de ResultSet devuelven 0 o false cuando la columna es NULL. Para distinguir un NULL real se llama a wasNull() justo despues del get, o se usa getObject, que devuelve null.",
                },
                {
                    kind: "p",
                    texto: "En PreparedStatement existe el mismo juego de metodos set. Para escribir un NULL se usa setNull(posicion, java.sql.Types.XXX).",
                },
                {
                    kind: "code",
                    archivo: "U07_TiposSqlYJava.java",
                    codigo: `import java.util.LinkedHashMap;
import java.util.Map;

public class U07_TiposSqlYJava {

    public static void main(String[] args) {
        Map<String, String> equivalencias;
        Map<String, Object> fila;
        Object stock;

        equivalencias = new LinkedHashMap<>();
        equivalencias.put("INT", "int / getInt / setInt");
        equivalencias.put("BIGINT", "long / getLong / setLong");
        equivalencias.put("DECIMAL(8,2)", "BigDecimal / getBigDecimal / setBigDecimal");
        equivalencias.put("DOUBLE", "double / getDouble / setDouble");
        equivalencias.put("VARCHAR(100)", "String / getString / setString");
        equivalencias.put("DATE", "java.sql.Date / getDate / setDate");
        equivalencias.put("TIMESTAMP", "java.sql.Timestamp / getTimestamp / setTimestamp");
        equivalencias.put("BOOLEAN", "boolean / getBoolean / setBoolean");

        System.out.println("Tipo SQL -> tipo Java / lectura / escritura");
        for (String tipoSql : equivalencias.keySet()) {
            System.out.println("  " + tipoSql + " -> " + equivalencias.get(tipoSql));
        }

        fila = new LinkedHashMap<>();
        fila.put("titulo", "Java Basico");
        fila.put("stock", null);

        stock = fila.get("stock");
        System.out.println("\\nColumna stock con NULL");
        System.out.println("  getInt devolveria 0 (no distingue NULL de cero)");
        System.out.println("  getObject devuelve: " + stock + " (aqui si se distingue)");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U08 Cierre de Recursos",
                },
                {
                    kind: "p",
                    texto: "entender por que Connection, Statement y ResultSet se declaran en el parentesis del\ntry y en que orden se cierran.",
                },
                {
                    kind: "p",
                    texto: "Cualquier clase que implemente AutoCloseable puede ir en try-with-resources. Java cierra los recursos automaticamente al salir del bloque, tanto si todo va bien como si hay excepcion, y lo hace en orden inverso al de apertura: primero el ResultSet, despues el Statement y al final la Connection.",
                },
                {
                    kind: "p",
                    texto: "Sin try-with-resources habria que escribir un finally con tres close anidados, cada uno dentro de su propio try, para no perder ninguno si el primero falla.",
                },
                {
                    kind: "p",
                    texto: "El demo define una clase interna Recurso que imprime al abrirse y al cerrarse. Se simula el patron completo de JDBC, un fallo a mitad de camino y se comprueba que el cierre ocurre igualmente.",
                },
                {
                    kind: "code",
                    archivo: "U08_CierreDeRecursos.java",
                    codigo: `public class U08_CierreDeRecursos {

    static class Recurso implements AutoCloseable {
        private final String nombre;

        Recurso(String nombre) {
            this.nombre = nombre;
            System.out.println("  abre " + nombre);
        }

        @Override
        public void close() {
            System.out.println("  cierra " + nombre);
        }
    }

    public static void main(String[] args) {
        System.out.println("1) FLUJO NORMAL");
        flujoNormal();
        System.out.println("\\n2) FALLO A MITAD DE CAMINO");
        flujoConFallo();
    }

    private static void flujoNormal() {
        try (Recurso conexion = new Recurso("Connection");
             Recurso sentencia = new Recurso("Statement");
             Recurso filas = new Recurso("ResultSet")) {
            System.out.println("  usa los tres recursos");
        }
    }

    private static void flujoConFallo() {
        try (Recurso conexion = new Recurso("Connection");
             Recurso sentencia = new Recurso("Statement")) {
            System.out.println("  ejecuta la consulta");
            throw new IllegalStateException("fallo simulado de SQL");
        } catch (IllegalStateException e) {
            System.out.println("  capturado: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Probar Conexion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Abre una conexion a JdbcTeoria con try-with-resources e imprime Conexion OK si no esta\ncerrada. Si falla, imprime getMessage y getSQLState de la SQLException.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.SQLException;

public class E01_ProbarConexion_Resuelto {

    public static void main(String[] args) {
        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            if (!conexion.isClosed()) {
                System.out.println("Conexion OK");
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Listar Libros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lista los libros de la tabla libros ordenados por id con el formato [id] titulo, una\nlinea por libro. Usa Statement, ResultSet y while (filas.next()).",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class E02_ListarLibros_Resuelto {

    public static void main(String[] args) {
        String sql, titulo;
        int id;

        sql = "SELECT id, titulo FROM libros ORDER BY id";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            while (filas.next()) {
                id = filas.getInt("id");
                titulo = filas.getString("titulo");
                System.out.println("[" + id + "] " + titulo);
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Insertar Libro",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Inserta un libro con PreparedStatement: titulo Introduccion a JDBC, autor Clase FP,\nprecio 19.99 y stock 10. Imprime Nuevo id: X con el id generado, o Nuevo id: -1 si no se\nobtiene.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class E03_InsertarLibro_Resuelto {

    public static void main(String[] args) {
        String sql;
        int idNuevo;

        sql = "INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)";
        idNuevo = -1;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            preparada.setString(1, "Introduccion a JDBC");
            preparada.setString(2, "Clase FP");
            preparada.setDouble(3, 19.99);
            preparada.setInt(4, 10);
            preparada.executeUpdate();

            try (ResultSet claves = preparada.getGeneratedKeys()) {
                if (claves.next()) {
                    idNuevo = claves.getInt(1);
                }
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }

        System.out.println("Nuevo id: " + idNuevo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Metadatos Bd",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime el nombre del producto, la version y el nombre del driver de la base de datos\nusando DatabaseMetaData, una linea para cada dato.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.SQLException;

public class E04_MetadatosBd_Resuelto {

    public static void main(String[] args) {
        DatabaseMetaData metadatos;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            metadatos = conexion.getMetaData();
            System.out.println("Producto: " + metadatos.getDatabaseProductName());
            System.out.println("Version: " + metadatos.getDatabaseProductVersion());
            System.out.println("Driver: " + metadatos.getDriverName());
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Contar Libros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime Total de libros: N usando SELECT COUNT(*). Recuerda que COUNT devuelve una\nsola fila.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class E05_ContarLibros_Resuelto {

    public static void main(String[] args) {
        String sql;

        sql = "SELECT COUNT(*) AS total FROM libros";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             Statement sentencia = conexion.createStatement();
             ResultSet filas = sentencia.executeQuery(sql)) {

            if (filas.next()) {
                System.out.println("Total de libros: " + filas.getInt("total"));
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Libros Caros",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Lista titulo y precio de los libros con precio mayor que un minimo (30.0), del mas\ncaro al mas barato. El minimo debe ir como parametro de un PreparedStatement, no concatenado.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class E06_LibrosCaros_Resuelto {

    public static void main(String[] args) {
        String sql;
        double precioMinimo;

        sql = "SELECT titulo, precio FROM libros WHERE precio > ? ORDER BY precio DESC";
        precioMinimo = 30.0;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setDouble(1, precioMinimo);

            try (ResultSet filas = preparada.executeQuery()) {
                while (filas.next()) {
                    System.out.println(filas.getString("titulo") + ": " + filas.getDouble("precio") + " EUR");
                }
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Actualizar Precio",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cambia el precio del libro con id 1 a 25.50 con un UPDATE parametrizado e imprime\ncuantas filas se han modificado. Si son 0, avisa de que el id no existe.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class E07_ActualizarPrecio_Resuelto {

    public static void main(String[] args) {
        String sql;
        int filasAfectadas;

        sql = "UPDATE libros SET precio = ? WHERE id = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setDouble(1, 25.50);
            preparada.setInt(2, 1);
            filasAfectadas = preparada.executeUpdate();

            System.out.println("Filas modificadas: " + filasAfectadas);
            if (filasAfectadas == 0) {
                System.out.println("No existe ningun libro con ese id.");
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Eliminar Por Titulo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Elimina de la tabla libros los que tengan el titulo Introduccion a JDBC (los\ninsertados en E03) con un DELETE parametrizado e imprime cuantos se han borrado.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class E08_EliminarPorTitulo_Resuelto {

    public static void main(String[] args) {
        String sql;
        int filasBorradas;

        sql = "DELETE FROM libros WHERE titulo = ?";

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection();
             PreparedStatement preparada = conexion.prepareStatement(sql)) {

            preparada.setString(1, "Introduccion a JDBC");
            filasBorradas = preparada.executeUpdate();

            System.out.println("Libros borrados: " + filasBorradas);
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Transferir Stock",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Mueve 3 unidades de stock del libro 1 al libro 2 en una transaccion: desactiva el\nautocommit, resta al origen (solo si hay stock), suma al destino y haz commit. Si algo falla,\nrollback.",
                    solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U02_JdbcTeoriaConnection;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class E09_TransferirStock_Resuelto {

    public static void main(String[] args) {
        String sqlRestar, sqlSumar;
        int cantidad, filasRestadas;

        sqlRestar = "UPDATE libros SET stock = stock - ? WHERE id = ? AND stock >= ?";
        sqlSumar = "UPDATE libros SET stock = stock + ? WHERE id = ?";
        cantidad = 3;

        try (Connection conexion = U02_JdbcTeoriaConnection.getConnection()) {
            conexion.setAutoCommit(false);

            try (PreparedStatement restar = conexion.prepareStatement(sqlRestar);
                 PreparedStatement sumar = conexion.prepareStatement(sqlSumar)) {

                restar.setInt(1, cantidad);
                restar.setInt(2, 1);
                restar.setInt(3, cantidad);
                filasRestadas = restar.executeUpdate();

                if (filasRestadas == 0) {
                    throw new SQLException("Stock insuficiente");
                }

                sumar.setInt(1, cantidad);
                sumar.setInt(2, 2);
                sumar.executeUpdate();

                conexion.commit();
                System.out.println("Commit: transferencia hecha");
            } catch (SQLException e) {
                conexion.rollback();
                System.out.println("Rollback: " + e.getMessage());
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Inyeccion Sql",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Sin base de datos. Dado el texto de entrada ' OR '1'='1, imprime la consulta\nconstruida concatenando, la consulta con marcador ? y el aviso Entrada peligrosa si el texto\ncontiene una comilla simple.",
                    solucion: `public class E10_InyeccionSql_Resuelto {

    public static void main(String[] args) {
        String entrada, consultaConcatenada, consultaSegura;

        entrada = "' OR '1'='1";
        consultaConcatenada = "SELECT * FROM libros WHERE titulo = '" + entrada + "'";
        consultaSegura = "SELECT * FROM libros WHERE titulo = ?";

        System.out.println("Concatenada: " + consultaConcatenada);
        System.out.println("Con parametro: " + consultaSegura + "  [?] = " + entrada);

        if (entrada.contains("'")) {
            System.out.println("Entrada peligrosa: la concatenacion cambiaria la consulta.");
        }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT7 · Persistencia y API",
            nivel: "Avanzado",
            slug: "bases-de-datos",
            orden: 28,
            titulo: "Bases de datos",
            resumen: "entender como se organizan los datos antes de escribir SQL.",
            lecturaMin: 26,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Modelo Relacional",
                },
                {
                    kind: "p",
                    texto: "entender como se organizan los datos antes de escribir SQL.",
                },
                {
                    kind: "p",
                    texto: "Una tabla es un conjunto de filas (registros) con las mismas columnas (campos). La clave primaria (PK) identifica cada fila de forma unica y no se repite ni es nula. La clave foranea (FK) es una columna que apunta a la PK de otra tabla y asi se relacionan las tablas.",
                },
                {
                    kind: "p",
                    texto: "Integridad referencial: una FK solo puede tomar valores que existan en la tabla a la que apunta. No puede haber un alumno del curso 9 si no existe el curso 9.",
                },
                {
                    kind: "p",
                    texto: "El demo representa dos tablas, cursos y alumnos, con listas de Java. Imprime cada una y resuelve la relacion a mano, que es lo que hace un JOIN en SQL.",
                },
                {
                    kind: "code",
                    archivo: "U01_ModeloRelacional.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;

public class U01_ModeloRelacional {

    static class Curso {
        int id;
        String nombre;

        Curso(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    static class Alumno {
        int id;
        int idCurso;
        String nombre;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
        }
    }

    public static void main(String[] args) {
        List<Curso> cursos;
        List<Alumno> alumnos;

        cursos = new ArrayList<>();
        cursos.add(new Curso(1, "DAM"));
        cursos.add(new Curso(2, "DAW"));

        alumnos = new ArrayList<>();
        alumnos.add(new Alumno(1, "Ana", 1));
        alumnos.add(new Alumno(2, "Luis", 2));
        alumnos.add(new Alumno(3, "Marta", 1));

        System.out.println("Tabla cursos (PK id)");
        for (Curso curso : cursos) {
            System.out.println("  " + curso.id + " | " + curso.nombre);
        }

        System.out.println("\\nTabla alumnos (PK id, FK idCurso)");
        for (Alumno alumno : alumnos) {
            System.out.println("  " + alumno.id + " | " + alumno.nombre + " | " + alumno.idCurso);
        }

        System.out.println("\\nJOIN a mano: alumno y nombre de su curso");
        for (Alumno alumno : alumnos) {
            for (Curso curso : cursos) {
                if (curso.id == alumno.idCurso) {
                    System.out.println("  " + alumno.nombre + " -> " + curso.nombre);
                }
            }
        }
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Sql Basico",
                },
                {
                    kind: "p",
                    texto: "reconocer las sentencias que despues se enviaran con JDBC.",
                },
                {
                    kind: "p",
                    texto: "DDL define la estructura: CREATE TABLE, ALTER TABLE, DROP TABLE. DML modifica los datos: INSERT, UPDATE, DELETE. DQL consulta: SELECT con WHERE, ORDER BY, GROUP BY y JOIN.",
                },
                {
                    kind: "p",
                    texto: "Un SELECT con WHERE equivale a recorrer la lista y quedarse con las filas que cumplen una condicion. ORDER BY equivale a ordenar. COUNT(*) equivale a contar.",
                },
                {
                    kind: "p",
                    texto: "Criterio del repositorio para borrar: la D de CRUD inactiva (UPDATE alumnos SET activo = 0) y solo se suprime fisicamente si no hay base legal para conservar el dato.",
                },
                {
                    kind: "code",
                    archivo: "U02_SqlBasico.java",
                    codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class U02_SqlBasico {

    public static void main(String[] args) {
        String[] nombres;
        int[] cursos;
        List<String> resultado;
        int indice;

        System.out.println("DDL : CREATE TABLE alumnos (id INT PRIMARY KEY, nombre VARCHAR(50), id_curso INT)");
        System.out.println("DML : INSERT INTO alumnos (id, nombre, id_curso) VALUES (5, 'Eva', 1)");
        System.out.println("DML : UPDATE alumnos SET nombre = 'Eva Ruiz' WHERE id = 5");
        System.out.println("DML : UPDATE alumnos SET activo = 0 WHERE id = 5   (baja logica)");
        System.out.println("DQL : SELECT nombre FROM alumnos WHERE id_curso = 1 ORDER BY nombre");

        nombres = new String[] {"Marta", "Luis", "Ana", "Pablo"};
        cursos = new int[] {1, 2, 1, 3};
        resultado = new ArrayList<>();

        for (indice = 0; indice < nombres.length; indice++) {
            if (cursos[indice] == 1) {
                resultado.add(nombres[indice]);
            }
        }
        Collections.sort(resultado);

        System.out.println("\\nResultado simulado: " + resultado);
        System.out.println("COUNT(*) simulado : " + resultado.size());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Normalizacion",
                },
                {
                    kind: "p",
                    texto: "evitar duplicar informacion para que un dato se corrija en un solo sitio.",
                },
                {
                    kind: "p",
                    texto: "Primera forma normal (1FN): cada celda contiene un solo valor, sin listas dentro de una columna. Segunda forma normal (2FN): cada columna depende de toda la clave primaria. Tercera forma normal (3FN): ninguna columna depende de otra que no sea la clave.",
                },
                {
                    kind: "p",
                    texto: "Ejemplo: una tabla matriculas con alumno, curso y profesor repite el profesor en cada fila del mismo curso. Si el profesor cambia hay que modificar muchas filas y es facil dejar alguna sin tocar. La solucion es una tabla cursos con el profesor una sola vez y una FK desde matriculas.",
                },
                {
                    kind: "p",
                    texto: "El demo cuenta cuantas veces se repite el profesor en la tabla sin normalizar y muestra la version normalizada con un Map de curso a profesor.",
                },
                {
                    kind: "code",
                    archivo: "U03_Normalizacion.java",
                    codigo: `import java.util.HashMap;
import java.util.Map;

public class U03_Normalizacion {

    public static void main(String[] args) {
        String[][] matriculas;
        Map<String, String> profesorPorCurso;
        int fila, repeticiones;

        matriculas = new String[][] {
                {"Ana", "DAM", "Sr. Lopez"},
                {"Luis", "DAM", "Sr. Lopez"},
                {"Marta", "DAW", "Sra. Gil"},
                {"Pablo", "DAM", "Sr. Lopez"}
        };
        profesorPorCurso = new HashMap<>();
        repeticiones = 0;

        for (fila = 0; fila < matriculas.length; fila++) {
            if (matriculas[fila][2].equals("Sr. Lopez")) {
                repeticiones++;
            }
            profesorPorCurso.put(matriculas[fila][1], matriculas[fila][2]);
        }

        System.out.println("Sin normalizar: 'Sr. Lopez' aparece " + repeticiones + " veces");
        System.out.println("Normalizado, tabla cursos (curso -> profesor): " + profesorPorCurso);
        System.out.println("Cambiar de profesor ahora es un solo UPDATE sobre cursos.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Capas y Dao",
                },
                {
                    kind: "p",
                    texto: "separar el acceso a datos del resto del programa.",
                },
                {
                    kind: "p",
                    texto: "Capa de presentacion: pide y muestra datos (consola, web, API). Capa de servicio: reglas de negocio. Capa de datos: DAO (Data Access Object), la unica que sabe como se guardan los datos.",
                },
                {
                    kind: "p",
                    texto: "El DAO se define como interface (contrato) y se implementa con JDBC, con Hibernate o, como aqui, con una lista en memoria. El servicio solo depende de la interface, asi se puede cambiar la implementacion sin tocar el resto (principio D de SOLID).",
                },
                {
                    kind: "p",
                    texto: "Operaciones minimas del DAO: insertar, buscar por id, listar y dar de baja. La baja es logica (activo = false), de acuerdo con la regla de CRUD del repositorio.",
                },
                {
                    kind: "code",
                    archivo: "U04_CapasYDao.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;

public class U04_CapasYDao {

    static class Alumno {
        int id;
        String nombre;
        boolean activo = true;

        Alumno(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    interface AlumnoDao {
        void insertar(Alumno alumno);

        Alumno buscarPorId(int id);

        List<Alumno> listarActivos();

        boolean darDeBaja(int id);
    }

    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<Alumno> tabla = new ArrayList<>();

        @Override
        public void insertar(Alumno alumno) {
            tabla.add(alumno);
        }

        @Override
        public Alumno buscarPorId(int id) {
            for (Alumno fila : tabla) {
                if (fila.id == id) {
                    return fila;
                }
            }
            return null;
        }

        @Override
        public List<Alumno> listarActivos() {
            List<Alumno> activos = new ArrayList<>();
            for (Alumno fila : tabla) {
                if (fila.activo) {
                    activos.add(fila);
                }
            }
            return activos;
        }

        @Override
        public boolean darDeBaja(int id) {
            Alumno fila = buscarPorId(id);
            if (fila == null) {
                return false;
            }
            fila.activo = false;
            return true;
        }
    }

    public static void main(String[] args) {
        AlumnoDao dao;

        dao = new AlumnoDaoMemoria();
        dao.insertar(new Alumno(1, "Ana"));
        dao.insertar(new Alumno(2, "Luis"));
        dao.insertar(new Alumno(3, "Marta"));

        System.out.println("Activos: " + dao.listarActivos().size());
        System.out.println("Baja del id 2: " + dao.darDeBaja(2));
        System.out.println("Activos tras la baja: " + dao.listarActivos().size());
        System.out.println("El alumno 2 sigue existiendo (baja logica): " + (dao.buscarPorId(2) != null));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Proyectos Con Bd",
                },
                {
                    kind: "p",
                    texto: "ver como encajan las piezas de una aplicacion real que guarda datos.",
                },
                {
                    kind: "p",
                    texto: "Una peticion recorre las capas de arriba abajo: el cliente (navegador o app) llama a un controlador, el controlador delega en un servicio, el servicio usa un DAO y el DAO habla con la base de datos con JDBC. La respuesta vuelve por el mismo camino.",
                },
                {
                    kind: "p",
                    texto: "MVC separa Modelo (datos y reglas), Vista (lo que se muestra) y Controlador (recibe la accion del usuario). En una API REST la vista es el JSON que se devuelve.",
                },
                {
                    kind: "p",
                    texto: "Cada capa solo conoce a la de debajo. Asi se puede probar el servicio con un DAO falso y cambiar MySQL por otra base sin tocar los controladores.",
                },
                {
                    kind: "code",
                    archivo: "U05_ProyectosConBd.java",
                    codigo: `public class U05_ProyectosConBd {

    public static void main(String[] args) {
        String[] capas, acciones;
        int paso;

        capas = new String[] {"Cliente", "Controlador", "Servicio", "DAO", "Base de datos"};
        acciones = new String[] {
                "POST /alumnos con {nombre: Ana}",
                "valida el cuerpo y llama al servicio",
                "aplica reglas (nombre no vacio) y llama al DAO",
                "prepara INSERT INTO alumnos (nombre) VALUES (?)",
                "guarda la fila y devuelve el id generado"
        };

        System.out.println("Ida de la peticion");
        for (paso = 0; paso < capas.length; paso++) {
            System.out.println("  " + (paso + 1) + ". " + capas[paso] + ": " + acciones[paso]);
        }

        System.out.println("\\nVuelta: id generado -> DAO -> servicio -> controlador -> JSON 201 Created al cliente");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Tabla en Memoria",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con la clase Alumno y la lista tabla ya creada, imprime una cabecera id | nombre |\ncurso y despues una linea por alumno.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E01_TablaEnMemoria_Resuelto {

    static class Alumno {
        int id;
        int idCurso;
        String nombre;
        boolean activo;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
            this.activo = true;
        }
    }

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        System.out.println("id | nombre | curso");
        for (Alumno fila : tabla) {
            System.out.println(fila.id + " | " + fila.nombre + " | " + fila.idCurso);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Buscar Por Id",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa buscarPorId para que devuelva el alumno con la clave primaria indicada o null\nsi no existe (equivale a SELECT ... WHERE id = ?). Imprime el resultado para el id 3 y para el\nid 9.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E02_BuscarPorId_Resuelto {

    static class Alumno {
        int id;
        int idCurso;
        String nombre;
        boolean activo;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
            this.activo = true;
        }
    }

    static Alumno buscarPorId(List<Alumno> tabla, int id) {
        for (Alumno fila : tabla) {
            if (fila.id == id) {
                return fila;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;
        Alumno encontrado;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        encontrado = buscarPorId(tabla, 3);
        System.out.println("id 3: " + (encontrado == null ? "no existe" : encontrado.nombre));
        encontrado = buscarPorId(tabla, 9);
        System.out.println("id 9: " + (encontrado == null ? "no existe" : encontrado.nombre));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Filtrar Por Curso",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa filtrarPorCurso para que devuelva una lista nueva con los alumnos del curso\nindicado (equivale a WHERE id_curso = ?). Imprime los nombres del curso 1.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E03_FiltrarPorCurso_Resuelto {

    static class Alumno {
        int id;
        int idCurso;
        String nombre;
        boolean activo;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
            this.activo = true;
        }
    }

    static List<Alumno> filtrarPorCurso(List<Alumno> tabla, int idCurso) {
        List<Alumno> resultado = new ArrayList<>();
        for (Alumno fila : tabla) {
            if (fila.idCurso == idCurso) {
                resultado.add(fila);
            }
        }
        return resultado;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;
        List<Alumno> delCursoUno;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        delCursoUno = filtrarPorCurso(tabla, 1);
        System.out.println("Alumnos del curso 1: " + delCursoUno.size());
        for (Alumno fila : delCursoUno) {
            System.out.println("  " + fila.nombre);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Clave Primaria Unica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Simula la restriccion de clave primaria: insertar(tabla, id, nombre) debe devolver\r\nfalse y no tocar nada si el id ya existe, y true si lo guarda. El Map hace de tabla (clave =\r\nid).",
                    solucion: `import java.util.HashMap;
import java.util.Map;

public class E04_ClavePrimariaUnica_Resuelto {

    static boolean insertar(Map<Integer, String> tabla, int id, String nombre) {
        if (tabla.containsKey(id)) {
            return false;
        }
        tabla.put(id, nombre);
        return true;
    }

    public static void main(String[] args) {
        Map<Integer, String> tabla;

        tabla = new HashMap<>();
        System.out.println("Insertar 1 Ana: " + insertar(tabla, 1, "Ana"));
        System.out.println("Insertar 2 Luis: " + insertar(tabla, 2, "Luis"));
        System.out.println("Insertar 1 Eva (duplicado): " + insertar(tabla, 1, "Eva"));
        System.out.println("Filas: " + tabla.size());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Actualizar Fila",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa actualizarNombre para cambiar el nombre del alumno con el id indicado\n(equivale a UPDATE ... WHERE id = ?). Devuelve true si encontro la fila y false si no. Imprime\nla tabla despues de actualizar el id 2.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E05_ActualizarFila_Resuelto {

    static class Alumno {
        int id;
        int idCurso;
        String nombre;
        boolean activo;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
            this.activo = true;
        }
    }

    static boolean actualizarNombre(List<Alumno> tabla, int id, String nuevoNombre) {
        for (Alumno fila : tabla) {
            if (fila.id == id) {
                fila.nombre = nuevoNombre;
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;
        boolean actualizado;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        actualizado = actualizarNombre(tabla, 2, "Luis Garcia");
        System.out.println("Actualizado: " + actualizado);
        for (Alumno fila : tabla) {
            System.out.println("  " + fila.id + " | " + fila.nombre);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Baja Logica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa darDeBaja para marcar activo = false en el alumno con ese id sin quitarlo de\nla lista (la D de CRUD inactiva, no borra). Despues cuenta e imprime cuantos alumnos siguen\nactivos.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E06_BajaLogica_Resuelto {

    static class Alumno {
        int id;
        int idCurso;
        String nombre;
        boolean activo;

        Alumno(int id, String nombre, int idCurso) {
            this.id = id;
            this.nombre = nombre;
            this.idCurso = idCurso;
            this.activo = true;
        }
    }

    static boolean darDeBaja(List<Alumno> tabla, int id) {
        for (Alumno fila : tabla) {
            if (fila.id == id) {
                fila.activo = false;
                return true;
            }
        }
        return false;
    }

    static int contarActivos(List<Alumno> tabla) {
        int total = 0;
        for (Alumno fila : tabla) {
            if (fila.activo) {
                total++;
            }
        }
        return total;
    }

    public static void main(String[] args) {
        List<Alumno> tabla;

        tabla = new ArrayList<>();
        tabla.add(new Alumno(1, "Ana", 1));
        tabla.add(new Alumno(2, "Luis", 2));
        tabla.add(new Alumno(3, "Marta", 1));
        tabla.add(new Alumno(4, "Pablo", 3));

        darDeBaja(tabla, 3);
        System.out.println("Filas totales: " + tabla.size());
        System.out.println("Filas activas: " + contarActivos(tabla));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Clave Foranea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cada alumno tiene un idCurso que es clave foranea hacia el Map de cursos. Imprime\r\nnombre -> curso para cada alumno y, si el idCurso no existe en cursos, imprime nombre -> curso\r\ninexistente.",
                    solucion: `import java.util.HashMap;
import java.util.Map;

public class E07_ClaveForanea_Resuelto {

    public static void main(String[] args) {
        Map<Integer, String> cursos;
        int[] idCursoDeAlumno;
        String[] nombres;
        int indice;

        cursos = new HashMap<>();
        cursos.put(1, "DAM");
        cursos.put(2, "DAW");
        nombres = new String[] {"Ana", "Luis", "Eva"};
        idCursoDeAlumno = new int[] {1, 2, 9};

        for (indice = 0; indice < nombres.length; indice++) {
            if (cursos.containsKey(idCursoDeAlumno[indice])) {
                System.out.println(nombres[indice] + " -> " + cursos.get(idCursoDeAlumno[indice]));
            } else {
                System.out.println(nombres[indice] + " -> curso inexistente");
            }
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Contar Por Curso",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Simula SELECT id_curso, COUNT(*) FROM alumnos GROUP BY id_curso: cuenta cuantos\r\nalumnos hay por curso con un Map y muestra el resultado ordenado por curso.",
                    solucion: `import java.util.Map;
import java.util.TreeMap;

public class E08_ContarPorCurso_Resuelto {

    public static void main(String[] args) {
        int[] idCursoDeAlumno;
        int total;
        Map<Integer, Integer> alumnosPorCurso;

        idCursoDeAlumno = new int[] {1, 2, 1, 3, 1, 2};
        alumnosPorCurso = new TreeMap<>();

        for (int idCurso : idCursoDeAlumno) {
            total = alumnosPorCurso.getOrDefault(idCurso, 0);
            alumnosPorCurso.put(idCurso, total + 1);
        }

        for (Map.Entry<Integer, Integer> grupo : alumnosPorCurso.entrySet()) {
            System.out.println("curso " + grupo.getKey() + " -> " + grupo.getValue() + " alumnos");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Sql Como Texto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Sin base de datos. Completa los cuatro metodos para que devuelvan el SQL de la tabla\r\nalumnos (id, nombre, id_curso, activo): buscar por curso ordenado por nombre, insertar, cambiar\r\nnombre por id y dar de baja logica. Usa marcadores ? para los valores.",
                    solucion: `public class E09_SqlComoTexto_Resuelto {

    static String sqlBuscarPorCurso() {
        return "SELECT id, nombre FROM alumnos WHERE id_curso = ? ORDER BY nombre";
    }

    static String sqlInsertar() {
        return "INSERT INTO alumnos (nombre, id_curso) VALUES (?, ?)";
    }

    static String sqlCambiarNombre() {
        return "UPDATE alumnos SET nombre = ? WHERE id = ?";
    }

    static String sqlDarDeBaja() {
        return "UPDATE alumnos SET activo = 0 WHERE id = ?";
    }

    public static void main(String[] args) {
        System.out.println(sqlBuscarPorCurso());
        System.out.println(sqlInsertar());
        System.out.println(sqlCambiarNombre());
        System.out.println(sqlDarDeBaja());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Dao en Memoria",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Implementa AlumnoDaoMemoria, que cumple la interface AlumnoDao guardando los alumnos\r\nen una lista: insertar anade, buscarPorId devuelve el alumno o null y listar devuelve todos.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E10_DaoEnMemoria_Resuelto {

    static class Alumno {
        int id;
        String nombre;

        Alumno(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    interface AlumnoDao {
        void insertar(Alumno alumno);

        Alumno buscarPorId(int id);

        List<Alumno> listar();
    }

    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<Alumno> tabla = new ArrayList<>();

        @Override
        public void insertar(Alumno alumno) {
            tabla.add(alumno);
        }

        @Override
        public Alumno buscarPorId(int id) {
            for (Alumno fila : tabla) {
                if (fila.id == id) {
                    return fila;
                }
            }
            return null;
        }

        @Override
        public List<Alumno> listar() {
            return new ArrayList<>(tabla);
        }
    }

    public static void main(String[] args) {
        AlumnoDao dao;

        dao = new AlumnoDaoMemoria();
        dao.insertar(new Alumno(1, "Ana"));
        dao.insertar(new Alumno(2, "Luis"));

        System.out.println("Total: " + dao.listar().size());
        System.out.println("Id 2: " + (dao.buscarPorId(2) == null ? "no existe" : dao.buscarPorId(2).nombre));
        System.out.println("Id 7: " + (dao.buscarPorId(7) == null ? "no existe" : dao.buscarPorId(7).nombre));
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT7 · Persistencia y API",
            nivel: "Avanzado",
            slug: "poo-avanzado-persistencia",
            orden: 29,
            titulo: "POO avanzado y persistencia",
            resumen: "POO avanzada en persistencia: separar DAO (acceso), DTO (datos) y servicio\n(reglas). Demostracion en memoria sin MySQL.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Poo Avanzado",
                },
                {
                    kind: "p",
                    texto: "POO avanzada en persistencia: separar DAO (acceso), DTO (datos) y servicio\n(reglas). Demostracion en memoria sin MySQL.",
                },
                {
                    kind: "code",
                    archivo: "U01_PooAvanzado.java",
                    codigo: `public class U01_PooAvanzado {

    interface AlumnoDao {
        void guardar(String nombre);
    }

    static class AlumnoDaoMemoria implements AlumnoDao {
        private final java.util.List<String> nombres = new java.util.ArrayList<>();

        @Override
        public void guardar(String nombre) {
            nombres.add(nombre);
        }
    }

    public static void main(String[] args) {
        AlumnoDao dao;
        dao = new AlumnoDaoMemoria();
        dao.guardar("Ana");
        System.out.println("DAO: acceso a datos desacoplado");
        System.out.println("DTO: clase solo con datos (ver ejercicios E03)");
        System.out.println("Servicio: valida antes de llamar al DAO");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Interfaz Dao",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Declara interfaz AlumnoDao con insertar, buscarPorId y listar.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E01_InterfazDao_Resuelto {

    static class Alumno {
        int id;
        String nombre;

        Alumno(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    interface AlumnoDao {
        void insertar(Alumno alumno);

        Alumno buscarPorId(int id);

        List<Alumno> listar();
    }

    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<Alumno> tabla = new ArrayList<>();

        @Override
        public void insertar(Alumno alumno) {
            tabla.add(alumno);
        }

        @Override
        public Alumno buscarPorId(int id) {
            for (Alumno fila : tabla) {
                if (fila.id == id) {
                    return fila;
                }
            }
            return null;
        }

        @Override
        public List<Alumno> listar() {
            return new ArrayList<>(tabla);
        }
    }

    public static void main(String[] args) {
        AlumnoDao dao;

        dao = new AlumnoDaoMemoria();
        dao.insertar(new Alumno(1, "Ana"));
        System.out.println("Contrato AlumnoDao: " + dao.listar().size() + " fila(s)");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Impl Jdbc Dao",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea AlumnoDaoJdbcSimulado que imprime SQL con ?.",
                    solucion: `public class E02_ImplJdbcDao_Resuelto {

    static class AlumnoJdbc {
        int id;
        String nombre;

        AlumnoJdbc(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    static class AlumnoDaoJdbcSimulado {
        void insertar(AlumnoJdbc alumno) {
            String sql;
            sql = "INSERT INTO alumnos (id, nombre) VALUES (?, ?)";
            System.out.println("Ejecutaria: " + sql);
            System.out.println("  setInt(1, " + alumno.id + "); setString(2, " + alumno.nombre + ");");
        }

        void buscarPorId(int id) {
            String sql;
            sql = "SELECT id, nombre FROM alumnos WHERE id = ?";
            System.out.println("Ejecutaria: " + sql);
            System.out.println("  setInt(1, " + id + ");");
        }
    }

    public static void main(String[] args) {
        AlumnoDaoJdbcSimulado dao;
        AlumnoJdbc alumno;

        dao = new AlumnoDaoJdbcSimulado();
        alumno = new AlumnoJdbc(3, "Luis");
        dao.insertar(alumno);
        dao.buscarPorId(3);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Dto Alumno",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea AlumnoDto con id, nombre, curso y getters.",
                    solucion: `public class E03_DtoAlumno_Resuelto {
    static class AlumnoDto {
        private final int id;
        private final String nombre;
        private final String curso;
        AlumnoDto(int id, String nombre, String curso) {
            this.id = id;
            this.nombre = nombre;
            this.curso = curso;
        }
        @Override
        public String toString() {
            return id + " | " + nombre + " | " + curso;
        }
    }
    public static void main(String[] args) {
        AlumnoDto dto;
        dto = new AlumnoDto(1, "Ana", "DAW");
        System.out.println("DTO: " + dto);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Servicio Usa Dao",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Interfaz AlumnoDao e implementacion en memoria.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E04_ServicioUsaDao_Resuelto {
    static class Alumno {
        int id;
        String nombre;
        Alumno(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    interface AlumnoDao {
        void insertar(Alumno alumno);
        Alumno buscarPorId(int id);
    }
    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<Alumno> tabla = new ArrayList<>();
        public void insertar(Alumno a) { tabla.add(a); }
        public Alumno buscarPorId(int id) {
            for (Alumno f : tabla) if (f.id == id) return f;
            return null;
        }
    }
    static class AlumnoServicio {
        private final AlumnoDao dao;
        AlumnoServicio(AlumnoDao dao) { this.dao = dao; }
        void darDeAlta(int id, String nombre) {
            if (nombre == null || nombre.isBlank()) {
                System.out.println("Nombre vacio: no se inserta");
                return;
            }
            dao.insertar(new Alumno(id, nombre.trim()));
            System.out.println("Alta OK: " + nombre.trim());
        }
        void mostrar(int id) {
            Alumno a = dao.buscarPorId(id);
            System.out.println(a == null ? "No hay alumno" : "Encontrado: " + a.nombre);
        }
    }
    public static void main(String[] args) {
        AlumnoServicio s = new AlumnoServicio(new AlumnoDaoMemoria());
        s.darDeAlta(1, "Ana");
        s.darDeAlta(2, "   ");
        s.mostrar(1);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Transaccion Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dos cuentas en memoria.",
                    solucion: `public class E05_TransaccionIdea_Resuelto {
    static class Cuenta { int saldo; Cuenta(int s) { saldo = s; } }
    public static void main(String[] args) {
        Cuenta origen, destino;
        int importe, antesO, antesD;
        boolean ok;
        origen = new Cuenta(50);
        destino = new Cuenta(10);
        importe = 30;
        System.out.println("autoCommit = false (simulacion)");
        antesO = origen.saldo;
        antesD = destino.saldo;
        ok = origen.saldo >= importe;
        if (ok) {
            origen.saldo -= importe;
            destino.saldo += importe;
            System.out.println("COMMIT: origen=" + origen.saldo + " destino=" + destino.saldo);
        } else {
            origen.saldo = antesO;
            destino.saldo = antesD;
            System.out.println("ROLLBACK");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Cerrar Recursos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dos clases AutoCloseable simulando Connection y PreparedStatement. Usa try-with-resources\npara ejecutar una consulta y comprobar que close se invoca al salir.",
                    solucion: `public class E06_CerrarRecursos_Resuelto {

    static class ConexionSimulada implements AutoCloseable {

        @Override
        public void close() {
            System.out.println("Conexion cerrada");
        }
    }

    static class ConsultaSimulada implements AutoCloseable {

        @Override
        public void close() {
            System.out.println("PreparedStatement cerrado");
        }
    }

    public static void main(String[] args) {
        try (ConexionSimulada conexion = new ConexionSimulada();
                ConsultaSimulada consulta = new ConsultaSimulada()) {
            System.out.println("SQL: SELECT id, nombre FROM alumnos WHERE id = ?");
            System.out.println("Fila leida (simulada): 1, Ana");
        }
        System.out.println("Recursos liberados");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Excepcion Sql",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Metodo que lanza SQLException con SQLState.",
                    solucion: `import java.sql.SQLException;

public class E07_ExcepcionSql_Resuelto {
    static void insertarDuplicado() throws SQLException {
        throw new SQLException("Duplicate entry for key PRIMARY", "23000");
    }
    public static void main(String[] args) {
        try {
            insertarDuplicado();
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Mapear Result Set",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Map String,Object como fila simulada.",
                    solucion: `import java.util.LinkedHashMap;
import java.util.Map;

public class E08_MapearResultSet_Resuelto {
    static class AlumnoDto {
        int id;
        String nombre;
        AlumnoDto(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    static AlumnoDto mapearFila(Map<String, Object> fila) {
        int id;
        String nombre;
        id = (Integer) fila.get("id");
        nombre = (String) fila.get("nombre");
        return new AlumnoDto(id, nombre);
    }
    public static void main(String[] args) {
        Map<String, Object> fila;
        AlumnoDto dto;
        fila = new LinkedHashMap<>();
        fila.put("id", 2);
        fila.put("nombre", "Luis");
        dto = mapearFila(fila);
        System.out.println("Mapeo: " + dto.id + " -> " + dto.nombre);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Lista Dtos",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: List de AlumnoDto.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E09_ListaDtos_Resuelto {
    static class AlumnoDto {
        int id;
        String nombre;
        AlumnoDto(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    public static void main(String[] args) {
        List<AlumnoDto> lista;
        AlumnoDto dto;
        lista = new ArrayList<>();
        lista.add(new AlumnoDto(1, "Ana"));
        lista.add(new AlumnoDto(2, "Luis"));
        System.out.println("id | nombre");
        for (AlumnoDto elemento : lista) {
            dto = elemento;
            System.out.println(dto.id + " | " + dto.nombre);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Poo Avanzado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: DAO + servicio + listado.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E10_RepasoPooAvanzado_Resuelto {
    static class AlumnoDto {
        int id;
        String nombre;
        AlumnoDto(int id, String nombre) { this.id = id; this.nombre = nombre; }
    }
    interface AlumnoDao {
        void insertar(AlumnoDto dto);
        List<AlumnoDto> listar();
    }
    static class AlumnoDaoMemoria implements AlumnoDao {
        private final List<AlumnoDto> tabla = new ArrayList<>();
        public void insertar(AlumnoDto d) { tabla.add(d); }
        public List<AlumnoDto> listar() { return new ArrayList<>(tabla); }
    }
    static class AlumnoServicio {
        private final AlumnoDao dao;
        AlumnoServicio(AlumnoDao dao) { this.dao = dao; }
        void alta(int id, String nombre) { dao.insertar(new AlumnoDto(id, nombre)); }
        void listar() {
            for (AlumnoDto dto : dao.listar()) {
                System.out.println(dto.id + " | " + dto.nombre);
            }
        }
    }
    public static void main(String[] args) {
        AlumnoServicio servicio;
        servicio = new AlumnoServicio(new AlumnoDaoMemoria());
        servicio.alta(1, "Ana");
        servicio.alta(2, "Luis");
        servicio.listar();
        System.out.println("try-with-resources cerraria Connection y PreparedStatement");
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT7 · Persistencia y API",
            nivel: "Avanzado",
            slug: "bdoo",
            orden: 30,
            titulo: "Bases de datos orientadas a objetos",
            resumen: "Idea de BDOO frente a tablas: store y retrieve de objetos en un mapa simulado.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Bdoo",
                },
                {
                    kind: "p",
                    texto: "Idea de BDOO frente a tablas: store y retrieve de objetos en un mapa simulado.",
                },
                {
                    kind: "code",
                    archivo: "U01_Bdoo.java",
                    codigo: `public class U01_Bdoo {

    static class Alumno {
        String nombre;

        Alumno(String nombre) {
            this.nombre = nombre;
        }
    }

    public static void main(String[] args) {
        java.util.Map<Integer, Alumno> bdoo;
        Alumno alumno;
        bdoo = new java.util.HashMap<>();
        alumno = new Alumno("Luis");
        bdoo.put(1, alumno);
        System.out.println("BDOO (simulado): " + bdoo.get(1).nombre);
        System.out.println("SQL equivalente: fila en tabla alumnos");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Que Es Bdoo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Tres println: definicion BDOO, ejemplo, contraste SQL.",
                    solucion: `public class E01_QueEsBdoo_Resuelto {

    public static void main(String[] args) {
        System.out.println("BDOO: base orientada a objetos; persistes instancias de tus clases.");
        System.out.println("Ejemplo: guardar un Alumno con sus atributos sin mapear columnas.");
        System.out.println("SQL/JDBC trabaja con filas; BDOO trabaja con referencias a objetos.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Vs Relacional",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Clase Alumno y comparar fila vs objeto.",
                    solucion: `public class E02_VsRelacional_Resuelto {
    static class Alumno {
        int id;
        String nombre;
        String curso;

        Alumno(int id, String nombre, String curso) {
            this.id = id;
            this.nombre = nombre;
            this.curso = curso;
        }

        @Override
        public String toString() {
            return "Alumno{" + id + ", " + nombre + ", " + curso + "}";
        }
    }
    public static void main(String[] args) {
        Alumno alumno;
        alumno = new Alumno(1, "Ana", "DAW");
        System.out.println("Relacional (fila): 1 | Ana | DAW");
        System.out.println("BDOO (objeto): " + alumno);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Persistir Objeto Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Mapa id->objeto y metodo store.",
                    solucion: `public class E03_PersistirObjetoIdea_Resuelto {
    static class Alumno {
        int id;
        String nombre;

        Alumno(int id, String nombre) {
            this.id = id;
            this.nombre = nombre;
        }
    }

    static class RepositorioBdooSimulado {
        private final java.util.Map<Integer, Alumno> objetos = new java.util.HashMap<>();

        void store(Alumno alumno) {
            objetos.put(alumno.id, alumno);
            System.out.println("store: objeto id " + alumno.id + " persistido");
        }
    }
    public static void main(String[] args) {
        RepositorioBdooSimulado repo;
        repo = new RepositorioBdooSimulado();
        repo.store(new Alumno(1, "Ana"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Consultar Objeto Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: store y retrieve por id.",
                    solucion: `public class E04_ConsultarObjetoIdea_Resuelto {
    static class Curso {
        String nombre;

        Curso(String nombre) {
            this.nombre = nombre;
        }
    }

    static class Almacen {
        private final java.util.Map<Integer, Curso> datos = new java.util.HashMap<>();

        void store(int id, Curso curso) {
            datos.put(id, curso);
        }

        Curso retrieve(int id) {
            return datos.get(id);
        }
    }
    public static void main(String[] args) {
        Almacen almacen;
        Curso curso;
        almacen = new Almacen();
        almacen.store(10, new Curso("DAW"));
        curso = almacen.retrieve(10);
        System.out.println("retrieve(10): " + (curso == null ? "null" : curso.nombre));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Identidad Objeto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: == entre referencias del mismo objeto en mapa.",
                    solucion: `public class E05_IdentidadObjeto_Resuelto {
    static class Etiqueta {
        String texto;

        Etiqueta(String texto) {
            this.texto = texto;
        }
    }
    public static void main(String[] args) {
        Etiqueta una, otra;
        java.util.Map<Integer, Etiqueta> mapa;
        mapa = new java.util.HashMap<>();
        una = new Etiqueta("A");
        mapa.put(1, una);
        otra = mapa.get(1);
        System.out.println("misma referencia (==): " + (una == otra));
        System.out.println("mismo texto (equals): " + una.texto.equals(otra.texto));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Cascada Idea",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Borrar curso y sus alumnos hijos.",
                    solucion: `public class E06_CascadaIdea_Resuelto {
    static class Alumno {
        int id;

        Alumno(int id) {
            this.id = id;
        }
    }

    static class Curso {
        int id;
        java.util.List<Alumno> alumnos = new java.util.ArrayList<>();
    }

    static void borrarCursoEnCascada(java.util.Map<Integer, Curso> cursos, int idCurso) {
        Curso curso;
        Alumno alumno;
        curso = cursos.remove(idCurso);
        if (curso != null) {
            for (Alumno hijo : curso.alumnos) {
                alumno = hijo;
                System.out.println("Cascada: alumno " + alumno.id + " eliminado con el curso");
            }
        }
    }
    public static void main(String[] args) {
        java.util.Map<Integer, Curso> cursos;
        Curso curso;
        cursos = new java.util.HashMap<>();
        curso = new Curso();
        curso.id = 1;
        curso.alumnos.add(new Alumno(10));
        curso.alumnos.add(new Alumno(11));
        cursos.put(1, curso);
        borrarCursoEnCascada(cursos, 1);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Ventajas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Tres ventajas en consola.",
                    solucion: `public class E07_Ventajas_Resuelto {

    public static void main(String[] args) {
        System.out.println("1) Menos codigo de mapeo objeto-fila");
        System.out.println("2) Navegacion por referencias entre objetos");
        System.out.println("3) Esquema flexible si cambian atributos");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Inconvenientes",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Tres inconvenientes.",
                    solucion: `public class E08_Inconvenientes_Resuelto {

    public static void main(String[] args) {
        System.out.println("1) Menos habitual en empresas que SQL");
        System.out.println("2) Consultas ad hoc menos claras que SQL");
        System.out.println("3) Licencias y herramientas del motor BDOO");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Cuando Usarla",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Criterios BDOO vs JDBC.",
                    solucion: `public class E09_CuandoUsarla_Resuelto {

    public static void main(String[] args) {
        System.out.println("BDOO encaja: prototipo rapido, modelo muy orientado a objetos.");
        System.out.println("JDBC encaja: informes SQL, integracion con otros sistemas, MySQL en produccion.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Bdoo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: store, retrieve y linea SQL equivalente.",
                    solucion: `public class E10_RepasoBdoo_Resuelto {
    static class Nota {
        String texto;

        Nota(String texto) {
            this.texto = texto;
        }
    }
    public static void main(String[] args) {
        java.util.Map<Integer, Nota> bdoo;
        Nota nota;
        bdoo = new java.util.HashMap<>();
        nota = new Nota("Persistida");
        bdoo.put(1, nota);
        System.out.println("BDOO retrieve: " + bdoo.get(1).texto);
        System.out.println("SQL equivalente: SELECT texto FROM notas WHERE id = 1");
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT7 · Persistencia y API",
            nivel: "Avanzado",
            slug: "repaso-persistencia",
            orden: 31,
            titulo: "Repaso de persistencia",
            resumen: "Repaso UT7: JDBC (URL, recursos), DAO, DTO y contraste BDOO.",
            lecturaMin: 9,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Repaso Ut 7",
                },
                {
                    kind: "p",
                    texto: "Repaso UT7: JDBC (URL, recursos), DAO, DTO y contraste BDOO.",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoUt7.java",
                    codigo: `public class U01_RepasoUt7 {

    public static void main(String[] args) {
        System.out.println("JDBC: Connection, Statement, PreparedStatement, try-with-resources");
        System.out.println("Capas: DAO + DTO + servicio");
        System.out.println("BDOO: objetos nativos vs filas SQL");
        try (java.io.StringReader r = new java.io.StringReader("demo")) {
            System.out.println("Recurso AutoCloseable cerrado al salir del try");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Url y Driver",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Partes de jdbc:mysql://host:puerto/base y nombre driver.",
                    solucion: `public class E01_UrlYDriver_Resuelto {

    public static void main(String[] args) {
        String host, base, url;
        int puerto;
        host = "localhost";
        puerto = 3306;
        base = "JdbcTeoria";
        url = "jdbc:mysql://" + host + ":" + puerto + "/" + base;
        System.out.println("URL: " + url);
        System.out.println("Driver: com.mysql.cj.jdbc.Driver");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Try With Resources",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: AutoCloseable simulado y try-with-resources.",
                    solucion: `public class E02_TryWithResources_Resuelto {
    static class ConexionFake implements AutoCloseable {
        @Override
        public void close() {
            System.out.println("Connection.close() llamado");
        }
    }
    public static void main(String[] args) {
        try (ConexionFake conexion = new ConexionFake()) {
            System.out.println("Usando conexion");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Select Basico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: SQL SELECT y lista que simula ResultSet.",
                    solucion: `public class E03_SelectBasico_Resuelto {
    static class FilaLibro {
        int id;
        String titulo;

        FilaLibro(int id, String titulo) {
            this.id = id;
            this.titulo = titulo;
        }
    }
    public static void main(String[] args) {
        String sql;
        java.util.List<FilaLibro> filas;
        FilaLibro fila;
        sql = "SELECT id, titulo FROM libros ORDER BY id";
        System.out.println("SQL: " + sql);
        filas = new java.util.ArrayList<>();
        filas.add(new FilaLibro(1, "Java"));
        filas.add(new FilaLibro(2, "SQL"));
        for (FilaLibro elemento : filas) {
            fila = elemento;
            System.out.println("[" + fila.id + "] " + fila.titulo);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Insert Basico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: INSERT con ? y println de parametros.",
                    solucion: `public class E04_InsertBasico_Resuelto {

    public static void main(String[] args) {
        String sql;
        sql = "INSERT INTO libros (titulo, autor, precio) VALUES (?, ?, ?)";
        System.out.println("SQL: " + sql);
        System.out.println("setString(1, Nuevo titulo);");
        System.out.println("setString(2, Autor);");
        System.out.println("setDouble(3, 19.95);");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Prepared Statement",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Concatenada vs consulta con ?.",
                    solucion: `public class E05_PreparedStatement_Resuelto {

    public static void main(String[] args) {
        String entrada, insegura, segura;
        entrada = "Ana";
        insegura = "SELECT * FROM alumnos WHERE nombre = '" + entrada + "'";
        segura = "SELECT * FROM alumnos WHERE nombre = ?";
        System.out.println("Concatenada: " + insegura);
        System.out.println("Segura: " + segura + "  [?] = " + entrada);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Dao Patron",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Interfaz LibroDao e implementacion memoria.",
                    solucion: `public class E06_DaoPatron_Resuelto {
    interface LibroDao {
        void guardar(String titulo);

        int contar();
    }

    static class LibroDaoMemoria implements LibroDao {
        private final java.util.List<String> titulos = new java.util.ArrayList<>();

        @Override
        public void guardar(String titulo) {
            titulos.add(titulo);
        }

        @Override
        public int contar() {
            return titulos.size();
        }
    }
    public static void main(String[] args) {
        LibroDao dao;
        dao = new LibroDaoMemoria();
        dao.guardar("Java");
        System.out.println("Libros: " + dao.contar());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Dto Patron",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: LibroDto solo datos.",
                    solucion: `public class E07_DtoPatron_Resuelto {
    static class LibroDto {
        private final int id;
        private final String titulo;

        LibroDto(int id, String titulo) {
            this.id = id;
            this.titulo = titulo;
        }

        @Override
        public String toString() {
            return id + " | " + titulo;
        }
    }
    public static void main(String[] args) {
        LibroDto dto;
        dto = new LibroDto(1, "Persistencia");
        System.out.println(dto);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Transaccion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: commit/rollback en dos enteros.",
                    solucion: `public class E08_Transaccion_Resuelto {

    public static void main(String[] args) {
        int cuentaA, cuentaB, antesA, antesB, movimiento;
        cuentaA = 100;
        cuentaB = 0;
        movimiento = 40;
        antesA = cuentaA;
        antesB = cuentaB;
        if (cuentaA >= movimiento) {
            cuentaA = cuentaA - movimiento;
            cuentaB = cuentaB + movimiento;
            System.out.println("COMMIT A=" + cuentaA + " B=" + cuentaB);
        } else {
            cuentaA = antesA;
            cuentaB = antesB;
            System.out.println("ROLLBACK");
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Bdoo Vs Sql",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Tabla comparativa en println.",
                    solucion: `public class E09_BdooVsSql_Resuelto {

    public static void main(String[] args) {
        System.out.println("Dato       | BDOO              | SQL/JDBC");
        System.out.println("Unidad     | Objeto Java       | Fila de tabla");
        System.out.println("Consulta   | Navegar refs      | SELECT ...");
        System.out.println("En FP      | Prototipo/teoria  | MySQL + examenes");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Ut 7",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: URL + try-with-resources + mensaje DAO.",
                    solucion: `public class E10_RepasoUt7_Resuelto {

    public static void main(String[] args) {
        System.out.println("1) jdbc:mysql://localhost:3306/JdbcTeoria");
        try (java.io.StringReader ignorado = new java.io.StringReader("")) {
            System.out.println("2) try-with-resources OK (StringReader de ejemplo)");
        }
        System.out.println("3) Patron DAO: interfaz + implementacion desacoplada");
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT8 · Frameworks",
            nivel: "Avanzado",
            slug: "spring",
            orden: 32,
            titulo: "Spring",
            resumen: "entender la idea que hay debajo de Spring antes de usar Spring. Este archivo no\nnecesita Spring ni Spring Boot en el classpath: simula un contenedor muy simple ",
            lecturaMin: 12,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Spring",
                },
                {
                    kind: "p",
                    texto: "entender la idea que hay debajo de Spring antes de usar Spring. Este archivo no\nnecesita Spring ni Spring Boot en el classpath: simula un contenedor muy simple con Java puro\npara ver que hace el framework por dentro.",
                },
                {
                    kind: "p",
                    texto: "Problema de partida. Una clase que crea sus propias dependencias con new queda pegada a una implementacion concreta. No se puede cambiar el envio de email por SMS sin tocar la clase, y tampoco se puede probar con un doble falso.",
                },
                {
                    kind: "p",
                    texto: "Inversion de control (IoC). En vez de que cada clase construya lo que necesita, alguien externo (el contenedor) crea los objetos y decide como se conectan. El control del ciclo de vida se invierte: la clase deja de mandar sobre sus dependencias.",
                },
                {
                    kind: "p",
                    texto: "Inyeccion de dependencias (DI). Es la tecnica con la que se aplica IoC. La clase declara lo que necesita (normalmente una interfaz) y se lo entregan desde fuera. Hay tres formas: por constructor (la recomendada, el objeto nace completo y las dependencias pueden ser final), por setter (dependencias opcionales) y por campo (comoda pero dificil de probar, no se recomienda).",
                },
                {
                    kind: "code",
                    archivo: "U01_Spring.java",
                    codigo: `import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

public class U01_Spring {

    /**
     * Contrato: cualquier forma de enviar un mensaje.
     */
    interface Mensajero {
        String enviar(String destino, String texto);
    }

    /**
     * Implementacion concreta: email.
     */
    static class EmailMensajero implements Mensajero {
        @Override
        public String enviar(String destino, String texto) {
            return "EMAIL a " + destino + ": " + texto;
        }
    }

    /**
     * Implementacion concreta: SMS.
     */
    static class SmsMensajero implements Mensajero {
        @Override
        public String enviar(String destino, String texto) {
            return "SMS a " + destino + ": " + texto;
        }
    }

    /**
     * Doble falso para probar: no envia nada, solo recuerda el ultimo mensaje.
     */
    static class MensajeroFalso implements Mensajero {
        private String ultimoMensaje = "";

        @Override
        public String enviar(String destino, String texto) {
            ultimoMensaje = destino + "|" + texto;
            return "FALSO (guardado)";
        }

        String getUltimoMensaje() {
            return ultimoMensaje;
        }
    }

    /**
     * Clase ACOPLADA: crea su dependencia con new. Solo puede usar email.
     */
    static class NotificadorAcoplado {
        private final EmailMensajero mensajero = new EmailMensajero();

        String avisar(String usuario, String texto) {
            return mensajero.enviar(usuario, texto);
        }
    }

    /**
     * Clase con DI por constructor: recibe la dependencia desde fuera.
     */
    static class Notificador {
        private final Mensajero mensajero;

        Notificador(Mensajero mensajero) {
            this.mensajero = mensajero;
        }

        String avisar(String usuario, String texto) {
            return mensajero.enviar(usuario, texto);
        }
    }

    /**
     * Segunda capa para ver dependencias encadenadas: Servicio depende de Notificador.
     */
    static class ServicioPedidos {
        private final Notificador notificador;

        ServicioPedidos(Notificador notificador) {
            this.notificador = notificador;
        }

        String confirmarPedido(String cliente, int numeroPedido) {
            return notificador.avisar(cliente, "Pedido " + numeroPedido + " confirmado");
        }
    }

    /**
     * Contenedor IoC minimo. Guarda definiciones de beans (nombre, fabrica, alcance) y crea
     * los objetos cuando alguien los pide. La fabrica recibe el propio contenedor para poder
     * pedir las dependencias, igual que un metodo {@code @Bean} recibe otros beans.
     */
    static class ContenedorSimple {
        private final Map<String, Function<ContenedorSimple, Object>> fabricas;
        private final Map<String, Boolean> esSingleton;
        private final Map<String, Object> instancias;
        fabricas = new HashMap<>();
        esSingleton = new HashMap<>();
        instancias = new HashMap<>();

        void registrarSingleton(String nombre, Function<ContenedorSimple, Object> fabrica) {
            fabricas.put(nombre, fabrica);
            esSingleton.put(nombre, true);
        }

        void registrarPrototype(String nombre, Function<ContenedorSimple, Object> fabrica) {
            fabricas.put(nombre, fabrica);
            esSingleton.put(nombre, false);
        }

        <T> T obtener(String nombre, Class<T> tipo) {
            Function<ContenedorSimple, Object> fabrica;
            Object bean;

            fabrica = fabricas.get(nombre);
            if (fabrica == null) {
                throw new IllegalStateException("No existe el bean '" + nombre + "'");
            }
            if (esSingleton.get(nombre)) {
                bean = instancias.get(nombre);
                if (bean == null) {
                    bean = fabrica.apply(this);
                    instancias.put(nombre, bean);
                }
            } else {
                bean = fabrica.apply(this);
            }
            return tipo.cast(bean);
        }
    }

    public static void main(String[] args) {
        NotificadorAcoplado acoplado;
        Notificador manualEmail, manualSms, pruebaConFalso, notificadorPrototypeUno, notificadorPrototypeDos;
        MensajeroFalso falso;
        ContenedorSimple contenedor;
        ServicioPedidos servicioUno, servicioDos;
        Mensajero mensajeroUno, mensajeroDos;

        System.out.println("1) Clase acoplada (new dentro de la clase)");
        acoplado = new NotificadorAcoplado();
        System.out.println(acoplado.avisar("ana@ejemplo.dev", "Hola"));

        System.out.println("\\n2) DI manual por constructor: cambiamos la pieza sin tocar la clase");
        manualEmail = new Notificador(new EmailMensajero());
        manualSms = new Notificador(new SmsMensajero());
        System.out.println(manualEmail.avisar("ana@ejemplo.dev", "Hola"));
        System.out.println(manualSms.avisar("600111222", "Hola"));

        System.out.println("\\n3) Pruebas: inyectamos un doble falso");
        falso = new MensajeroFalso();
        pruebaConFalso = new Notificador(falso);
        System.out.println(pruebaConFalso.avisar("luis", "Prueba"));
        System.out.println("Lo que recibio el falso: " + falso.getUltimoMensaje());

        System.out.println("\\n4) Contenedor simple (IoC): el contenedor crea y conecta");
        contenedor = new ContenedorSimple();
        contenedor.registrarSingleton("mensajero", c -> new EmailMensajero());
        contenedor.registrarSingleton("notificador",
                c -> new Notificador(c.obtener("mensajero", Mensajero.class)));
        contenedor.registrarSingleton("servicioPedidos",
                c -> new ServicioPedidos(c.obtener("notificador", Notificador.class)));
        servicioUno = contenedor.obtener("servicioPedidos", ServicioPedidos.class);
        System.out.println(servicioUno.confirmarPedido("marta", 101));

        System.out.println("\\n5) Singleton: dos peticiones, la misma instancia");
        servicioDos = contenedor.obtener("servicioPedidos", ServicioPedidos.class);
        mensajeroUno = contenedor.obtener("mensajero", Mensajero.class);
        mensajeroDos = contenedor.obtener("mensajero", Mensajero.class);
        System.out.println("Mismo servicio: " + (servicioUno == servicioDos));
        System.out.println("Mismo mensajero: " + (mensajeroUno == mensajeroDos));

        System.out.println("\\n6) Prototype: una instancia nueva en cada peticion");
        contenedor.registrarPrototype("notificadorTemporal",
                c -> new Notificador(c.obtener("mensajero", Mensajero.class)));
        notificadorPrototypeUno = contenedor.obtener("notificadorTemporal", Notificador.class);
        notificadorPrototypeDos = contenedor.obtener("notificadorTemporal", Notificador.class);
        System.out.println("Mismo notificador temporal: " + (notificadorPrototypeUno == notificadorPrototypeDos));

        System.out.println("\\n7) Cambiar de email a SMS tocando solo el registro");
        contenedor = new ContenedorSimple();
        contenedor.registrarSingleton("mensajero", c -> new SmsMensajero());
        contenedor.registrarSingleton("notificador",
                c -> new Notificador(c.obtener("mensajero", Mensajero.class)));
        contenedor.registrarSingleton("servicioPedidos",
                c -> new ServicioPedidos(c.obtener("notificador", Notificador.class)));
        servicioUno = contenedor.obtener("servicioPedidos", ServicioPedidos.class);
        System.out.println(servicioUno.confirmarPedido("marta", 102));
        System.out.println("ServicioPedidos y Notificador no cambiaron ni una linea.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Definir Io C",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Explica IoC imprimiendo quien controla la creacion del objeto.",
                    solucion: `public class E01_DefinirIoC_Resuelto {
    public static void main(String[] args) {
        System.out.println("Sin IoC: el cliente hace new Servicio()");
        System.out.println("Con IoC: el contenedor crea y entrega el Servicio");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Inyeccion Constructor",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea la interfaz Saludador con dos implementaciones (formal e informal) y la clase Recepcion, que recibe el Saludador por constructor. Desde main, crea dos recepciones con saludos distintos.",
                    solucion: `public class E01_InyeccionConstructor_Resuelto {
    interface Saludador {
        String saludar(String nombre);
    }

    static class SaludoFormal implements Saludador {
        @Override
        public String saludar(String nombre) {
            return "Buenos dias, " + nombre + ". Bienvenido.";
        }
    }

    static class SaludoInformal implements Saludador {
        @Override
        public String saludar(String nombre) {
            return "Hola " + nombre + ", pasa!";
        }
    }

    static class Recepcion {
        private final Saludador saludador;

        Recepcion(Saludador saludador) {
            this.saludador = saludador;
        }

        String recibir(String visitante) {
            return saludador.saludar(visitante);
        }
    }

    public static void main(String[] args) {
        Recepcion recepcionFormal, recepcionInformal;

        recepcionFormal = new Recepcion(new SaludoFormal());
        recepcionInformal = new Recepcion(new SaludoInformal());

        System.out.println(recepcionFormal.recibir("Marta"));
        System.out.println(recepcionInformal.recibir("Marta"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Acoplado Vs Inyectado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Compara una clase que crea su impuesto con new (acoplada) con otra que lo recibe de fuera (inyectada). Calcula el precio final de 100 euros con IVA general (21) y con IVA reducido (10).",
                    solucion: `public class E02_AcopladoVsInyectado_Resuelto {
    interface Impuesto {
        double calcular(double base);
    }

    static class IvaGeneral implements Impuesto {
        @Override
        public double calcular(double base) {
            return base * 0.21;
        }
    }

    static class IvaReducido implements Impuesto {
        @Override
        public double calcular(double base) {
            return base * 0.10;
        }
    }

    static class PrecioAcoplado {
        private final IvaGeneral impuesto = new IvaGeneral();

        double precioFinal(double base) {
            return base + impuesto.calcular(base);
        }
    }

    static class PrecioInyectado {
        private final Impuesto impuesto;

        PrecioInyectado(Impuesto impuesto) {
            this.impuesto = impuesto;
        }

        double precioFinal(double base) {
            return base + impuesto.calcular(base);
        }
    }

    public static void main(String[] args) {
        double base;
        PrecioAcoplado acoplado;
        PrecioInyectado conGeneral, conReducido;

        base = 100;
        acoplado = new PrecioAcoplado();
        conGeneral = new PrecioInyectado(new IvaGeneral());
        conReducido = new PrecioInyectado(new IvaReducido());

        System.out.println("Acoplado (siempre general): " + acoplado.precioFinal(base));
        System.out.println("Inyectado general: " + conGeneral.precioFinal(base));
        System.out.println("Inyectado reducido: " + conReducido.precioFinal(base));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Inyeccion Constructor",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Inyecta un repositorio en un servicio por constructor.",
                    solucion: `public class E02_InyeccionConstructor_Resuelto {
    public static void main(String[] args) {
        Repositorio repo;
        Servicio servicio;
        repo = new Repositorio();
        servicio = new Servicio(repo);
        servicio.guardar("dato");
    }

    static class Repositorio {
        void guardar(String valor) {
            System.out.println("repo:" + valor);
        }
    }

    static class Servicio {
        private final Repositorio repositorio;

        Servicio(Repositorio repositorio) {
            this.repositorio = repositorio;
        }

        void guardar(String valor) {
            repositorio.guardar(valor);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Bean Singleton",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Demuestra que el mismo bean se reutiliza (misma instancia).",
                    solucion: `public class E03_BeanSingleton_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor;
        Object bean;
        contenedor = new java.util.HashMap<>();
        bean = new Object();
        contenedor.put("servicio", bean);
        Object primero = contenedor.get("servicio"), segundo = contenedor.get("servicio");
        System.out.println(primero == segundo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Inyeccion Setter",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea la clase Informe con un Formateador opcional inyectado por setter. Sin formateador devuelve el texto tal cual; con formateador lo transforma a mayusculas.",
                    solucion: `public class E03_InyeccionSetter_Resuelto {
    interface Formateador {
        String dar(String texto);
    }

    static class FormateadorMayusculas implements Formateador {
        @Override
        public String dar(String texto) {
            return texto.toUpperCase();
        }
    }

    static class Informe {
        private Formateador formateador;

        void setFormateador(Formateador formateador) {
            this.formateador = formateador;
        }

        String generar(String texto) {
            if (formateador == null) {
                return texto;
            }
            return formateador.dar(texto);
        }
    }

    public static void main(String[] args) {
        Informe informe;

        informe = new Informe();
        System.out.println("Sin formateador: " + informe.generar("resumen del trimestre"));

        informe.setFormateador(new FormateadorMayusculas());
        System.out.println("Con formateador: " + informe.generar("resumen del trimestre"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Bean No Registrado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Detecta un bean ausente y muestra un mensaje claro.",
                    solucion: `public class E04_BeanNoRegistrado_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor;
        String nombre;
        contenedor = new java.util.HashMap<>();
        nombre = "pagos";
        if (!contenedor.containsKey(nombre)) {
            System.out.println("Bean no registrado: " + nombre);
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Registrar y Obtener Bean",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un contenedor con un Map que registre beans por nombre y los devuelva con su tipo. Si el nombre no existe, debe lanzar IllegalStateException. Registra un bean Registro y pide uno que no existe.",
                    solucion: `import java.util.HashMap;
import java.util.Map;

public class E04_RegistrarYObtenerBean_Resuelto {
    static class Registro {
        String anotar(String mensaje) {
            return "[LOG] " + mensaje;
        }
    }

    static class Contenedor {
        private final Map<String, Object> beans = new HashMap<>();

        void registrar(String nombre, Object bean) {
            beans.put(nombre, bean);
        }

        <T> T obtener(String nombre, Class<T> tipo) {
            Object bean;

            bean = beans.get(nombre);
            if (bean == null) {
                throw new IllegalStateException("No existe el bean '" + nombre + "'");
            }
            return tipo.cast(bean);
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;
        Registro registro;

        contenedor = new Contenedor();
        contenedor.registrar("registro", new Registro());

        registro = contenedor.obtener("registro", Registro.class);
        System.out.println(registro.anotar("Contenedor listo"));

        try {
            contenedor.obtener("correo", Registro.class);
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Bean Singleton",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Haz que el contenedor cree el bean la primera vez que se pide y reutilice la misma instancia despues. Comprueba con == y con un contador de instancias creadas.",
                    solucion: `import java.util.function.Supplier;

public class E05_BeanSingleton_Resuelto {
    static class Conexion {
        static int creadas = 0;

        Conexion() {
            creadas++;
        }
    }

    static class ContenedorSingleton {
        private final Supplier<Conexion> fabrica;
        private Conexion instancia;

        ContenedorSingleton(Supplier<Conexion> fabrica) {
            this.fabrica = fabrica;
        }

        Conexion obtener() {
            if (instancia == null) {
                instancia = fabrica.get();
            }
            return instancia;
        }
    }

    public static void main(String[] args) {
        ContenedorSingleton contenedor;
        Conexion primera, segunda, tercera;

        contenedor = new ContenedorSingleton(Conexion::new);
        primera = contenedor.obtener();
        segunda = contenedor.obtener();
        tercera = contenedor.obtener();

        System.out.println("Primera == segunda: " + (primera == segunda));
        System.out.println("Segunda == tercera: " + (segunda == tercera));
        System.out.println("Instancias creadas: " + Conexion.creadas);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Servicio Saludo",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un servicio de saludo y usalo desde main.",
                    solucion: `public class E05_ServicioSaludo_Resuelto {
    public static void main(String[] args) {
        ServicioSaludo saludo = new ServicioSaludo("Hola DAM");
        System.out.println(saludo.texto());
    }

    static class ServicioSaludo {
        private final String mensaje;

        ServicioSaludo(String mensaje) {
            this.mensaje = mensaje;
        }

        String texto() {
            return mensaje;
        }
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT8 · Frameworks",
            nivel: "Avanzado",
            slug: "repaso-spring",
            orden: 33,
            titulo: "Repaso de Spring",
            resumen: "repasar con un solo ejemplo las ideas de la UT8 y ver que Spring las automatiza.",
            lecturaMin: 13,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Repaso Ut 8",
                },
                {
                    kind: "p",
                    texto: "repasar con un solo ejemplo las ideas de la UT8 y ver que Spring las automatiza.",
                },
                {
                    kind: "p",
                    texto: "Conceptos que se repasan. IoC y DI: el contenedor crea los objetos y entrega las dependencias por constructor. Beans: clases marcadas con @Componente (en Spring serian @Component, @Service o @Repository). Solo el contenedor las instancia. Autowiring por constructor: el contenedor lee los parametros del constructor con reflexion y pide cada tipo de forma recursiva. Contrato frente a implementacion: se pide la interfaz y el contenedor decide la clase concreta (en Spring, el bean que cumple ese tipo). Configuracion externa: valores leidos de un Properties, como application.properties y @Value. Arquitectura por capas: Controlador (entrada y salida), Servicio (reglas de negocio), Repositorio (datos). Cada capa solo conoce a la de debajo, y siempre por su interfaz. Errores del contenedor: bean que falta, clase sin marcar y dependencia circular.",
                },
                {
                    kind: "p",
                    texto: "Como lo hace Spring: escanea el classpath en busca de anotaciones (@ComponentScan), construye un grafo de dependencias, lo comprueba y crea los singleton al arrancar. Con Spring Boot, @SpringBootApplication activa todo eso con una sola anotacion.",
                },
                {
                    kind: "p",
                    texto: "Esta demo registra las implementaciones, pide el controlador, ejecuta un caso de uso por las tres capas y provoca los errores tipicos del contenedor.",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoUt8.java",
                    codigo: `import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import java.lang.reflect.Constructor;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

public class U01_RepasoUt8 {

    /**
     * Anotacion propia equivalente a {@code @Component}. Se conserva en tiempo de ejecucion
     * para poder leerla con reflexion.
     */
    @Retention(RetentionPolicy.RUNTIME)
    @Target(ElementType.TYPE)
    @interface Componente {
    }

    /**
     * Datos de un producto. La baja es logica: se inactiva, no se borra.
     */
    static class Producto {
        private final String nombre;
        private final double precioBase;
        private boolean activo;

        Producto(String nombre, double precioBase) {
            this.nombre = nombre;
            this.precioBase = precioBase;
            this.activo = true;
        }

        String getNombre() {
            return nombre;
        }

        double getPrecioBase() {
            return precioBase;
        }

        boolean isActivo() {
            return activo;
        }

        void inactivar() {
            this.activo = false;
        }
    }

    /**
     * Configuracion externa, equivalente a leer {@code application.properties}.
     */
    @Componente
    static class Configuracion {
        private final Properties propiedades = new Properties();

        Configuracion() {
            propiedades.setProperty("app.nombre", "Tienda de aula");
            propiedades.setProperty("app.iva", "21");
        }

        String get(String clave, String valorPorDefecto) {
            return propiedades.getProperty(clave, valorPorDefecto);
        }
    }

    /**
     * Contrato de la capa de datos.
     */
    interface RepositorioProductos {
        void guardar(Producto producto);

        Producto buscar(String nombre);

        List<Producto> listarActivos();
    }

    /**
     * Implementacion en memoria. Podria cambiarse por JDBC sin tocar el servicio.
     */
    @Componente
    static class RepositorioEnMemoria implements RepositorioProductos {
        private final Map<String, Producto> productos = new HashMap<>();

        @Override
        public void guardar(Producto producto) {
            productos.put(producto.getNombre(), producto);
        }

        @Override
        public Producto buscar(String nombre) {
            return productos.get(nombre);
        }

        @Override
        public List<Producto> listarActivos() {
            List<Producto> activos;

            activos = new ArrayList<>();
            for (Producto producto : productos.values()) {
                if (producto.isActivo()) {
                    activos.add(producto);
                }
            }
            return activos;
        }
    }

    /**
     * Capa de negocio: valida y calcula. Depende del contrato, no de la implementacion.
     */
    @Componente
    static class ServicioProductos {
        private final RepositorioProductos repositorio;
        private final Configuracion configuracion;

        ServicioProductos(RepositorioProductos repositorio, Configuracion configuracion) {
            this.repositorio = repositorio;
            this.configuracion = configuracion;
        }

        void alta(String nombre, double precioBase) {
            if (nombre == null || nombre.trim().isEmpty()) {
                throw new IllegalArgumentException("El nombre es obligatorio");
            }
            if (precioBase <= 0) {
                throw new IllegalArgumentException("El precio debe ser mayor que cero");
            }
            repositorio.guardar(new Producto(nombre, precioBase));
        }

        double precioConIva(String nombre) {
            Producto producto;
            double iva;

            producto = repositorio.buscar(nombre);
            if (producto == null) {
                throw new IllegalArgumentException("No existe el producto " + nombre);
            }
            iva = Double.parseDouble(configuracion.get("app.iva", "0"));
            return producto.getPrecioBase() * (1 + iva / 100);
        }

        void baja(String nombre) {
            Producto producto;

            producto = repositorio.buscar(nombre);
            if (producto != null) {
                producto.inactivar();
            }
        }

        List<Producto> catalogo() {
            return repositorio.listarActivos();
        }
    }

    /**
     * Capa de entrada: formatea la salida para el usuario.
     */
    @Componente
    static class ControladorProductos {
        private final ServicioProductos servicio;
        private final Configuracion configuracion;

        ControladorProductos(ServicioProductos servicio, Configuracion configuracion) {
            this.servicio = servicio;
            this.configuracion = configuracion;
        }

        void mostrarCatalogo() {
            System.out.println("== " + configuracion.get("app.nombre", "Sin nombre") + " ==");
            for (Producto producto : servicio.catalogo()) {
                System.out.println(producto.getNombre() + " -> "
                        + String.format("%.2f", servicio.precioConIva(producto.getNombre())) + " EUR con IVA");
            }
        }

        ServicioProductos getServicio() {
            return servicio;
        }
    }

    /**
     * Dos beans que se piden el uno al otro: el contenedor debe detectar el ciclo.
     */
    @Componente
    static class CicloA {
        CicloA(CicloB otro) {
        }
    }

    @Componente
    static class CicloB {
        CicloB(CicloA otro) {
        }
    }

    /**
     * Clase sin anotar: el contenedor no debe crearla.
     */
    static class SinAnotar {
    }

    /**
     * Contenedor con reflexion: resuelve el constructor, pide cada parametro y cachea
     * singletons. Detecta clases sin marcar y dependencias circulares.
     */
    static class ContenedorReflexivo {
        private final Map<Class<?>, Class<?>> implementaciones;
        private final Map<Class<?>, Object> singletons;
        private final Set<Class<?>> enCreacion;
        implementaciones = new HashMap<>();
        singletons = new HashMap<>();
        enCreacion = new HashSet<>();

        void registrar(Class<?> contrato, Class<?> implementacion) {
            implementaciones.put(contrato, implementacion);
        }

        <T> T obtener(Class<T> tipo) {
            Class<?> clase;
            Constructor<?> constructor;
            Class<?>[] tiposParametros;
            Object[] argumentos;
            Object bean;
            int posicion;

            bean = singletons.get(tipo);
            if (bean != null) {
                return tipo.cast(bean);
            }
            clase = implementaciones.getOrDefault(tipo, tipo);
            if (!clase.isAnnotationPresent(Componente.class)) {
                throw new IllegalStateException(clase.getSimpleName() + " no esta anotada con @Componente");
            }
            if (!enCreacion.add(clase)) {
                throw new IllegalStateException("Dependencia circular en " + clase.getSimpleName());
            }
            try {
                constructor = clase.getDeclaredConstructors()[0];
                constructor.setAccessible(true);
                tiposParametros = constructor.getParameterTypes();
                argumentos = new Object[tiposParametros.length];
                for (posicion = 0; posicion < tiposParametros.length; posicion++) {
                    argumentos[posicion] = obtener(tiposParametros[posicion]);
                }
                bean = constructor.newInstance(argumentos);
            } catch (ReflectiveOperationException ex) {
                throw new IllegalStateException("No se pudo crear " + clase.getSimpleName(), ex);
            } finally {
                enCreacion.remove(clase);
            }
            singletons.put(tipo, bean);
            return tipo.cast(bean);
        }
    }

    public static void main(String[] args) {
        ContenedorReflexivo contenedor;
        ControladorProductos controlador, controladorDos;
        ServicioProductos servicio;

        contenedor = new ContenedorReflexivo();
        contenedor.registrar(RepositorioProductos.class, RepositorioEnMemoria.class);

        System.out.println("1) El contenedor crea la cadena Controlador -> Servicio -> Repositorio");
        controlador = contenedor.obtener(ControladorProductos.class);
        servicio = controlador.getServicio();

        System.out.println("\\n2) Caso de uso por las tres capas");
        servicio.alta("Cuaderno", 3.50);
        servicio.alta("Mochila", 25.00);
        servicio.alta("Boligrafo", 1.20);
        servicio.baja("Boligrafo");
        controlador.mostrarCatalogo();

        System.out.println("\\n3) Singleton: el contenedor devuelve el mismo controlador");
        controladorDos = contenedor.obtener(ControladorProductos.class);
        System.out.println("Mismo controlador: " + (controlador == controladorDos));

        System.out.println("\\n4) Regla de negocio: el servicio rechaza datos invalidos");
        try {
            servicio.alta("", 10);
        } catch (IllegalArgumentException ex) {
            System.out.println("Rechazado: " + ex.getMessage());
        }

        System.out.println("\\n5) Errores tipicos del contenedor");
        try {
            contenedor.obtener(SinAnotar.class);
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
        try {
            contenedor.obtener(CicloA.class);
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Capas Manuales",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Monta a mano una aplicacion por capas: RepositorioTareas guarda, ServicioTareas valida (no acepta textos vacios) y ControladorTareas muestra. Conecta las tres capas desde main con new, de dentro hacia fuera.",
                    solucion: `import java.util.ArrayList;
import java.util.List;

public class E01_CapasManuales_Resuelto {
    static class RepositorioTareas {
        private final List<String> tareas = new ArrayList<>();

        void guardar(String tarea) {
            tareas.add(tarea);
        }

        List<String> listar() {
            return tareas;
        }
    }

    static class ServicioTareas {
        private final RepositorioTareas repositorio;

        ServicioTareas(RepositorioTareas repositorio) {
            this.repositorio = repositorio;
        }

        void anotar(String tarea) {
            if (tarea == null || tarea.trim().isEmpty()) {
                throw new IllegalArgumentException("La tarea no puede estar vacia");
            }
            repositorio.guardar(tarea.trim());
        }

        List<String> pendientes() {
            return repositorio.listar();
        }
    }

    static class ControladorTareas {
        private final ServicioTareas servicio;

        ControladorTareas(ServicioTareas servicio) {
            this.servicio = servicio;
        }

        void anotarYMostrar(String tarea) {
            try {
                servicio.anotar(tarea);
                System.out.println("Pendientes: " + servicio.pendientes());
            } catch (IllegalArgumentException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }
    }

    public static void main(String[] args) {
        RepositorioTareas repositorio;
        ServicioTareas servicio;
        ControladorTareas controlador;

        repositorio = new RepositorioTareas();
        servicio = new ServicioTareas(repositorio);
        controlador = new ControladorTareas(servicio);

        controlador.anotarYMostrar("Repasar IoC");
        controlador.anotarYMostrar("   ");
        controlador.anotarYMostrar("Hacer ejercicios de DI");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Checklist Io C",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Imprime un checklist de IoC (3 puntos).",
                    solucion: `public class E01_ChecklistIoC_Resuelto {
    public static void main(String[] args) {
        System.out.println("1 Quien crea el objeto?");
        System.out.println("2 Quien inyecta dependencias?");
        System.out.println("3 Donde se configura el bean?");
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("saludo", "hola");
        System.out.println(contenedor.get("saludo"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Baja Logica",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un repositorio de clientes con baja logica: dar de baja no borra el cliente, lo marca como inactivo. Debe poder listar solo los activos y contar los inactivos.",
                    solucion: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class E02_BajaLogica_Resuelto {
    static class Cliente {
        private final String nombre;
        private boolean activo = true;

        Cliente(String nombre) {
            this.nombre = nombre;
        }

        String getNombre() {
            return nombre;
        }

        boolean isActivo() {
            return activo;
        }

        void inactivar() {
            activo = false;
        }
    }

    static class RepositorioClientes {
        private final Map<String, Cliente> clientes = new HashMap<>();

        void guardar(Cliente cliente) {
            clientes.put(cliente.getNombre(), cliente);
        }

        void darDeBaja(String nombre) {
            Cliente cliente;

            cliente = clientes.get(nombre);
            if (cliente != null) {
                cliente.inactivar();
            }
        }

        List<String> listarActivos() {
            List<String> activos;

            activos = new ArrayList<>();
            for (Cliente cliente : clientes.values()) {
                if (cliente.isActivo()) {
                    activos.add(cliente.getNombre());
                }
            }
            return activos;
        }

        int contarInactivos() {
            int contador;

            contador = 0;
            for (Cliente cliente : clientes.values()) {
                if (!cliente.isActivo()) {
                    contador++;
                }
            }
            return contador;
        }
    }

    public static void main(String[] args) {
        RepositorioClientes repositorio;

        repositorio = new RepositorioClientes();
        repositorio.guardar(new Cliente("Ana"));
        repositorio.guardar(new Cliente("Luis"));
        repositorio.guardar(new Cliente("Sara"));

        repositorio.darDeBaja("Luis");

        System.out.println("Activos: " + repositorio.listarActivos());
        System.out.println("Inactivos conservados: " + repositorio.contarInactivos());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Di Vs New",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Contrasta DI frente a new directo.",
                    solucion: `public class E02_DiVsNew_Resuelto {
    public static void main(String[] args) {
        System.out.println("Contrasta DI frente a new directo.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Capa Servicio",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Servicio que solo orquesta (delega).",
                    solucion: `public class E03_CapaServicio_Resuelto {
    public static void main(String[] args) {
        Repo repo;
        Servicio servicio;
        repo = new Repo();
        servicio = new Servicio(repo);
        servicio.ejecutar();
    }

    static class Repo {
        void guardar() {
            System.out.println("repo ok");
        }
    }

    static class Servicio {
        private final Repo repo;
        Servicio(Repo repo) { this.repo = repo; }
        void ejecutar() { repo.guardar(); }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Reglas de Negocio",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea ServicioCuentas con saldo, ingresar y retirar. Ingresar y retirar deben rechazar importes menores o iguales que cero, y retirar tambien debe rechazar si no hay saldo. Usa IllegalArgumentException e IllegalStateException y captura los errores en main.",
                    solucion: `public class E03_ReglasDeNegocio_Resuelto {
    static class ServicioCuentas {
        private double saldo;

        void ingresar(double importe) {
            if (importe <= 0) {
                throw new IllegalArgumentException("El importe debe ser mayor que cero");
            }
            saldo += importe;
        }

        void retirar(double importe) {
            if (importe <= 0) {
                throw new IllegalArgumentException("El importe debe ser mayor que cero");
            }
            if (importe > saldo) {
                throw new IllegalStateException("Saldo insuficiente: hay " + saldo);
            }
            saldo -= importe;
        }

        double getSaldo() {
            return saldo;
        }
    }

    public static void main(String[] args) {
        ServicioCuentas servicio;

        servicio = new ServicioCuentas();

        servicio.ingresar(100);
        System.out.println("Saldo tras ingresar: " + servicio.getSaldo());

        try {
            servicio.ingresar(-5);
        } catch (IllegalArgumentException ex) {
            System.out.println("Rechazado: " + ex.getMessage());
        }

        try {
            servicio.retirar(500);
        } catch (IllegalStateException ex) {
            System.out.println("Rechazado: " + ex.getMessage());
        }

        System.out.println("Saldo final: " + servicio.getSaldo());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Capa Repositorio",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Repositorio en memoria con add/list.",
                    solucion: `public class E04_CapaRepositorio_Resuelto {
    public static void main(String[] args) {
        java.util.List<String> datos = new java.util.ArrayList<>();
        datos.add("a");
        datos.add("b");
        System.out.println(datos);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Leer Anotacion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea tu propia anotacion @Componente (visible en tiempo de ejecucion) y aplicala a dos de tres clases. Con reflexion, comprueba cual de las tres esta marcada.",
                    solucion: `import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;

public class E04_LeerAnotacion_Resuelto {
    @Retention(RetentionPolicy.RUNTIME)
    @interface Componente {
    }

    @Componente
    static class ServicioCorreo {
    }

    @Componente
    static class ServicioInformes {
    }

    static class ClaseSuelta {
    }

    public static void main(String[] args) {
        Class<?>[] clases;

        clases = new Class<?>[] {ServicioCorreo.class, ServicioInformes.class, ClaseSuelta.class};

        for (Class<?> clase : clases) {
            System.out.println(clase.getSimpleName() + " es componente: " + clase.isAnnotationPresent(Componente.class));
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Ciclo Vida Bean",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Simula create-use-destroy de un bean.",
                    solucion: `public class E05_CicloVidaBean_Resuelto {
    public static void main(String[] args) {
        System.out.println("Simula create-use-destroy de un bean.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Instanciar Por Reflexion",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea objetos sin usar new en el punto de uso: a partir de una Class<?> obten su constructor sin parametros y llama a newInstance. Hazlo con dos implementaciones de la interfaz Saludo.",
                    solucion: `public class E05_InstanciarPorReflexion_Resuelto {
    interface Saludo {
        String decir();
    }

    static class SaludoEspanol implements Saludo {
        @Override
        public String decir() {
            return "Hola, mundo";
        }
    }

    static class SaludoIngles implements Saludo {
        @Override
        public String decir() {
            return "Hello, world";
        }
    }

    static <T> T crear(Class<T> clase) {
        try {
            return clase.getDeclaredConstructor().newInstance();
        } catch (ReflectiveOperationException ex) {
            throw new IllegalStateException("No se pudo crear " + clase.getSimpleName(), ex);
        }
    }

    public static void main(String[] args) {
        Saludo espanol, ingles;

        espanol = crear(SaludoEspanol.class);
        ingles = crear(SaludoIngles.class);

        System.out.println(espanol.decir());
        System.out.println(ingles.decir());
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT9 · Programación funcional",
            nivel: "Avanzado",
            slug: "lambdas",
            orden: 34,
            titulo: "Lambdas",
            resumen: "Teoria: indice de UT9, programacion funcional en Java (EV3).",
            lecturaMin: 25,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Programacion Funcional",
                },
                {
                    kind: "p",
                    texto: "Teoria: indice de UT9, programacion funcional en Java (EV3).",
                },
                {
                    kind: "p",
                    texto: "Que es la programacion funcional: un estilo donde el calculo se expresa como composicion de funciones y transformaciones sobre datos, en lugar de ir modificando variables paso a paso con bucles. No significa \"sin clases ni objetos\": en Java convive con la orientacion a objetos.",
                },
                {
                    kind: "p",
                    texto: "Por que la vemos: desde Java 8 el lenguaje incorpora lambda, interfaces funcionales, Optional y Stream API para escribir codigo mas expresivo al filtrar, transformar, sumar, buscar u ordenar colecciones. El BOE (RA6 j) pide dominar operaciones agregadas sobre colecciones y los streams encajan con ese objetivo.",
                },
                {
                    kind: "p",
                    texto: "Por que no sustituye todo lo que ya sabes: Java sigue siendo hibrido. Los bucles for, los ArrayList mutables y los if/else siguen siendo validos y a veces mas claros. La programacion funcional aporta valor cuando reduces ruido mecanico (indices, listas temporales) y cuando quieres codigo mas facil de razonar y de testear.",
                },
                {
                    kind: "code",
                    archivo: "U01_ProgramacionFuncional.java",
                    codigo: `public class U01_ProgramacionFuncional {

    private U01_ProgramacionFuncional() {
    }

    public static void main(String[] args) {
        System.out.println("UT9 Programacion funcional en Java");
        System.out.println("Diapos del modulo: src/ev3/ut9_programacionfuncional/pf/teoria/madrid-iesarquitectoventurarodriguez-functional-prog-teoria.pdf");
        System.out.println();
        System.out.println("[1] - u01lambda    -> ev3/ut9_programacionfuncional/pf/u01lambda/teoria/");
        System.out.println("[2] - u02streams   -> ev3/ut9_programacionfuncional/pf/u02streams/teoria/");
        System.out.println("[3] - u03optional  -> ev3/ut9_programacionfuncional/pf/u03optional/teoria/");
        System.out.println("[4] - u04principios -> ev3/ut9_programacionfuncional/pf/u04principios/teoria/");
        System.out.println("[5] - u05repaso    -> ev3/ut9_programacionfuncional/pf/u05repaso/ejercicios/");
        System.out.println();
        System.out.println("Practicas TPP (paquete = ruta bajo src/):");
        System.out.println("  Sesion 1   -> pf/u01lambda/practicas/valencianaepigtppsesion1/");
        System.out.println("  Sesion 2+4 -> pf/u02streams/practicas/valencianaepigtppsesion2 y sesion4/");
        System.out.println("  Sesion 3   -> pf/u03optional/practicas/valencianaepigtppsesion3/");
        System.out.println("  Sesion 5   -> pf/u05repaso/practicas/valencianaepigtppsesion5/");
        System.out.println();
        System.out.println("Lee el JavaDoc de cada archivo de teoria antes de ejecutar la demo.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Lambda",
                },
                {
                    kind: "p",
                    texto: "Teoria: expresiones lambda (PDF diapos 7-9).",
                },
                {
                    kind: "p",
                    texto: "Que es una lambda: una funcion anonima, un trozo de comportamiento con parametros y cuerpo, sin declarar una clase nueva. Sintaxis tipica: (param1, param2) -> expresion o param -> { bloque; }.",
                },
                {
                    kind: "p",
                    texto: "Por que se usa: muchas APIs de Java (Comparator, Runnable, streams) piden \"algo que haga X\" una sola vez. Antes se escribia una clase anonima entera; la lambda dice lo mismo en una linea cuando la logica es corta.",
                },
                {
                    kind: "p",
                    texto: "Ejemplo en este archivo, en orden: 1. Contar pares: bucle for frente a stream().filter().count(). 2. Sumar pares por diez: bucle frente a filter + map + reduce. 3. Ordenar palabras: clase anonima frente a lambda en Comparator.",
                },
                {
                    kind: "code",
                    archivo: "U02_Lambda.java",
                    codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class U02_Lambda {

    public static void main(String[] args) {
        demostrarContarParesTradicionalVsFuncional();
        demostrarSumaParesPorDiezTradicionalVsFuncional();
        demostrarComparatorClaseAnonimaVsLambda();
    }

    /**
     * Primera introduccion: mismo resultado, distinto estilo.
     * Lista de ejemplo (1, 3, 5, 7, 9, 2, 4, 6, 8): pares (2, 4, 6, 8), total 4.
     */
    private static void demostrarContarParesTradicionalVsFuncional() {
        List<Integer> listaNumeros;
        int totalParesTradicional, posicion;
        long totalParesFuncional;

        listaNumeros = List.of(1, 3, 5, 7, 9, 2, 4, 6, 8);
        totalParesTradicional = 0;

        System.out.println("EJEMPLO: contar numeros pares");
        System.out.println("Enfoque tradicional:");

        for (posicion = 0; posicion < listaNumeros.size(); posicion++) {
            if (listaNumeros.get(posicion) % 2 == 0) {
                totalParesTradicional++;
            }
        }
        System.out.println("En la lista hay " + totalParesTradicional + " pares.\\n");

        System.out.println("Enfoque funcional (lambda + stream):");

        // Flujo mental: (1, 3, 5, 7, 9, 2, 4, 6, 8) --filter par--> (2, 4, 6, 8) --count--> 4
        // La lambda de filter solo pregunta: "es este numero par?".
        totalParesFuncional = listaNumeros.stream()
                .filter(numero -> numero % 2 == 0)
                .count();

        System.out.println("En la lista hay " + totalParesFuncional + " pares.\\n");
    }

    /** PDF diapos 4-5: sumar pares por diez con bucle frente a stream. */
    private static void demostrarSumaParesPorDiezTradicionalVsFuncional() {
        List<Integer> listaNumeros;
        int resultadoImperativo, resultadoFuncional, posicion;

        listaNumeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);
        resultadoImperativo = 0;

        System.out.println("EJEMPLO: sumar (pares * 10)");
        System.out.println("Enfoque tradicional:");

        for (posicion = 0; posicion < listaNumeros.size(); posicion++) {
            if (listaNumeros.get(posicion) % 2 == 0) {
                resultadoImperativo += listaNumeros.get(posicion) * 10;
            }
        }
        System.out.println("Resultado: " + resultadoImperativo);

        System.out.println("Enfoque funcional:");

        // Misma idea que contar pares, pero encadenando transformacion (map) y acumulacion (reduce).
        // filter -> se quedan los pares; map -> cada par pasa a par * 10; reduce -> los suma.
        // Integer::sum es una referencia a metodo, se ve en U04_ReferenciasMetodo.
        resultadoFuncional = listaNumeros.stream()
                .filter(numero -> numero % 2 == 0)
                .map(numero -> numero * 10)
                .reduce(0, Integer::sum);

        System.out.println("Resultado: " + resultadoFuncional + "\\n");
    }

    /** PDF diapos 9: Comparator con clase anonima frente a lambda. */
    private static void demostrarComparatorClaseAnonimaVsLambda() {
        List<String> palabras;

        palabras = new ArrayList<>(List.of("java", "lambda", "stream", "pf"));

        System.out.println("EJEMPLO: ordenar por longitud de palabra");

        // Tradicional: clase anonima solo para implementar compare().
        // Mucho codigo para una regla simple (longitud de String).
        Collections.sort(palabras, new Comparator<String>() {
            @Override
            public int compare(String primeraPalabra, String segundaPalabra) {
                return primeraPalabra.length() - segundaPalabra.length();
            }
        });
        System.out.println("Orden con clase anonima: " + palabras);

        palabras = new ArrayList<>(List.of("java", "lambda", "stream", "pf"));

        // Lambda: misma regla de negocio, menos ceremonia.
        // El compilador sabe que implementa Comparator porque compare es su unico metodo abstracto (SAM).
        Collections.sort(palabras, (primeraPalabra, segundaPalabra) ->
                primeraPalabra.length() - segundaPalabra.length());
        System.out.println("Orden con lambda: " + palabras);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Interfaces Funcionales",
                },
                {
                    kind: "p",
                    texto: "Interfaz SAM de apoyo en el mismo paquete (divide).",
                },
                {
                    kind: "code",
                    archivo: "U03_InterfacesFuncionales.java",
                    codigo: `import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

@FunctionalInterface
interface CalculadoraDivide {
    int dividir(int numero1, int numero2);
}

/**
 * Teoria: interfaces funcionales SAM (PDF diapos 10-11).
 *
 * Que es SAM: Single Abstract Method, una interfaz con exactamente un metodo abstracto.
 * La lambda es la implementacion de ese metodo sin escribir {@code new ... { }}.
 *
 * Ejemplo en este archivo, en orden:
 * 1. Calculadoras propias (suma, resta, divide) como en la primera clase.
 * 2. Tipos estandar del JDK: Predicate, Function, Consumer y Supplier.
 *
 * Guion de clase: primero "contrato + lambda = comportamiento". Despues los tipos del
 * JDK que reutilizaras en filter, map, forEach y streams.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_InterfacesFuncionales {

    @FunctionalInterface
    interface CalculadoraSuma {
        int sumar(int numero1, int numero2);
    }

    @FunctionalInterface
    interface CalculadoraResta {
        int resta(int numero1, int numero2);
    }

    public static void main(String[] args) {
        demostrarCalculadorasPropias();
        demostrarTiposDelJdk();
    }

    /** Parte 1: SAM con interfaces que defines tu (metafora de la calculadora). */
    private static void demostrarCalculadorasPropias() {
        CalculadoraSuma calculadoraSuma;
        CalculadoraResta calculadoraResta;
        CalculadoraDivide calculadoraDivide;
        int resultadoSuma, numero1, numero2, resultadoTradicional;

        // Se instancia la interfaz con una lambda: se definen las reglas de la operacion.
        // Desde aqui se puede llamar a sumar, resta y dividir como a un objeto util.
        calculadoraSuma = (primero, segundo) -> primero + segundo;
        calculadoraResta = (primero, segundo) -> primero - segundo;
        calculadoraDivide = (primero, segundo) -> primero / segundo;
        numero1 = 2;
        numero2 = 4;

        System.out.println("Interfaces propias (SAM)");

        resultadoSuma = calculadoraSuma.sumar(2, 6);
        System.out.println("Resultado suma (guardado en variable): " + resultadoSuma);
        System.out.println("Resultado resta: " + calculadoraResta.resta(10, 5));
        System.out.println("Resultado division: " + calculadoraDivide.dividir(100, 10));

        // Enfoque tradicional sin interfaz funcional: variables sueltas por operacion.
        // Funciona, pero si repites el patron muchas veces generas codigo similar (rompe DRY).
        resultadoTradicional = numero1 + numero2;
        System.out.println("Resultado tradicional de suma: " + resultadoTradicional);
        System.out.println();
    }

    /** Parte 2: Java ya trae interfaces funcionales para casos comunes (java.util.function). */
    private static void demostrarTiposDelJdk() {
        Predicate<String> esLarga;
        Function<String, Integer> longitud;
        Consumer<String> imprimir;
        Supplier<Double> aleatorio;

        // Predicate<T>: pregunta si cumple una condicion (test). Uso: filter, removeIf.
        // Function<T,R>: transforma T en R (apply). Uso: map.
        // Consumer<T>: recibe T y no devuelve nada (accept). Uso: forEach.
        // Supplier<T>: no recibe nada y produce T (get). Uso: fabricas y valores perezosos.
        esLarga = texto -> texto.length() > 5;
        longitud = String::length;
        imprimir = texto -> System.out.println(">> " + texto);
        aleatorio = Math::random;

        System.out.println("Tipos del JDK (java.util.function)");
        System.out.println("esLarga('lambda'): " + esLarga.test("lambda"));
        System.out.println("longitud('stream'): " + longitud.apply("stream"));
        imprimir.accept("Consumer de ejemplo");
        System.out.println("aleatorio: " + aleatorio.get());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Referencias Metodo",
                },
                {
                    kind: "p",
                    texto: "Teoria: referencias a metodos (PDF diapos 12).",
                },
                {
                    kind: "p",
                    texto: "Que es: una forma corta de escribir una lambda cuando el cuerpo solo llama a un metodo o constructor que ya existe. Sintaxis: Clase::metodo, objeto::metodo o Clase::new.",
                },
                {
                    kind: "p",
                    texto: "Regla practica: si la lambda solo reenvia el parametro a un metodo existente, se puede usar ::. Si anade logica (concatenar texto, condiciones, etc.), se queda como lambda.",
                },
                {
                    kind: "p",
                    texto: "Ejemplo en este archivo, en orden: 1. Tipo 1, metodo estatico (Integer::parseInt). 2. Tipo 2, objeto concreto y escalera for, for-each, forEach y ::. 3. Tipo 3, instancia generica (String::length). 4. Tipo 4, constructor (ArrayList::new). 5. Usos habituales en sort y stream. 6. Cuando NO usar referencia.",
                },
                {
                    kind: "code",
                    archivo: "U04_ReferenciasMetodo.java",
                    codigo: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;

public class U04_ReferenciasMetodo {

    public static void main(String[] args) {
        demostrarTipo1MetodoEstatico();
        demostrarTipo2RecorridoDeLista();
        demostrarTipo3InstanciaGenerica();
        demostrarTipo4Constructor();
        demostrarUsosEnSortYStream();
        demostrarCuandoNoUsarReferencia();
    }

    /**
     * TIPO 1: metodo estatico.
     * Lambda simple: texto -> Integer.parseInt(texto)
     * Referencia:    Integer::parseInt
     */
    private static void demostrarTipo1MetodoEstatico() {
        String numeroTexto;
        Integer numeroTradicional;
        Function<String, Integer> convertidorConCondicion;
        Function<String, Integer> convertidorReferencia;

        numeroTexto = "1406";
        convertidorConCondicion = texto -> (texto.length() < 10) ? Integer.parseInt(texto) : null;
        convertidorReferencia = Integer::parseInt;

        System.out.println();
        System.out.println("TIPO 1: metodo estatico (Integer::parseInt)");

        // Tradicional: se llama al metodo estatico parseInt y se usa el Integer resultante.
        numeroTradicional = Integer.parseInt(numeroTexto), += 1406;
        System.out.println("Tradicional (parseInt + suma): " + numeroTradicional);

        // Tradicional con metodo propio: mismo parseInt, pero con nombre reutilizable.
        System.out.println("Tradicional (metodo convertirTextoNumero): " + convertirTextoNumero("2000"));

        // Lambda con condicion: aqui NO se puede usar :: porque hay logica extra (length < 10).
        System.out.println("Lambda con condicion (2000): " + convertidorConCondicion.apply("2000"));
        System.out.println("Lambda con condicion (1500): " + convertidorConCondicion.apply("1500"));

        // Referencia: solo delega en parseInt, sin condiciones. Es el atajo de texto -> Integer.parseInt(texto).
        System.out.println("Referencia (2000): " + convertidorReferencia.apply("2000"));
        System.out.println("Referencia (1500): " + convertidorReferencia.apply("1500"));

        // Salida esperada:
        // TIPO 1: metodo estatico (Integer::parseInt)
        // Tradicional (parseInt + suma): 2812
        // Tradicional (metodo convertirTextoNumero): 2000
        // Lambda con condicion (2000): 2000
        // Lambda con condicion (1500): 1500
        // Referencia (2000): 2000
        // Referencia (1500): 1500
    }

    static Integer convertirTextoNumero(String texto) {
        return Integer.parseInt(texto);
    }

    /** TIPO 2: objeto concreto (System.out::println) y escalera de recorridos. */
    private static void demostrarTipo2RecorridoDeLista() {
        List<String> listaNombres;
        int posicion;

        listaNombres = List.of("Alice", "Bob", "John");

        System.out.println();
        System.out.println("TIPO 2: recorrer lista (for, for-each, forEach, ::)");

        System.out.println("\\nfor con indice (control total)");

        // Enfoque tradicional: controlas el indice, la condicion de parada y el acceso con get().
        for (posicion = 0; posicion < listaNombres.size(); posicion++) {
            System.out.println("Posicion " + posicion + " - nombre: " + listaNombres.get(posicion));
        }

        System.out.println("\\nfor-each (menos ruido, misma idea)");

        // for-each recorre cada elemento sin manejar el indice a mano.
        // La variable nombre es una COPIA de cada String: aunque se reasigne, no modifica la lista
        // (String es inmutable y List.of crea una lista inmutable).
        for (String nombre : listaNombres) {
            System.out.println("Nombre: " + nombre);
        }

        System.out.println("\\nforEach con lambda");

        // Enfoque funcional: la coleccion aplica una accion por elemento (Consumer).
        // Se pierde control fino del indice a cambio de codigo mas declarativo.
        listaNombres.forEach(nombre -> System.out.println(nombre));

        System.out.println("\\nforEach con referencia (maxima simplificacion)");

        // System.out::println significa "usa println de este objeto concreto".
        // Equivale a la lambda anterior cuando solo se imprime el parametro tal cual.
        listaNombres.forEach(System.out::println);

        // Salida esperada (resumen):
        // Posicion 0 - nombre: Alice
        // Posicion 1 - nombre: Bob
        // Posicion 2 - nombre: John
        // Nombre: Alice / Nombre: Bob / Nombre: John
        // Alice, Bob, John (lambda)
        // Alice, Bob, John (referencia)
    }

    /** TIPO 3: instancia generica, String::length. */
    private static void demostrarTipo3InstanciaGenerica() {
        Function<String, Integer> conLambda;
        Function<String, Integer> conReferencia;
        String palabra;

        conLambda = texto -> texto.length();
        conReferencia = String::length;
        palabra = "stream";

        System.out.println();
        System.out.println("TIPO 3: instancia generica (String::length)");
        System.out.println("Con lambda:     " + conLambda.apply(palabra));
        System.out.println("Con referencia: " + conReferencia.apply(palabra));

        // Salida esperada:
        // Con lambda:     6
        // Con referencia: 6
    }

    /** TIPO 4: constructor, ArrayList::new. */
    private static void demostrarTipo4Constructor() {
        Supplier<ArrayList<String>> conLambda;
        Supplier<ArrayList<String>> conReferencia;
        ArrayList<String> listaLambda;
        ArrayList<String> listaReferencia;

        conLambda = () -> new ArrayList<>();
        conReferencia = ArrayList::new;
        listaLambda = conLambda.get();
        listaReferencia = conReferencia.get();

        System.out.println();
        System.out.println("TIPO 4: constructor (ArrayList::new)");

        listaLambda.add("creada con lambda");
        listaReferencia.add("creada con ::new");

        System.out.println("Con lambda:     " + listaLambda);
        System.out.println("Con referencia: " + listaReferencia);

        // Salida esperada:
        // Con lambda:     [creada con lambda]
        // Con referencia: [creada con ::new]
    }

    /** Reutiliza los tipos 1 y 3 en sort y stream (se ve tambien en U02_Lambda y en los ejercicios). */
    private static void demostrarUsosEnSortYStream() {
        List<String> palabras;
        List<String> textos;
        List<String> normalizados;
        int suma;

        palabras = new ArrayList<>(List.of("stream", "java", "lambda", "pf"));
        textos = List.of("  hola ", "  mundo ");

        System.out.println();
        System.out.println("USOS HABITUALES: sort y stream");

        palabras.sort(Comparator.comparing(String::length));
        System.out.println("Orden por longitud: " + palabras);

        normalizados = textos.stream()
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
        System.out.println("Textos normalizados: " + normalizados);

        suma = List.of(1, 2, 3, 4).stream().reduce(0, Integer::sum);
        System.out.println("Suma con Integer::sum: " + suma);

        // Salida esperada:
        // Orden por longitud: [pf, java, stream, lambda]
        // Textos normalizados: [HOLA, MUNDO]
        // Suma con Integer::sum: 10
    }

    /** Contraejemplo: con logica extra la lambda es obligatoria. */
    private static void demostrarCuandoNoUsarReferencia() {
        List<String> nombres;
        Comparator<String> criterioExtra;
        List<String> copia;

        nombres = List.of("Ana", "Luis", "Eva");
        criterioExtra = (primera, segunda) -> (primera.length() + 1) - (segunda.length() + 1);
        copia = new ArrayList<>(nombres);

        System.out.println();
        System.out.println("CUANDO NO USAR :: (quedarse con lambda)");

        nombres.forEach(nombre -> System.out.println(">> " + nombre));

        copia.sort(criterioExtra);
        System.out.println("Orden con logica extra: " + copia);

        // Salida esperada:
        // >> Ana
        // >> Luis
        // >> Eva
        // Orden con logica extra: [Ana, Eva, Luis]
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Repaso",
                },
                {
                    kind: "p",
                    texto: "consolidar lambda, interfaces funcionales y referencias a metodos antes de\npasar a los ejercicios del subtema y a los streams de u02streams.",
                },
                {
                    kind: "p",
                    texto: "Que repasar, en orden: 1. U02_Lambda: sintaxis (parametros) -> cuerpo y por que sustituye la clase anonima. 2. U03_InterfacesFuncionales: Predicate, Function, Consumer y Supplier. 3. U04_ReferenciasMetodo: cuando Clase::metodo sustituye a la lambda.",
                },
                {
                    kind: "p",
                    texto: "Esta demo junta los cuatro tipos del JDK sobre una misma lista de ciudades y ordena con lambda y con referencia.",
                },
                {
                    kind: "code",
                    archivo: "U05_Repaso.java",
                    codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class U05_Repaso {

    public static void main(String[] args) {
        List<String> ciudades;
        Predicate<String> empiezaPorM;
        Function<String, Integer> longitud;
        Consumer<String> imprimir;
        Supplier<List<String>> fabricaListas;
        List<String> nuevaLista;

        ciudades = new ArrayList<>(List.of("Madrid", "Cadiz", "Malaga", "Almeria", "Lugo"));
        empiezaPorM = ciudad -> ciudad.startsWith("M");
        longitud = String::length;
        imprimir = ciudad -> System.out.println(">> " + ciudad);
        fabricaListas = ArrayList::new;
        nuevaLista = fabricaListas.get();

        System.out.println("Repaso u01lambda");

        System.out.println("Predicate (empieza por M):");
        for (String ciudad : ciudades) {
            if (empiezaPorM.test(ciudad)) {
                nuevaLista.add(ciudad);
            }
        }
        System.out.println(nuevaLista);

        System.out.println("Function (longitud de Cadiz): " + longitud.apply("Cadiz"));

        System.out.println("Consumer con forEach:");
        ciudades.forEach(imprimir);

        // Ordenar con lambda y despues con referencia a metodo.
        Collections.sort(ciudades, (primera, segunda) -> primera.length() - segunda.length());
        System.out.println("Orden con lambda por longitud: " + ciudades);
        ciudades.sort(String::compareTo);
        System.out.println("Orden con referencia alfabetico: " + ciudades);

        System.out.println("\\nCuando lo domines, pasa a ejercicios/ y despues a u02streams.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Ordenar Por Longitud",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa el TODO en main: ordena la lista palabras de menor a mayor numero de\ncaracteres usando Collections.sort y una expresion lambda. Imprime el resultado.\nSalida esperada al ejecutar main:\n[pf, java, funcional, programacion]",
                    solucion: `// ArrayList: coleccion que permite cambiar tamano y orden; necesaria para sort in-place.
import java.util.ArrayList;
// Collections aporta sort, que ordena listas mutables usando un Comparator (aqui, lambda).
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E01_OrdenarPorLongitud_Resuelto {
    public static void main(String[] args) {
        // Datos de partida en ArrayList para poder reordenarlos con Collections.sort.
        List<String> palabras = new ArrayList<>(List.of("programacion", "funcional", "java", "pf"));
        // Comparator lambda: resta de longitudes ordena de la palabra mas corta a la mas larga.
        Collections.sort(palabras, (primeraPalabra, segundaPalabra) -> primeraPalabra.length() - segundaPalabra.length());
        // Imprime la lista ya ordenada; comprueba visualmente el orden por numero de caracteres.
        System.out.println(palabras);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Orden Alfabetico",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ordena la lista nombres alfabeticamente con Collections.sort y una lambda que use\ncompareTo. Imprime la lista resultante.\nSalida esperada al ejecutar main:\n[Ana, Luis, Marta, Zoe]",
                    solucion: `// ArrayList: coleccion que permite cambiar tamano y orden; necesaria para sort in-place.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E02_OrdenAlfabetico_Resuelto {
    public static void main(String[] args) {
        // Cuatro nombres en orden aleatorio; la lambda los reordenara alfabeticamente.
        List<String> nombres = new ArrayList<>(List.of("Zoe", "Ana", "Luis", "Marta"));
        // compareTo implementa orden lexicografico Unicode entre dos String.
        Collections.sort(nombres, (nombreA, nombreB) -> nombreA.compareTo(nombreB));
        // Salida final en consola para contrastar con la respuesta esperada del ejercicio.
        System.out.println(nombres);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Runnable Lambda",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea un Thread cuya tarea (Runnable lambda) imprima \"Hola desde lambda\". Arranca el\nhilo, espera con join e imprime el mensaje desde el hilo secundario.\nSalida esperada al ejecutar main:\nHola desde lambda",
                    solucion: `public class E03_RunnableLambda_Resuelto {
    public static void main(String[] args) {
        // Thread recibe Runnable lambda: tarea sin parametros que se ejecuta en hilo nuevo.
        Thread hilo = new Thread(() -> System.out.println("Hola desde lambda"));
        // start() lanza el hilo; el metodo run (lambda) se ejecuta en paralelo al main.
        hilo.start();
        // join puede lanzar InterruptedException; try/catch evita que el main termine sin esperar.
        try {
            // join bloquea el hilo principal hasta que la lambda del hilo secundario acaba.
            hilo.join();
        // Si otro hilo interrumpe join, capturamos la excepcion en lugar de ignorarla.
        } catch (InterruptedException e) {
            // interrupt() deja constancia de la interrupcion para quien consulte el hilo.
            Thread.currentThread().interrupt();
        // Cierre del bloque try/catch que envuelve la espera al hilo secundario.
        }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Remove If Predicate",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Elimina de palabras todas las cadenas que empiecen por \"x\" (sin distinguir mayusculas).\nUsa removeIf con lambda e imprime lo que queda.\nSalida esperada al ejecutar main:\n[casa, sol]",
                    solucion: `// ArrayList importada porque removeIf y sort modifican la lista original, no una copia.
import java.util.ArrayList;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E04_RemoveIfPredicate_Resuelto {
    public static void main(String[] args) {
        // Cuatro palabras de prueba; algunas empiezan por x en distintas capitalizaciones.
        List<String> palabras = new ArrayList<>(List.of("xilofono", "casa", "Xeno", "sol"));
        // removeIf con Predicate lambda elimina in-place las cadenas cuyo prefijo es x (ignore case).
        palabras.removeIf(texto -> texto.toLowerCase().startsWith("x"));
        // Imprime la lista tras removeIf; solo deben quedar elementos que no empiezan por x.
        System.out.println(palabras);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Map Function Longitudes",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Convierte cada palabra de la lista en su longitud (entero) usando stream, map y\ncollect. Imprime la lista de longitudes.\nSalida esperada al ejecutar main:\n[3, 12, 2]",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E05_MapFunctionLongitudes_Resuelto {
    public static void main(String[] args) {
        // Lista inmutable de tres palabras; el stream las transformara sin modificar la fuente.
        List<String> palabras = List.of("sol", "programacion", "pf");
        // map(String::length) convierte cada String en su numero de caracteres (Integer).
        List<Integer> longitudes = palabras.stream().map(String::length).collect(Collectors.toList());
        // Muestra [3, 12, 2]: longitud de sol, programacion y pf respectivamente.
        System.out.println(longitudes);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 For Each Consumer",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Recorre nums e imprime cada numero con el prefijo \"N=\" usando forEach y lambda.\nSalida esperada al ejecutar main:\nN=3\nN=1\nN=4",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E06_ForEachConsumer_Resuelto {
    public static void main(String[] args) {
        // Tres enteros de ejemplo sobre los que forEach ejecutara la accion de impresion.
        List<Integer> numeros = List.of(3, 1, 4);
        // forEach aplica Consumer lambda: efecto lateral controlado (println) por elemento.
        numeros.forEach(numero -> System.out.println("N=" + numero));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Supplier Mensaje",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define un Supplier<String> que devuelva \"Programacion funcional\", obten su\nvalor con get() e imprimelo.\nSalida esperada al ejecutar main:\nProgramacion funcional",
                    solucion: `// Supplier<T> es SAM sin parametros: get() produce un valor cuando se invoca.
import java.util.function.Supplier;

public class E07_SupplierMensaje_Resuelto {
    public static void main(String[] args) {
        // Supplier lambda sin parametros; el cuerpo devuelve el String al llamar get().
        Supplier<String> mensaje = () -> "Programacion funcional";
        // get() evalua la lambda y println muestra el texto producido por el Supplier.
        System.out.println(mensaje.get());
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Sam Calculadora Multiplicar",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa la interfaz Calculadora y en main crea una instancia lambda que multiplique\ndos enteros. Imprime calcular(6, 7).\nSalida esperada al ejecutar main:\n42",
                    solucion: `public class E08_SamCalculadoraMultiplicar_Resuelto {
    @FunctionalInterface
    // @FunctionalInterface garantiza una unica firma abstracta compatible con lambda.
    interface Calculadora {
        // calcular(int,int) es el metodo que la lambda debe implementar implicitamente.
        int calcular(int factorA, int factorB);
    }


    public static void main(String[] args) {
        // Instancia de Calculadora como lambda: producto de factorA y factorB.
        Calculadora mult = (factorA, factorB) -> factorA * factorB;
        // Invoca calcular con 6 y 7; la salida 42 valida la multiplicacion de la lambda.
        System.out.println(mult.calcular(6, 7));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Sort Numeros Descendente",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ordena nums de mayor a menor con Collections.sort y lambda. Imprime el resultado.\nSalida esperada al ejecutar main:\n[10, 8, 3, 1]",
                    solucion: `// ArrayList importada porque removeIf y sort modifican la lista original, no una copia.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E09_SortNumerosDescendente_Resuelto {
    public static void main(String[] args) {
        // Cuatro numeros sin orden; la lambda del Comparator los pondra de mayor a menor.
        List<Integer> numeros = new ArrayList<>(List.of(3, 10, 1, 8));
        // Comparator (a,b) -> b - a invierte el orden natural numerico ascendente.
        Collections.sort(numeros, (segundo, primero) -> primero - segundo);
        // Muestra en consola la lista resultante completa para contrastar con la salida esperada.
        System.out.println(numeros);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Sort Ignore Case",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ordena ciudades ignorando mayusculas con Collections.sort y compareToIgnoreCase.\nImprime la lista.\nSalida esperada al ejecutar main:\n[Almeria, barcelona, cadiz]",
                    solucion: `// ArrayList importada porque removeIf y sort modifican la lista original, no una copia.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E10_SortIgnoreCase_Resuelto {
    public static void main(String[] args) {
        // Nombres con mayusculas distintas; el sort debe ignorar capitalizacion al comparar.
        List<String> ciudades = new ArrayList<>(List.of("barcelona", "Almeria", "cadiz"));
        // compareToIgnoreCase compara letras sin distinguir mayusculas/minusculas.
        Collections.sort(ciudades, (ciudadA, ciudadB) -> ciudadA.compareToIgnoreCase(ciudadB));
        // Imprime ciudades ya ordenadas alfabeticamente de forma case-insensitive.
        System.out.println(ciudades);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT9 · Programación funcional",
            nivel: "Avanzado",
            slug: "streams",
            orden: 35,
            titulo: "Streams",
            resumen: "Menos listas temporales y menos indices manuales.",
            lecturaMin: 30,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Streams Fundamentos",
                },
                {
                    kind: "p",
                    texto: "Menos listas temporales y menos indices manuales.",
                },
                {
                    kind: "p",
                    texto: "Cada operacion tiene nombre (filter, map, sorted) y el codigo se lee como una frase.",
                },
                {
                    kind: "p",
                    texto: "Facilita reutilizar patrones y reducir errores de limites en bucles.",
                },
                {
                    kind: "p",
                    texto: "Es la base del paralelismo (parallelStream) y de las operaciones agregadas del BOE.",
                },
                {
                    kind: "code",
                    archivo: "U01_StreamsFundamentos.java",
                    codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

public class U01_StreamsFundamentos {

    public static void main(String[] args) {
        List<String> nombres;

        nombres = List.of("Alice", "Bob", "John", "Jane");

        System.out.println("\\nImperativo");
        System.out.println(filtrarImperativo(nombres));

        System.out.println("\\nStream");
        System.out.println(filtrarConStream(nombres));
    }

    private static List<String> filtrarImperativo(List<String> nombres) {
        List<String> nombresFiltrados;
        List<String> listaResultado;

        nombresFiltrados = new ArrayList<>();
        listaResultado = new ArrayList<>();

        for (String nombre : nombres) {
            if (nombre.startsWith("J")) {
                nombresFiltrados.add(nombre);
            }
        }
        Collections.sort(nombresFiltrados);
        for (String nombreFiltrado : nombresFiltrados) {
            listaResultado.add(nombreFiltrado.toUpperCase());
        }
        return listaResultado;
    }

    private static List<String> filtrarConStream(List<String> nombres) {
        return nombres.stream()
                .filter(nombre -> nombre.startsWith("J"))
                .sorted()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Streams Generacion",
                },
                {
                    kind: "p",
                    texto: "Stream.of: cantidad finita y conocida de elementos.",
                },
                {
                    kind: "p",
                    texto: "Arrays.stream: partir de un array primitivo o de objetos.",
                },
                {
                    kind: "p",
                    texto: "Stream.iterate: secuencia por regla (n, n+1, n+2); suele ir con limit.",
                },
                {
                    kind: "p",
                    texto: "Stream.generate: valores producidos bajo demanda (aleatorios, ids); siempre con limit.",
                },
                {
                    kind: "code",
                    archivo: "U02_StreamsGeneracion.java",
                    codigo: `import java.util.Arrays;
import java.util.stream.Stream;

public class U02_StreamsGeneracion {

    public static void main(String[] args) {
        Stream<Integer> deValores;
        int[] numeros;

        deValores = Stream.of(1, 2, 3, 4, 5);
        numeros = new int[] {1, 2, 3, 4, 5};

        System.out.print("Stream.of: ");
        deValores.forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Arrays.stream: ");
        Arrays.stream(numeros).forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Stream.iterate (5 numeros): ");
        Stream.iterate(1, numero -> numero + 1).limit(5).forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Stream.generate (3 aleatorios): ");
        Stream.generate(Math::random).limit(3).forEach(valor -> System.out.printf("%.3f ", valor));
        System.out.println();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Streams Operaciones Intermedias",
                },
                {
                    kind: "p",
                    texto: "filter: se queda con los elementos que cumplen una condicion.",
                },
                {
                    kind: "p",
                    texto: "map: transforma cada elemento (uno a uno).",
                },
                {
                    kind: "p",
                    texto: "flatMap: aplana estructuras anidadas (List de List a un stream plano).",
                },
                {
                    kind: "p",
                    texto: "distinct: elimina duplicados segun equals.",
                },
                {
                    kind: "code",
                    archivo: "U03_StreamsOperacionesIntermedias.java",
                    codigo: `import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class U03_StreamsOperacionesIntermedias {

    public static void main(String[] args) {
        List<String> nombres;
        List<String> troceado;
        List<Integer> longitudes;
        List<List<Integer>> anidadas;
        List<Integer> cuadrados;

        nombres = List.of("Ana Lopez", "Bob", "Ana Garcia", "Carlos", "Ana");
        anidadas = Arrays.asList(
                Arrays.asList(1, 5, 9),
                Arrays.asList(6, 8, 11));

        troceado = nombres.stream()
                .filter(texto -> texto.contains(" "))
                .distinct()
                .limit(2)
                .collect(Collectors.toList());
        System.out.println("filter + distinct + limit: " + troceado);

        longitudes = nombres.stream()
                .map(String::length)
                .collect(Collectors.toList());
        System.out.println("map length: " + longitudes);

        cuadrados = anidadas.stream()
                .flatMap(listaInterna -> listaInterna.stream())
                .map(numero -> numero * numero)
                .collect(Collectors.toList());
        System.out.println("flatMap + map cuadrado: " + cuadrados);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Streams Pereza",
                },
                {
                    kind: "p",
                    texto: "Teoria: evaluacion perezosa o lazy (PDF diapos 20).",
                },
                {
                    kind: "p",
                    texto: "Que es la pereza en streams: las operaciones intermedias (filter, map, peek) no recorren datos al definirlas. Solo cuando llamas a una operacion terminal (count, collect, forEach) Java ejecuta el pipeline completo.",
                },
                {
                    kind: "p",
                    texto: "Por que existe: permite fusionar pasos y evitar trabajo innecesario. Si buscas el primer elemento que cumple una condicion, no hace falta procesar el resto de la lista (short-circuit).",
                },
                {
                    kind: "p",
                    texto: "Frente al enfoque tradicional: en un for cada linea se ejecuta en el momento en que se escribe. En un stream puedes creer que filter ya corrio cuando aun no ha pasado nada. Recuerda: sin terminal, no hay recorrido.",
                },
                {
                    kind: "code",
                    archivo: "U04_StreamsPereza.java",
                    codigo: `import java.util.List;
import java.util.stream.Stream;

public class U04_StreamsPereza {

    public static void main(String[] args) {
        List<String> nombres;
        Stream<String> pipeline;
        long total;

        nombres = List.of("Ana", "Bob", "Carlos", "Diana");

        System.out.println("Cadena perezosa (sin terminal aun no ejecuta efectos):");
        pipeline = nombres.stream()
                .peek(nombre -> System.out.println("  peek: " + nombre))
                .filter(nombre -> nombre.length() > 3);

        System.out.println("Llamando a la terminal count...");
        total = pipeline.count();
        System.out.println("count = " + total);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Streams Busqueda",
                },
                {
                    kind: "p",
                    texto: "findFirst y findAny: devuelven un Optional con un elemento.",
                },
                {
                    kind: "p",
                    texto: "anyMatch: existe al menos uno que cumpla?",
                },
                {
                    kind: "p",
                    texto: "allMatch: cumplen todos?",
                },
                {
                    kind: "p",
                    texto: "noneMatch: no cumple ninguno?",
                },
                {
                    kind: "code",
                    archivo: "U05_StreamsBusqueda.java",
                    codigo: `import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class U05_StreamsBusqueda {

    public static void main(String[] args) {
        Random generador;
        List<Integer> muestra;
        Optional<Integer> primero;
        boolean alguno, todosNegativos, ningunoNegativo;

        generador = new Random(0);
        muestra = Stream.generate(() -> generador.nextInt(10))
                .limit(20)
                .collect(Collectors.toList());

        System.out.println("Muestra: " + muestra);

        primero = muestra.stream()
                .filter(numero -> numero > 5)
                .findFirst();
        System.out.println("findFirst > 5: " + primero);

        alguno = muestra.stream().anyMatch(numero -> numero > 5);
        todosNegativos = muestra.stream().allMatch(numero -> numero < 0);
        ningunoNegativo = muestra.stream().noneMatch(numero -> numero < 0);

        System.out.println("anyMatch > 5: " + alguno);
        System.out.println("allMatch < 0: " + todosNegativos);
        System.out.println("noneMatch < 0: " + ningunoNegativo);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Streams Reduce",
                },
                {
                    kind: "p",
                    texto: "Teoria: reduce y collect (PDF diapos 26).",
                },
                {
                    kind: "p",
                    texto: "Que son las operaciones terminales de agregacion: cierran el pipeline y producen un resultado concreto, como un numero, un boolean, una List o un String.",
                },
                {
                    kind: "p",
                    texto: "reduce: combina todos los elementos en un solo valor acumulando (suma, producto, maximo). Recibe una identidad inicial y una funcion acumuladora (acumulador, elemento) -> ....",
                },
                {
                    kind: "p",
                    texto: "collect: materializa el stream en una estructura con toList(), joining(\"-\"), groupingBy y similares. Es la forma idiomatica de guardar resultados sin mutar listas externas con forEach y add.",
                },
                {
                    kind: "code",
                    archivo: "U06_StreamsReduce.java",
                    codigo: `import java.util.List;
import java.util.stream.Collectors;

public class U06_StreamsReduce {

    public static void main(String[] args) {
        List<Integer> numeros;
        int suma, sumaParesPorDiez;
        String unidos;

        numeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);

        suma = numeros.stream().reduce(0, (acumulador, elemento) -> acumulador + elemento);
        System.out.println("Suma reduce: " + suma);

        sumaParesPorDiez = numeros.stream()
                .filter(numero -> numero % 2 == 0)
                .map(numero -> numero * 10)
                .reduce(0, Integer::sum);
        System.out.println("Suma pares * 10: " + sumaParesPorDiez);

        unidos = numeros.stream()
                .map(String::valueOf)
                .collect(Collectors.joining("-"));
        System.out.println("joining: " + unidos);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Streams Paralelos",
                },
                {
                    kind: "p",
                    texto: "En listas pequenas el coste de coordinar hilos puede hacerlo mas lento.",
                },
                {
                    kind: "p",
                    texto: "Si map o reduce mutan estado compartido, hay condiciones de carrera.",
                },
                {
                    kind: "p",
                    texto: "El orden puede no ser determinista si dependes de efectos secundarios.",
                },
                {
                    kind: "p",
                    texto: "Teoria: parallelStream (puente con UT6).",
                },
                {
                    kind: "code",
                    archivo: "U07_StreamsParalelos.java",
                    codigo: `import java.util.List;

public class U07_StreamsParalelos {

    public static void main(String[] args) {
        List<Integer> numeros;
        int sumaSecuencial, sumaParalela;

        numeros = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        sumaSecuencial = numeros.stream()
                .map(numero -> numero * numero)
                .reduce(0, Integer::sum);

        sumaParalela = numeros.parallelStream()
                .map(numero -> numero * numero)
                .reduce(0, Integer::sum);

        System.out.println("Secuencial: " + sumaSecuencial);
        System.out.println("Paralelo:   " + sumaParalela);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U08 Repaso",
                },
                {
                    kind: "p",
                    texto: "consolidar el recorrido completo de un pipeline (fuente, intermedias,\nterminal) antes de pasar a los ejercicios del subtema y a Optional.",
                },
                {
                    kind: "p",
                    texto: "Que repasar, en orden: 1. U01_StreamsFundamentos: stream frente a bucles. 2. U02_StreamsGeneracion: of, Arrays.stream, iterate y generate. 3. U03_StreamsOperacionesIntermedias: filter, map, flatMap, distinct, sorted, limit. 4. U04_StreamsPereza: sin terminal no hay recorrido. 5. U05_StreamsBusqueda: findFirst, anyMatch, allMatch, noneMatch. 6. U06_StreamsReduce: reduce y collect. 7. U07_StreamsParalelos: parallelStream y sus limites.",
                },
                {
                    kind: "p",
                    texto: "Esta demo recorre el pipeline completo sobre una lista de ciudades.",
                },
                {
                    kind: "code",
                    archivo: "U08_Repaso.java",
                    codigo: `import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class U08_Repaso {

    public static void main(String[] args) {
        List<String> ciudades;
        List<String> resultado;
        Optional<String> primeraLarga;
        long totalConA;
        int sumaLongitudes;
        String unidas;
        List<Integer> cuadrados;

        ciudades = List.of("Madrid", "Cadiz", "Malaga", "Almeria", "Lugo", "Madrid");

        resultado = ciudades.stream()
                .distinct()
                .filter(ciudad -> ciudad.length() > 4)
                .sorted()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
        System.out.println("distinct + filter + sorted + map: " + resultado);

        primeraLarga = ciudades.stream().filter(ciudad -> ciudad.length() > 6).findFirst();
        System.out.println("findFirst (mas de 6 letras): " + primeraLarga.orElse("ninguna"));

        totalConA = ciudades.stream().filter(ciudad -> ciudad.contains("a")).count();
        System.out.println("Ciudades con a minuscula: " + totalConA);

        sumaLongitudes = ciudades.stream().map(String::length).reduce(0, Integer::sum);
        System.out.println("Suma de longitudes: " + sumaLongitudes);

        unidas = ciudades.stream().distinct().collect(Collectors.joining(", "));
        System.out.println("joining: " + unidas);

        cuadrados = Stream.iterate(1, numero -> numero + 1).limit(5).map(numero -> numero * numero)
                .collect(Collectors.toList());
        System.out.println("iterate + limit + map: " + cuadrados);

        System.out.println("\\nCuando lo domines, pasa a ejercicios/ y despues a u03optional.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Nombres Con J",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: A partir de nombres, obtiene con stream solo los que empiezan por J, ordenados\nalfabeticamente y en MAYUSCULAS. Imprime la lista resultante.\nSalida esperada al ejecutar main:\n[JACK, JANE, JOHN]",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E01_NombresConJ_Resuelto {
    public static void main(String[] args) {
        // Cinco nombres; tres empiezan por J y seran los unicos que pasen el filter.
        List<String> nombres = List.of("Alice", "Bob", "John", "Jane", "Jack");
        // stream() convierte la List en pipeline lazy de operaciones encadenables.
        List<String> listaResultado = nombres.stream()
        // filter conserva elementos que cumplen startsWith("J"); descarta el resto.
        .filter(nombre -> nombre.startsWith("J"))
        // sorted() aplica orden natural de String sobre los elementos que quedaron en el stream.
        .sorted()
        // map(String::toUpperCase) transforma cada nombre filtrado sin bucle explicito.
        .map(String::toUpperCase)
        // collect(toList()) materializa el pipeline en ArrayList; la fuente no cambia.
        .collect(Collectors.toList());
        // Salida final en consola para contrastar con la respuesta esperada del ejercicio.
        System.out.println(listaResultado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Suma Pares Multiplicados",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Calcula la suma de todos los pares de listaNumeros, cada uno multiplicado por 10,\nusando stream. Imprime el resultado (2*10 + 4*10 + 6*10 + 8*10).\nSalida esperada al ejecutar main:\n200",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E02_SumaParesMultiplicados_Resuelto {
    public static void main(String[] args) {
        // Ocho enteros consecutivos; cuatro son pares y entraran en el filter.
        List<Integer> listaNumeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);
        // Abre pipeline numerico sobre listNum para encadenar filter, map y reduce.
        int resultado = listaNumeros.stream()
        // filter con numero % 2 == 0 descarta impares antes de multiplicar y sumar.
        .filter(numero -> numero % 2 == 0)
        // map escala cada par restante (2,4,6,8) multiplicandolo por 10.
        .map(numero -> numero * 10)
        // reduce(0, Integer::sum) acumula: 20+40+60+80 = 200 con identidad cero.
        .reduce(0, Integer::sum);
        // Muestra 200: suma de pares multiplicados por diez segun el enunciado.
        System.out.println(resultado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Flat Map Cuadrados",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: A partir de grupos (listas anidadas), aplana todos los enteros, eleva cada uno al\ncuadrado y recolecta en lista que debes imprimir.\nSalida esperada al ejecutar main:\n[1, 4, 9, 16, 25]",
                    solucion: `// List y Collectors: estructura de datos y utilidades para cerrar pipelines stream.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E03_FlatMapCuadrados_Resuelto {
    public static void main(String[] args) {
        // Estructura anidada List<List<Integer>>; flatMap la aplanara a un solo nivel.
        List<List<Integer>> grupos = List.of(List.of(1, 2), List.of(3), List.of(4, 5));
        // Primer stream contiene sublistas; cada una se abrira con flatMap(List::stream).
        List<Integer> cuadrados = grupos.stream()
        // flatMap convierte stream de listas en stream plano de enteros 1..5.
        .flatMap(List::stream)
        // map(n -> n*n) transforma cada entero aplanado en su cuadrado.
        .map(numero -> numero * numero)
        // collect(toList()) guarda todos los cuadrados en una nueva lista ordenada por pipeline.
        .collect(Collectors.toList());
        // Muestra [1, 4, 9, 16, 25]: cuadrados de 1, 2, 3, 4 y 5.
        System.out.println(cuadrados);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Count Mayor Que Cinco",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cuenta cuantos enteros de la lista son estrictamente mayores que 5 e imprime el total.\nSalida esperada al ejecutar main:\n3",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E04_CountMayorQueCinco_Resuelto {
    public static void main(String[] args) {
        // Mezcla de valores; algunos superan 5 y seran contados por el filter.
        List<Integer> numeros = List.of(2, 6, 9, 4, 7);
        // filter(>5) + count() devuelve long sin crear lista intermedia.
        long cant = numeros.stream().filter(numero -> numero > 5).count();
        // Muestra 3: hay tres valores (6, 9, 7) estrictamente mayores que cinco.
        System.out.println(cant);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Distinct",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Obtiene letras unicas sin repetir, en orden de aparicion, e imprime la lista.\nSalida esperada al ejecutar main:\n[a, b, c]",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E05_Distinct_Resuelto {
    public static void main(String[] args) {
        // Secuencia con duplicados a,b,a,c,b; distinct eliminara repeticiones.
        List<String> letras = List.of("a", "b", "a", "c", "b");
        // distinct() conserva primera aparicion de cada letra segun orden del stream.
        List<String> unicas = letras.stream().distinct().collect(Collectors.toList());
        // Muestra [a, b, c]: tres letras unicas en orden de primera aparicion.
        System.out.println(unicas);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Limit Skip",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: De la lista de seis numeros, salta los dos primeros, toma los tres siguientes e imprime\nese subconjunto.\nSalida esperada al ejecutar main:\n[30, 40, 50]",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E06_LimitSkip_Resuelto {
    public static void main(String[] args) {
        // Lista 10..60; skip y limit extraeran un trozo central del stream.
        List<Integer> numeros = List.of(10, 20, 30, 40, 50, 60);
        // skip(2) ignora 10 y 20; limit(3) conserva 30, 40 y 50.
        List<Integer> trozo = numeros.stream().skip(2).limit(3).collect(Collectors.toList());
        // Muestra [30, 40, 50]: ventana del stream tras skip(2).limit(3).
        System.out.println(trozo);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Joining Guiones",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Une las tres palabras con guion como separador e imprime la cadena (ej. uno-dos-tres).\nSalida esperada al ejecutar main:\nuno-dos-tres",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors.joining concatena strings del stream con un delimitador, sin StringBuilder manual.
import java.util.stream.Collectors;

public class E07_JoiningGuiones_Resuelto {
    public static void main(String[] args) {
        // Fuente de tres strings que joining unira en una sola cadena con guiones.
        List<String> palabras = List.of("uno", "dos", "tres");
        // Collectors.joining("-") concatena con delimitador sin bucle ni StringBuilder.
        String texto = palabras.stream().collect(Collectors.joining("-"));
        // Muestra uno-dos-tres: resultado del joining sobre las tres palabras.
        System.out.println(texto);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Find First",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Obtiene el primer entero mayor que 3 de la lista; si no hubiera ninguno usa -1. Imprime\nel valor.\nSalida esperada al ejecutar main:\n4",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Optional representa un valor que puede faltar; findFirst devuelve Optional, no null.
import java.util.Optional;

public class E08_FindFirst_Resuelto {
    public static void main(String[] args) {
        // Cuatro numeros; el primero >3 tras filtrar sera 4 (findFirst).
        List<Integer> numeros = List.of(1, 3, 4, 8);
        // filter(>3).findFirst() devuelve Optional; orElse(-1) si no hubiera match.
        int primero = numeros.stream().filter(numero -> numero > 3).findFirst().orElse(-1);
        // Muestra 4: primer entero que supera 3; -1 seria el valor por defecto si vacio.
        System.out.println(primero);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Any Match All Match",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Sobre la lista dada, imprime si todos son pares (allMatch) y si alguno es > 10\n(anyMatch).\nSalida esperada al ejecutar main:\ntrue\nfalse",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E09_AnyMatchAllMatch_Resuelto {
    public static void main(String[] args) {
        // Todos los elementos son pares; allMatch deberia ser true, anyMatch(>10) false.
        List<Integer> numeros = List.of(2, 4, 6, 8);
        // allMatch comprueba condicion en TODOS; short-circuit al primer fallo.
        boolean todosPares = numeros.stream().allMatch(numero -> numero % 2 == 0);
        // anyMatch busca al menos un elemento >10; aqui ninguno cumple.
        boolean algunoGrande = numeros.stream().anyMatch(numero -> numero > 10);
        // Imprime true porque 2,4,6,8 son todos divisibles por dos.
        System.out.println(todosPares);
        // Imprime false porque ningun elemento supera 10 en esta lista.
        System.out.println(algunoGrande);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Map Upper All",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Convierte todos los nombres a mayusculas con stream e imprime la nueva lista.\nSalida esperada al ejecutar main:\n[ANA, BOB, CARA]",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E10_MapUpperAll_Resuelto {
    public static void main(String[] args) {
        // Tres nombres en minusculas; map toUpperCase los transformara todos.
        List<String> nombres = List.of("ana", "bob", "cara");
        // map(String::toUpperCase) aplica transformacion uniforme a cada elemento del stream.
        List<String> upper = nombres.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra en consola la lista resultante completa para contrastar con la salida esperada.
        System.out.println(upper);
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT9 · Programación funcional",
            nivel: "Avanzado",
            slug: "optional",
            orden: 36,
            titulo: "Optional",
            resumen: "El tipo de retorno documenta que el valor puede faltar.",
            lecturaMin: 16,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Optional",
                },
                {
                    kind: "p",
                    texto: "El tipo de retorno documenta que el valor puede faltar.",
                },
                {
                    kind: "p",
                    texto: "Encadenas transformaciones sin if (null) anidados.",
                },
                {
                    kind: "p",
                    texto: "Hay menos olvidos de comprobar null antes de usar un resultado.",
                },
                {
                    kind: "p",
                    texto: "Teoria: clase Optional (PDF diapos 15).",
                },
                {
                    kind: "code",
                    archivo: "U01_Optional.java",
                    codigo: `import java.util.Optional;

public class U01_Optional {

    public static void main(String[] args) {
        Optional<String> conValor;
        Optional<String> vacio;
        Optional<Integer> longitud;
        Optional<String> email;

        conValor = Optional.of("hello");
        vacio = Optional.empty();

        System.out.println("isPresent: " + conValor.isPresent());
        if (conValor.isPresent()) {
            System.out.println("get: " + conValor.get());
        }

        System.out.println("orElse en vacio: " + vacio.orElse("Default value"));

        longitud = conValor.map(String::length);
        System.out.println("map length: " + longitud.orElse(-1));

        email = buscarEmail("ana");
        System.out.println("email ana: " + email.orElse("sin email"));
        System.out.println("email desconocido: " + buscarEmail("zzz").orElse("sin email"));
    }

    private static Optional<String> buscarEmail(String usuario) {
        if ("ana".equals(usuario)) {
            return Optional.of("ana@mail.com");
        }
        return Optional.empty();
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Composicion Funcional",
                },
                {
                    kind: "p",
                    texto: "Teoria: composicion funcional (PDF diapos 13-14).",
                },
                {
                    kind: "p",
                    texto: "Que es composicion: unir funciones, comparadores o predicados pequenos en reglas mas grandes sin reescribir la logica entera cada vez.",
                },
                {
                    kind: "p",
                    texto: "Function: f.andThen(g) aplica f y despues g, es decir g(f(x)). f.compose(g) aplica g antes de f, es decir f(g(x)). El orden es distinto, conviene nombrarlos en voz alta.",
                },
                {
                    kind: "p",
                    texto: "Comparator: comparing elige la clave, thenComparing desempata y reversed invierte el orden. Sustituye comparadores manuales largos en sort.",
                },
                {
                    kind: "code",
                    archivo: "U02_ComposicionFuncional.java",
                    codigo: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;

public class U02_ComposicionFuncional {

    static final class Coche {
        private final String color;
        private final double precio;
        private final int hp;

        Coche(String color, double precio, int hp) {
            this.color = color;
            this.precio = precio;
            this.hp = hp;
        }

        String color() {
            return color;
        }

        double precio() {
            return precio;
        }

        int hp() {
            return hp;
        }

        @Override
        public String toString() {
            return color + " " + precio + " EUR " + hp + " hp";
        }
    }

    public static void main(String[] args) {
        Function<Integer, Integer> incrementar;
        Function<Integer, Integer> duplicar;
        Function<Integer, Integer> incrementarDespuesDuplicar;
        Function<Integer, Integer> duplicarDespuesIncrementar;
        Coche cocheBlancoBarato, cocheNegroCaro, cocheBlancoMedio;
        Comparator<Coche> porPrecioYHp;
        List<Coche> ordenados;
        Predicate<Coche> esBlanco;
        Predicate<Coche> noBlancoBarato;

        incrementar = valor -> valor + 1;
        duplicar = valor -> valor * 2;
        incrementarDespuesDuplicar = incrementar.andThen(duplicar);
        duplicarDespuesIncrementar = incrementar.compose(duplicar);
        cocheBlancoBarato = new Coche("white", 15000, 90);
        cocheNegroCaro = new Coche("black", 25000, 120);
        cocheBlancoMedio = new Coche("white", 18000, 100);
        porPrecioYHp = Comparator
                .comparing(Coche::precio)
                .reversed()
                .thenComparing(Coche::hp);
        ordenados = new ArrayList<>(Arrays.asList(cocheBlancoBarato, cocheNegroCaro, cocheBlancoMedio));
        esBlanco = coche -> "white".equals(coche.color());
        noBlancoBarato = esBlanco.negate().and(coche -> coche.precio() < 20000);

        System.out.println("andThen duplicar(incrementar(1)): " + incrementarDespuesDuplicar.apply(1));
        System.out.println("compose incrementar(duplicar(1)): " + duplicarDespuesIncrementar.apply(1));

        ordenados.sort(porPrecioYHp);
        System.out.println("Orden coche (precio descendente, luego hp): " + ordenados);

        System.out.println("cocheBlancoBarato cumple noBlancoBarato: " + noBlancoBarato.test(cocheBlancoBarato));
        System.out.println("cocheNegroCaro cumple noBlancoBarato: " + noBlancoBarato.test(cocheNegroCaro));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Repaso",
                },
                {
                    kind: "p",
                    texto: "consolidar Optional y composicion funcional antes de pasar a los ejercicios\r\ndel subtema y a los principios de u04principios.",
                },
                {
                    kind: "p",
                    texto: "Que repasar, en orden: 1. U01_Optional: of, empty, ofNullable, orElse, map y por que evita el null. 2. U02_ComposicionFuncional: andThen, compose, Comparator.comparing y Predicate.and.",
                },
                {
                    kind: "p",
                    texto: "Esta demo busca un telefono dentro de un mapa simulado con Optional, transforma el resultado con map y compone funciones, comparadores y predicados sobre una lista de nombres.",
                },
                {
                    kind: "code",
                    archivo: "U03_Repaso.java",
                    codigo: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.function.Function;
import java.util.function.Predicate;

public class U03_Repaso {

    public static void main(String[] args) {
        Optional<String> telefonoAna;
        Optional<String> telefonoZoe;
        Function<String, String> quitarEspacios;
        Function<String, String> aMayusculas;
        Function<String, String> normalizar;
        List<String> nombres;
        Comparator<String> porLongitudYAlfabeto;
        Predicate<String> empiezaPorA;
        Predicate<String> corto;
        Predicate<String> empiezaPorAYCorto;
        List<String> filtrados;

        telefonoAna = buscarTelefono("ana");
        telefonoZoe = buscarTelefono("zoe");
        quitarEspacios = texto -> texto.replace(" ", "");
        aMayusculas = String::toUpperCase;
        normalizar = quitarEspacios.andThen(aMayusculas);
        nombres = new ArrayList<>(List.of("Eva", "Ana", "Alberto", "Luis", "Al"));
        porLongitudYAlfabeto = Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder());
        empiezaPorA = nombre -> nombre.startsWith("A");
        corto = nombre -> nombre.length() <= 3;
        empiezaPorAYCorto = empiezaPorA.and(corto);
        filtrados = new ArrayList<>();

        System.out.println("Optional con valor: " + telefonoAna.map(String::length).orElse(0));
        System.out.println("Optional vacio: " + telefonoZoe.orElse("sin telefono"));
        System.out.println("andThen: " + normalizar.apply(" hola mundo "));

        nombres.sort(porLongitudYAlfabeto);
        System.out.println("Orden por longitud y alfabeto: " + nombres);

        for (String nombre : nombres) {
            if (empiezaPorAYCorto.test(nombre)) {
                filtrados.add(nombre);
            }
        }
        System.out.println("Predicate and (empieza por A y corto): " + filtrados);

        System.out.println("\\nCuando lo domines, pasa a ejercicios/ y despues a u04principios.");
    }

    private static Optional<String> buscarTelefono(String usuario) {
        if ("ana".equals(usuario)) {
            return Optional.of("600123456");
        }
        return Optional.empty();
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Buscar Email",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Implementa buscarEmail(usuario): devuelve email si usuario es \"ana\", si no empty. En\nmain imprime orElse(\"sin email\") para \"ana\" y para un usuario inexistente.\nSalida esperada al ejecutar main:\nana@test.com\nsin email",
                    solucion: `// Optional evita null explicito al modelar resultados de busqueda que pueden no existir.
import java.util.Optional;

public class E01_BuscarEmail_Resuelto {
    // Metodo auxiliar que simula una API: devuelve Optional en lugar de null.
    static Optional<String> buscarEmail(String usuario) {
        // equals seguro con literal primero evita NPE si usuario fuera null.
        if ("ana".equals(usuario)) {
            // Optional.of envuelve el email cuando el usuario "ana" existe en el sistema simulado.
            return Optional.of("ana@test.com");
        }
        // Optional.empty() indica ausencia de dato sin usar null como valor de retorno.
        return Optional.empty();
    }


    public static void main(String[] args) {
        // orElse solo se usa si empty; aqui imprime ana@test.com directamente.
        System.out.println(buscarEmail("ana").orElse("sin email"));
        // Usuario desconocido produce empty; orElse imprime el texto sustituto sin email.
        System.out.println(buscarEmail("zzz").orElse("sin email"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Or Else",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea Optional vacio, obtiene texto con orElse(\"defecto\") e imprimelo.\nSalida esperada al ejecutar main:\ndefecto",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E02_OrElse_Resuelto {
    public static void main(String[] args) {
        // Optional.empty() modela contenedor vacio: no hay String presente.
        Optional<String> vacio = Optional.empty();
        // orElse("defecto") desenvuelve o devuelve literal cuando no hay valor.
        String texto = vacio.orElse("defecto");
        // Muestra "defecto" porque el Optional estaba vacio desde el inicio.
        System.out.println(texto);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Map Optional Length",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Dado Optional con \"Java\", obtiene longitud con map u orElse 0 e imprime.\nSalida esperada al ejecutar main:\n4",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E03_MapOptionalLength_Resuelto {
    public static void main(String[] args) {
        // Optional.of("Java") contiene valor presente; map operara sobre el String interno.
        Optional<String> nombre = Optional.of("Java");
        // map(String::length) convierte a Integer; orElse(0) solo actua si vacio.
        int len = nombre.map(String::length).orElse(0);
        // Muestra 4: numero de letras de "Java" obtenido via map en Optional.
        System.out.println(len);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Filter Optional",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Si la palabra tiene mas de 3 letras devuelvela; si no, imprime \"corta\" usando filter y\norElse.\nSalida esperada al ejecutar main:\ncorta",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E04_FilterOptional_Resuelto {
    public static void main(String[] args) {
        // "sol" tiene 3 letras; no pasara filter que exige longitud > 3.
        Optional<String> palabra = Optional.of("sol");
        // filter descarta valor presente que no cumple; orElse devuelve "corta".
        String textoResultado = palabra.filter(texto -> texto.length() > 3).orElse("corta");
        // Muestra "corta" porque "sol" no supera tres caracteres y el filter descarto el valor.
        System.out.println(textoResultado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Of Nullable",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Envuelve posible (null) con ofNullable, usa orElse(\"nulo\") e imprime.\nSalida esperada al ejecutar main:\nnulo",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E05_OfNullable_Resuelto {
    public static void main(String[] args) {
        // Variable String posible = null simula dato ausente de codigo legacy.
        String posible = null;
        // ofNullable(null) crea Optional vacio; of(null) lanzaria NullPointerException.
        String val = Optional.ofNullable(posible).orElse("nulo");
        // Muestra "nulo": texto por defecto cuando la referencia envuelta era null.
        System.out.println(val);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 And Then Compose",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define dup y masUno, compone con andThen, aplica a 5 e imprime (5*2+1=11).\nSalida esperada al ejecutar main:\n11",
                    solucion: `// Function<T,R> transforma un valor en otro; base para compose, andThen y pipelines.
import java.util.function.Function;

public class E06_AndThenCompose_Resuelto {
    public static void main(String[] args) {
        // Function dup: transformacion pura que escala cualquier entero al doble.
        Function<Integer, Integer> duplicar = valor -> valor * 2;
        // Function f incrementa; en compose se aplicara despues de g.
        Function<Integer, Integer> masUno = valor -> valor + 1;
        // andThen encadena: apply(5) ejecuta dup(5)=10 y luego masUno(10)=11.
        Function<Integer, Integer> comp = duplicar.andThen(masUno);
        // comp.apply(5) recorre la composicion completa e imprime 11 en consola.
        System.out.println(comp.apply(5));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Predicate And",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea esPar y esGrande (>10), combina con and y prueba 12 y 7; imprime ambos booleanos.\nSalida esperada al ejecutar main:\ntrue\nfalse",
                    solucion: `// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

public class E07_PredicateAnd_Resuelto {
    public static void main(String[] args) {
        // Lambda numero % 2 == 0 reutilizable como bloque de condicion par.
        Predicate<Integer> esPar = numero -> numero % 2 == 0;
        // Segundo Predicate independiente; se combinara con AND al anterior.
        Predicate<Integer> esGrande = numero -> numero > 10;
        // esPar.and(esGrande) exige cumplir ambas condiciones simultaneamente.
        Predicate<Integer> ambos = esPar.and(esGrande);
        // 12 es par y >10; test devuelve true e imprime confirmacion.
        System.out.println(ambos.test(12));
        // 7 es impar; aunque no supere 10, falla por par y test devuelve false.
        System.out.println(ambos.test(7));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Comparator Then Comparing",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ordena palabras primero por numero de letras y, a igual longitud, alfabeticamente.\nImprime la lista ordenada.\nSalida esperada al ejecutar main:\n[a, b, aa, cc]",
                    solucion: `// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Comparator define reglas de orden; comparing y thenComparing construyen criterios compuestos.
import java.util.Comparator;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;

public class E08_ComparatorThenComparing_Resuelto {
    public static void main(String[] args) {
        // Cuatro palabras de distinta longitud; sort usara longitud y luego texto.
        List<String> palabras = new ArrayList<>(List.of("aa", "b", "cc", "a"));
        // comparing(length).thenComparing(s->s) desempata alfabeticamente a igual longitud.
        palabras.sort(Comparator.comparing(String::length).thenComparing(texto -> texto));
        // Muestra [a, b, aa, cc]: primero cortas, luego largas, desempate lexicografico.
        System.out.println(palabras);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Flat Map Optional Chain",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Implementa obtenerEmail y dominioDe. En main obtiene dominio de \"ana\" (test.com) y de\nusuario inexistente (\"?\").\nSalida esperada al ejecutar main:\ntest.com\n?",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E09_FlatMapOptionalChain_Resuelto {
    // obtenerEmail devuelve Optional simulando consulta a base de datos de usuarios.
    static Optional<String> obtenerEmail(String u) {
        // Rama positiva: usuario "ana" tiene email y se envuelve con Optional.of.
        if ("ana".equals(u)) { return Optional.of("ana@test.com"); }
        // Usuario desconocido: retorno empty sin lanzar excepcion ni devolver null.
        return Optional.empty();
    }

    // dominioDe parsea la parte tras @; devuelve Optional por si el email es invalido.
    static Optional<String> dominioDe(String email) {
        // indexOf('@') localiza separador entre usuario y dominio en la direccion.
        int indiceArroba = email.indexOf('@');
        // Sin arroba no hay dominio; empty comunica fallo de forma segura.
        if (indiceArroba < 0) { return Optional.empty(); }
        // substring(indiceArroba+1) extrae test.com de ana@test.com.
        return Optional.of(email.substring(indiceArroba + 1));
    }


    public static void main(String[] args) {
        // flatMap encadena obtenerEmail y dominioDe sin get() intermedio ni null checks.
        System.out.println(obtenerEmail("ana").flatMap(E09_FlatMapOptionalChain_Resuelto::dominioDe).orElse("?"));
        // Segunda prueba con usuario inexistente; orElse("?") al final del pipeline.
        System.out.println(obtenerEmail("x").flatMap(E09_FlatMapOptionalChain_Resuelto::dominioDe).orElse("?"));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 If Present Or Else",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Con dato presente imprime \"Valor: PF\"; con empty imprime \"vacio\". Usa ifPresentOrElse\nen ambos casos.\nSalida esperada al ejecutar main:\nValor: PF\nvacio",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E10_IfPresentOrElse_Resuelto {
    public static void main(String[] args) {
        // Optional.of("PF") tiene contenido; ifPresentOrElse ejecutara rama presente.
        Optional<String> dato = Optional.of("PF");
        // ifPresentOrElse: Consumer si hay valor, Runnable si Optional esta vacio.
        dato.ifPresentOrElse(v -> System.out.println("Valor: " + v), () -> System.out.println("vacio"));
        // Segunda llamada con Optional.empty() demuestra rama del mensaje vacio.
        Optional.<String>empty().ifPresentOrElse(v -> System.out.println(v), () -> System.out.println("vacio"));
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT9 · Programación funcional",
            nivel: "Avanzado",
            slug: "principios-funcionales",
            orden: 37,
            titulo: "Principios funcionales",
            resumen: "Funciones puras: misma entrada, misma salida, sin sorpresas globales.",
            lecturaMin: 34,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Paradigma Funcional",
                },
                {
                    kind: "p",
                    texto: "Funciones puras: misma entrada, misma salida, sin sorpresas globales.",
                },
                {
                    kind: "p",
                    texto: "Inmutabilidad: preferir datos que no cambian (List.of, final).",
                },
                {
                    kind: "p",
                    texto: "Transparencia referencial: una expresion se puede sustituir por su valor.",
                },
                {
                    kind: "p",
                    texto: "Funciones de primera clase: se pasan como argumentos (lambda).",
                },
                {
                    kind: "code",
                    archivo: "U01_ParadigmaFuncional.java",
                    codigo: `public class U01_ParadigmaFuncional {

    private U01_ParadigmaFuncional() {
    }

    public static void main(String[] args) {
        System.out.println("Principios del paradigma funcional");
        System.out.println("Funciones puras e inmutabilidad -> U02_FuncionesPurasyInmutabilidad.java");
        System.out.println("Transparencia referencial        -> U03_TransparenciaReferencial.java");
        System.out.println("Funciones de orden superior      -> U04_FuncionesOrdenSuperior.java");
        System.out.println("Currying                         -> U05_Currificacion.java");
        System.out.println("Recursion declarativa            -> U06_RecursionFuncional.java");
        System.out.println("Monadas (Optional, Future)       -> U07_Monadas.java");
        System.out.println("Repaso del subtema               -> U08_Repaso.java");
        System.out.println();
        System.out.println("Lee el JavaDoc de cada archivo antes de ejecutar la demo.");
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U02 Funciones Purasy Inmutabilidad",
                },
                {
                    kind: "p",
                    texto: "Teoria: funciones puras e inmutabilidad (PDF diapos 28-29).",
                },
                {
                    kind: "p",
                    texto: "Que es una funcion pura: depende solo de sus parametros, no lee ni modifica estado global y no produce efectos secundarios (imprimir, escribir un fichero, mutar listas externas). Misma entrada, misma salida siempre.",
                },
                {
                    kind: "p",
                    texto: "Que es la inmutabilidad: datos que no cambian despues de crearse. List.of devuelve una lista inmutable y transformar con stream y collect crea otra lista en lugar de alterar la original.",
                },
                {
                    kind: "p",
                    texto: "Por que importa: el codigo es mas facil de razonar, de testear y de paralelizar. Si no hay estado compartido que cambie, dos hilos no se pisan.",
                },
                {
                    kind: "code",
                    archivo: "U02_FuncionesPurasyInmutabilidad.java",
                    codigo: `import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class U02_FuncionesPurasyInmutabilidad {

    private static int contadorGlobal = 0;

    public static int cuadrado(int numero) {
        return numero * numero;
    }

    public static int fImpura() {
        return 2 * contadorGlobal;
    }

    public static void gImpura() {
        contadorGlobal++;
    }

    public static void main(String[] args) {
        List<String> nombres;
        List<String> mal;
        List<String> bien;
        List<String> inmutable;

        nombres = List.of("ana", "bob");
        mal = new ArrayList<>();
        inmutable = List.of("John");

        System.out.println("Pura cuadrado(5): " + cuadrado(5));

        nombres.stream()
                .map(String::toUpperCase)
                .forEach(mal::add);
        System.out.println("Impuro (forEach + add externo): " + mal);

        bien = nombres.stream()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
        System.out.println("Preferible collect: " + bien);

        System.out.println("List.of es inmutable: " + inmutable);
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U03 Transparencia Referencial",
                },
                {
                    kind: "p",
                    texto: "Teoria: transparencia referencial (PDF diapos 32).",
                },
                {
                    kind: "p",
                    texto: "Que es: si una expresion es pura, puedes reemplazarla por su valor calculado sin cambiar el comportamiento del programa. Ejemplo: sumaPura(3, 4) es intercambiable por 7 en cualquier sitio.",
                },
                {
                    kind: "p",
                    texto: "Por que importa: facilita la optimizacion del compilador, el razonamiento humano y el paralelismo. No dependes de \"cuando\" se evaluo si el resultado es fijo.",
                },
                {
                    kind: "p",
                    texto: "Contraejemplo: Math.random() no es transparente. Dos llamadas no producen el mismo valor y no puedes sustituir la llamada por una constante.",
                },
                {
                    kind: "code",
                    archivo: "U03_TransparenciaReferencial.java",
                    codigo: `public class U03_TransparenciaReferencial {

    public static int sumaPura(int sumandoA, int sumandoB) {
        return sumandoA + sumandoB;
    }

    public static int aleatorioImpuro() {
        return (int) (Math.random() * 100);
    }

    public static void main(String[] args) {
        int sumandoA, sumandoB, resultadoLlamada, resultadoEsperado;

        sumandoA = 3;
        sumandoB = 4;
        resultadoLlamada = sumaPura(sumandoA, sumandoB);
        resultadoEsperado = 7;

        System.out.println("sumaPura(3, 4) == 7 (intercambiable): " + (resultadoLlamada == resultadoEsperado));

        System.out.println("aleatorioImpuro cambia en cada llamada (no transparente): "
                + aleatorioImpuro() + " frente a " + aleatorioImpuro());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U04 Funciones Orden Superior",
                },
                {
                    kind: "p",
                    texto: "Teoria: funciones de orden superior (PDF diapos 33-34).",
                },
                {
                    kind: "p",
                    texto: "Que es una funcion de orden superior (HOF): una funcion que recibe otra funcion como parametro o que devuelve una funcion como resultado.",
                },
                {
                    kind: "p",
                    texto: "Que es una funcion de primera clase: las funciones se tratan como valores. Se guardan en variables, se pasan a metodos y se devuelven. En Java esto llego de forma explicita con lambda e interfaces funcionales.",
                },
                {
                    kind: "p",
                    texto: "Por que se usa: parametrizas el comportamiento. Un mismo metodo checkNumberFor puede probar \"mayor que 3\", \"par\", etc. cambiando solo el Predicate que le pasas.",
                },
                {
                    kind: "code",
                    archivo: "U04_FuncionesOrdenSuperior.java",
                    codigo: `import java.util.function.Function;
import java.util.function.Predicate;

public class U04_FuncionesOrdenSuperior {

    public static boolean checkNumberFor(double valor, Predicate<Double> condicion) {
        return condicion.test(valor);
    }

    public static void main(String[] args) {
        Function<Integer, Function<Integer, Integer>> sumarN;
        Function<Integer, Integer> sumarUno;
        Function<String, Integer> textoAEntero;
        Function<Integer, Integer> incrementarUno;

        sumarN = incremento -> valor -> valor + incremento;
        sumarUno = sumarN.apply(1);
        textoAEntero = Integer::parseInt;
        incrementarUno = numero -> numero + 1;

        System.out.println("checkNumberFor(3.5, n > 3): "
                + checkNumberFor(3.5, valor -> valor > 3.0));
        System.out.println("textoAEntero: " + textoAEntero.apply("3"));
        System.out.println("sumarUno: " + sumarUno.apply(6));
        System.out.println("incrementarUno: " + incrementarUno.apply(6));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U05 Currificacion",
                },
                {
                    kind: "p",
                    texto: "Teoria: currying o currificacion (PDF diapos 36).",
                },
                {
                    kind: "p",
                    texto: "Que es currying: transformar una funcion de varios argumentos f(a, b) en una cadena de funciones de un argumento. f(a) devuelve una funcion que recibe b. En notacion, f(A, B) -> C se escribe f(A) -> (B -> C).",
                },
                {
                    kind: "p",
                    texto: "Por que se usa en lenguajes funcionales: todas las funciones tienen un solo parametro, lo que facilita la composicion y la aplicacion parcial (fijas a y obtienes una funcion a la que solo le falta b).",
                },
                {
                    kind: "p",
                    texto: "En Java: no hay currying nativo. Se simula con Function anidadas o con metodos que devuelven funciones (sumarN).",
                },
                {
                    kind: "code",
                    archivo: "U05_Currificacion.java",
                    codigo: `import java.util.function.Function;

public class U05_Currificacion {

    public static int suma(int sumandoA, int sumandoB) {
        return sumandoA + sumandoB;
    }

    public static Function<Integer, Function<Integer, Integer>> sumaCurry() {
        return sumandoA -> sumandoB -> sumandoA + sumandoB;
    }

    public static void main(String[] args) {
        Function<Integer, Integer> suma2;
        Function<Integer, Function<Integer, Integer>> sumarN;
        Function<Integer, Integer> sumarUno;

        suma2 = sumaCurry().apply(2);
        sumarN = incremento -> valor -> valor + incremento;
        sumarUno = sumarN.apply(1);

        System.out.println("suma(2, 3): " + suma(2, 3));
        System.out.println("sumaCurry apply 2 y despues 3: " + suma2.apply(3));
        System.out.println("sumarUno(5): " + sumarUno.apply(5));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U06 Recursion Funcional",
                },
                {
                    kind: "p",
                    texto: "Teoria: recursion funcional (PDF diapos 37).",
                },
                {
                    kind: "p",
                    texto: "Que es: resolver un problema describiendo el caso base y el caso recursivo (el problema se reduce a una version mas pequena del mismo problema). En programacion funcional pura sustituye a muchos bucles while y for.",
                },
                {
                    kind: "p",
                    texto: "Por que se usa: da expresividad sobre estructuras recursivas (arboles, listas enlazadas conceptuales) y definiciones matematicas directas (factorial, fibonacci).",
                },
                {
                    kind: "p",
                    texto: "En Java frente a Haskell: Java no garantiza la optimizacion de llamadas en cola (TCO). Una recursion muy profunda puede lanzar StackOverflowError. Para n grande usa un bucle o un stream.",
                },
                {
                    kind: "code",
                    archivo: "U06_RecursionFuncional.java",
                    codigo: `public class U06_RecursionFuncional {

    public static int factorial(int numero) {
        if (numero <= 1) {
            return 1;
        }
        return numero * factorial(numero - 1);
    }

    public static int sumaLista(int[] numeros, int indice) {
        if (indice >= numeros.length) {
            return 0;
        }
        return numeros[indice] + sumaLista(numeros, indice + 1);
    }

    public static void main(String[] args) {
        int[] numeros;

        numeros = new int[] {1, 2, 3, 4};

        System.out.println("factorial(5): " + factorial(5));
        System.out.println("sumaLista: " + sumaLista(numeros, 0));
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U07 Monadas",
                },
                {
                    kind: "p",
                    texto: ": valor que puede faltar.",
                },
                {
                    kind: "p",
                    texto: ": valor que llegara mas tarde (asincrono).",
                },
                {
                    kind: "p",
                    texto: "Teoria: monadas (PDF diapos 35).",
                },
                {
                    kind: "p",
                    texto: "Que es una monada (idea practica): un patron para encadenar computaciones cuando cada paso puede fallar o producir un contexto especial (valor opcional, asincronia, error) sin anidar if-null ni callbacks infinitos.",
                },
                {
                    kind: "code",
                    archivo: "U07_Monadas.java",
                    codigo: `import java.util.Optional;
import java.util.concurrent.CompletableFuture;

public class U07_Monadas {

    public static void main(String[] args) {
        Optional<String> nombre;
        Optional<String> saludo;
        CompletableFuture<String> futuro;

        nombre = Optional.of("Ana");
        saludo = nombre.map(texto -> "Hola, " + texto);
        futuro = CompletableFuture
                .supplyAsync(() -> "datos")
                .thenApply(dato -> dato.toUpperCase());

        System.out.println("Optional map: " + saludo.orElse("?"));
        System.out.println("CompletableFuture: " + futuro.join());
    }
}`,
                },
                {
                    kind: "h3",
                    texto: "U08 Repaso",
                },
                {
                    kind: "p",
                    texto: "consolidar los principios del paradigma funcional antes de los ejercicios del\r\nsubtema y del repaso final de UT9.",
                },
                {
                    kind: "p",
                    texto: "Que repasar, en orden: 1. U01_ParadigmaFuncional: que es y por que aparece en Java. 2. U02_FuncionesPurasyInmutabilidad: pureza, collect frente a forEach mas add. 3. U03_TransparenciaReferencial: sustituir una expresion por su valor. 4. U04_FuncionesOrdenSuperior: funciones que reciben o devuelven funciones. 5. U05_Currificacion: f(a, b) convertida en f(a)(b). 6. U06_RecursionFuncional: caso base y caso recursivo. 7. U07_Monadas: encadenar con map sobre Optional y CompletableFuture.",
                },
                {
                    kind: "p",
                    texto: "Esta demo junta una funcion pura, una HOF, una funcion currificada y recursion en un mismo main.",
                },
                {
                    kind: "code",
                    archivo: "U08_Repaso.java",
                    codigo: `import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;

public class U08_Repaso {

    private static int cuadrado(int numero) {
        return numero * numero;
    }

    private static List<Integer> filtrarPor(List<Integer> numeros, Predicate<Integer> condicion) {
        return numeros.stream().filter(condicion).collect(Collectors.toList());
    }

    private static int sumaRecursiva(List<Integer> numeros, int indice) {
        if (indice >= numeros.size()) {
            return 0;
        }
        return numeros.get(indice) + sumaRecursiva(numeros, indice + 1);
    }

    public static void main(String[] args) {
        List<Integer> numeros;
        List<Integer> cuadrados;
        List<Integer> pares;
        Function<Integer, Function<Integer, Integer>> multiplicarPor;
        Function<Integer, Integer> triple;

        numeros = List.of(1, 2, 3, 4, 5, 6);
        cuadrados = numeros.stream().map(U08_Repaso::cuadrado).collect(Collectors.toList());
        pares = filtrarPor(numeros, numero -> numero % 2 == 0);
        multiplicarPor = factor -> valor -> valor * factor;
        triple = multiplicarPor.apply(3);

        System.out.println("Funcion pura (cuadrados): " + cuadrados + " y la fuente sigue igual: " + numeros);
        System.out.println("HOF (filtrarPor pares): " + pares);
        System.out.println("Currying (triple de 7): " + triple.apply(7));
        System.out.println("Recursion (suma 1..6): " + sumaRecursiva(numeros, 0));

        System.out.println("\\nCuando lo domines, pasa a ejercicios/ y despues al repaso final de u05repaso.");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Collect Sin Efectos Secundarios",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Pasa nombres a mayusculas con stream/collect (NO forEach con add externo). Imprime\nmayusculas y luego la lista original sin cambios.\nSalida esperada al ejecutar main:\n[ANA, BOB, CARLOS]\n[ana, bob, carlos]",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E01_CollectSinEfectosSecundarios_Resuelto {
    public static void main(String[] args) {
        // Lista fuente en minusculas; no debe modificarse durante la transformacion funcional.
        List<String> nombres = List.of("ana", "bob", "carlos");
        // stream+collect crea upper separada; names permanece igual (sin side effects).
        List<String> upper = nombres.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra [ANA, BOB, CARLOS]: resultado de la transformacion funcional pura.
        System.out.println(upper);
        // Segundo println confirma que names sigue [ana, bob, carlos] sin mutacion.
        System.out.println(nombres);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Funcion Pura Cuadrado",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Implementa cuadrado(int) puro e imprime cuadrado(4) dos veces (debe salir 16 ambas).\nSalida esperada al ejecutar main:\n16\n16",
                    solucion: `public class E02_FuncionPuraCuadrado_Resuelto {
    // cuadrado(int) no lee estado global ni imprime; solo calcula numero*numero.
    static int cuadrado(int numero) { return numero * numero; }


    public static void main(String[] args) {
        // Primera invocacion cuadrado(4); demuestra determinismo de funcion pura.
        System.out.println(cuadrado(4));
        // Segunda llamada con mismo argumento devuelve 16 otra vez (referential transparency).
        System.out.println(cuadrado(4));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 For Each Malo a Collect",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Transforma src a mayusculas creando dst solo con map+collect (sin forEach que muta\ndst).\nSalida esperada al ejecutar main:\n[A, B]",
                    solucion: `// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E03_ForEachMaloACollect_Resuelto {
    public static void main(String[] args) {
        // Lista src inmutable de dos caracteres; punto de partida del pipeline map/collect.
        List<String> src = List.of("a", "b");
        // Patron correcto: map+collect en lugar de forEach con add externo.
        List<String> dst = src.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra [A, B]: destino obtenido funcionalmente sin mutar listas auxiliares.
        System.out.println(dst);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 List Of",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Crea lista fija con List.of, imprimela, intenta add(\"z\") y captura excepcion\nimprimiendo \"inmutable\".\nSalida esperada al ejecutar main:\n[x, y]\ninmutable",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E04_ListOf_Resuelto {
    public static void main(String[] args) {
        // List.of("x","y") no permite add; intentarlo lanza UnsupportedOperationException.
        List<String> fija = List.of("x", "y");
        // Imprime [x, y] antes de demostrar que la lista no admite modificacion.
        System.out.println(fija);
        // try/catch captura excepcion al mutar lista fija e imprime mensaje inmutable.
        try { fija.add("z"); } catch (UnsupportedOperationException e) { System.out.println("inmutable"); }
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Reduce Suma Stream",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Suma todos los enteros de la lista con reduce e imprime el total (1+2+3+4=10).\nSalida esperada al ejecutar main:\n10",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E05_ReduceSumaStream_Resuelto {
    public static void main(String[] args) {
        // Cuatro enteros 1..4 cuya suma funcional debe ser 10.
        List<Integer> numeros = List.of(1, 2, 3, 4);
        // reduce(0, Integer::sum) acumula todos los elementos sin variable acumulador manual.
        int suma = numeros.stream().reduce(0, Integer::sum);
        // Muestra 10: suma 1+2+3+4 obtenida con terminal reduce del stream.
        System.out.println(suma);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Hof Es Par",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Completa filtrarCon para filtrar lista segun predicado recibido. En main filtra pares\nde [1,2,3,4] e imprime [2, 4].\nSalida esperada al ejecutar main:\n[2, 4]",
                    solucion: `// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

public class E06_HofEsPar_Resuelto {
    // filtrarCon es funcion de orden superior: recibe Predicate como parametro de comportamiento.
    static java.util.List<Integer> filtrarCon(java.util.List<Integer> lista, Predicate<Integer> p) {
        // filter(p) delega la condicion al llamador; el metodo no fija la regla de filtrado.
        return lista.stream().filter(p).collect(java.util.stream.Collectors.toList());
    }


    public static void main(String[] args) {
        // Main invoca filtrarCon con lambda par; demuestra parametrizacion del filtro.
        System.out.println(filtrarCon(java.util.List.of(1, 2, 3, 4), numero -> numero % 2 == 0));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Variable Final en Lambda",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define base=10 y lambda x -> x + base; imprime applyAsInt(5). No reasignes base despues\nde crear la lambda.\nSalida esperada al ejecutar main:\n15",
                    solucion: `// IntUnaryOperator recibe y devuelve int; util para lambdas numericas de un solo argumento.
import java.util.function.IntUnaryOperator;

public class E07_VariableFinalEnLambda_Resuelto {
    public static void main(String[] args) {
        // base no se reasigna tras crear la lambda; requisito del compilador Java.
        int base = 10;
        // La lambda captura base del entorno; suma 10 a cualquier x recibido.
        IntUnaryOperator sumarBase = valorEntrada -> valorEntrada + base;
        // applyAsInt(5) evalua 5+10 e imprime 15 confirmando la captura de base.
        System.out.println(sumarBase.applyAsInt(5));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Impuro Vs Puro Print",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define impuroImprime (imprime x y lo devuelve) y puroDoble (return x*2). Llamalos con 3\ne imprime resultado de puroDoble.\nSalida esperada al ejecutar main:\n3\n6",
                    solucion: `public class E08_ImpuroVsPuroPrint_Resuelto {
    // impuroImprime tiene efecto secundario (println) ademas de devolver el mismo valor.
    static int impuroImprime(int x) { System.out.println(x); return x; }
    // puroDoble solo retorna x*2 sin I/O ni estado global: funcion pura.
    static int puroDoble(int x) { return x * 2; }


    public static void main(String[] args) {
        // Invocacion impura: escribe 3 en consola como efecto colateral visible.
        impuroImprime(3);
        // puroDoble(3) devuelve 6; println muestra resultado sin efectos extra en el calculo.
        System.out.println(puroDoble(3));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Collect Mayusculas",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Convierte tags a mayusculas funcionalmente e imprime la nueva lista.\nSalida esperada al ejecutar main:\n[JAVA, PF]",
                    solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E09_CollectMayusculas_Resuelto {
    public static void main(String[] args) {
        // Dos tags en minusculas; fuente inmutable para pipeline de mayusculas.
        List<String> tags = List.of("java", "pf");
        // map toUpperCase + collect genera nueva lista up sin tocar tags.
        List<String> up = tags.stream().map(String::toUpperCase).collect(Collectors.toList());
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(up);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Predicate Compuesto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Filtra palabras con al menos 3 letras que empiecen por \"a\" usando predicado compuesto e\nimprime resultado.\nSalida esperada al ejecutar main:\n[ana, arte]",
                    solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

public class E10_PredicateCompuesto_Resuelto {
    public static void main(String[] args) {
        // Cuatro palabras con distintas longitudes e iniciales; base para predicados compuestos.
        List<String> palabras = List.of("sol", "ana", "arte", "b");
        // Predicate largo: length >= 3 descarta cadenas demasiado cortas como "b".
        Predicate<String> largo = texto -> texto.length() >= 3;
        // Predicate empiezaA: startsWith("a") selecciona ana y arte entre otras.
        Predicate<String> empiezaA = texto -> texto.startsWith("a");
        // largo.and(empiezaA) exige cumplir ambos criterios a la vez.
        Predicate<String> comp = largo.and(empiezaA);
        // stream.filter(comp).collect imprime [ana, arte]: unica combinacion valida.
        System.out.println(palabras.stream().filter(comp).collect(java.util.stream.Collectors.toList()));
    }
}`,
                },
            ],
        },
        {
            evaluacion: "EV3",
            unidad: "UT9 · Programación funcional",
            nivel: "Avanzado",
            slug: "repaso-funcional",
            orden: 38,
            titulo: "Repaso de programación funcional",
            resumen: "Teoria: repaso final de UT9 antes de los ejercicios de u05repaso.",
            lecturaMin: 11,
            bloques: [
                {
                    kind: "h3",
                    texto: "U01 Repaso Programacion Funcional",
                },
                {
                    kind: "p",
                    texto: "Teoria: repaso final de UT9 antes de los ejercicios de u05repaso.",
                },
                {
                    kind: "p",
                    texto: "Para que sirve este archivo: es un checklist de conceptos antes de ejercicios/. Las diapos de UT9 estan en pf/teoria/madrid-iesarquitectoventurarodriguez-functional-prog-teoria.pdf. El indice general de la unidad esta en u01lambda/teoria/U01_ProgramacionFuncional.java.",
                },
                {
                    kind: "p",
                    texto: "Que repasar en cada subtema: 1. u01lambda: que es una lambda, su sintaxis y por que sustituye a la clase anonima. 2. u02streams: pipeline, intermedias frente a terminales, pereza y collect. 3. u03optional: evitar null, orElse y map. 4. u04principios: pureza, collect frente a forEach mas add, List.of inmutable.",
                },
                {
                    kind: "p",
                    texto: "Extra recomendado: reduce, composicion (andThen, Predicate.and) y parallelStream si viste UT6.",
                },
                {
                    kind: "code",
                    archivo: "U01_RepasoProgramacionFuncional.java",
                    codigo: `public class U01_RepasoProgramacionFuncional {

    private U01_RepasoProgramacionFuncional() {
    }

    public static void main(String[] args) {
        System.out.println("Repaso UT9 Programacion funcional");
        System.out.println("[ ] u01lambda/teoria/U02_Lambda.java                       - que es lambda y por que");
        System.out.println("[ ] u02streams/teoria/U01_StreamsFundamentos.java          - stream frente a bucles");
        System.out.println("[ ] u03optional/teoria/U01_Optional.java                   - Optional frente a null");
        System.out.println("[ ] u04principios/teoria/U02_FuncionesPurasyInmutabilidad.java - pureza y collect");
        System.out.println();
        System.out.println("Extra: U06_StreamsReduce, U02_ComposicionFuncional, U07_StreamsParalelos");
        System.out.println();
        System.out.println("Cuando marques todo, pasa a u05repaso/ejercicios/");
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E01 Repaso Mixto",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Calcula suma de cuadrados de numeros mayores que 5 de la lista e imprime (6^2 + 8^2 +\n9^2 = 36+64+81=181).\nSalida esperada al ejecutar main:\n181",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E01_RepasoMixto_Resuelto {
    public static void main(String[] args) {
        // Mezcla de valores; algunos superan 5 y seran contados por el filter.
        List<Integer> numeros = List.of(1, 3, 6, 8, 2, 9);
        // Pipeline completo: >5, cuadrado n*n, reduce suma en una sola expresion encadenada.
        int total = numeros.stream().filter(numero -> numero > 5).map(numero -> numero * numero).reduce(0, Integer::sum);
        // Muestra 181 = 6^2 + 8^2 + 9^2 tras filtrar numeros mayores que cinco.
        System.out.println(total);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E02 Lambda Sort",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Ordena nums ascendente con Collections.sort y lambda; imprime [1, 5, 9].\nSalida esperada al ejecutar main:\n[1, 5, 9]",
                    solucion: `// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;

public class E02_LambdaSort_Resuelto {
    public static void main(String[] args) {
        // ArrayList mutable con tres enteros desordenados lista para Collections.sort.
        List<Integer> numeros = new ArrayList<>(List.of(5, 1, 9));
        // Lambda (a,b) -> a-b ordena de menor a mayor usando resta aritmetica.
        Collections.sort(numeros, (menor, mayor) -> menor - mayor);
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(numeros);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E03 Stream Count",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Cuenta palabras con al menos 5 caracteres e imprime (programacion cumple).\nSalida esperada al ejecutar main:\n1",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E03_StreamCount_Resuelto {
    public static void main(String[] args) {
        // Tres palabras de distinta longitud; solo programacion tiene >= 5 caracteres.
        List<String> palabras = List.of("sol", "programacion", "pf");
        // filter(length>=5).count() devuelve cuantas cadenas alcanzan cinco o mas letras.
        long c = palabras.stream().filter(texto -> texto.length() >= 5).count();
        // Muestra 1: una sola palabra (programacion) cumple el criterio de longitud.
        System.out.println(c);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E04 Optional Or Else",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Obtiene valor de Optional creado desde null con orElse \"NA\" e imprime.\nSalida esperada al ejecutar main:\nNA",
                    solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E04_OptionalOrElse_Resuelto {
    public static void main(String[] args) {
        // ofNullable(null).orElse("NA") sustituye ausencia de referencia por NA.
        String r = Optional.<String>ofNullable(null).orElse("NA");
        // Muestra NA: valor por defecto cuando no hay String presente en el Optional.
        System.out.println(r);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E05 Distinct Sorted",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: De lista con repetidos obtiene unicos ordenados e imprime [1, 2, 3].\nSalida esperada al ejecutar main:\n[1, 2, 3]",
                    solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E05_DistinctSorted_Resuelto {
    public static void main(String[] args) {
        // Lista con duplicados 3,1,3,2,1; distinct los eliminara antes de sorted.
        List<Integer> numeros = List.of(3, 1, 3, 2, 1);
        // distinct + sorted + collect produce [1,2,3] sin repeticiones en orden creciente.
        List<Integer> resultadoNumeros = numeros.stream().distinct().sorted().collect(Collectors.toList());
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(resultadoNumeros);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E06 Parallel Stream Sum",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Introducir parallelStream para procesamiento concurrente simple; aqui reduce\nconmutativo suma enteros. Suma 1+2+3+4+5 con parallelStream reduce e imprime 15.\nSalida esperada al ejecutar main:\n15",
                    solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class E06_ParallelStreamSum_Resuelto {
    public static void main(String[] args) {
        // Cuatro enteros 1..4 cuya suma funcional debe ser 10.
        List<Integer> numeros = List.of(1, 2, 3, 4, 5);
        // parallelStream reparte trabajo; reduce suma es asociativo y valido aqui.
        int sumaTotal = numeros.parallelStream().reduce(0, Integer::sum);
        // Muestra 15: suma 1+2+3+4+5 con reduce sobre stream paralelo.
        System.out.println(sumaTotal);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E07 Compose Functions",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Define f y g, compone f.compose(g), aplica a 3 e imprime (3*2+1=7).\nSalida esperada al ejecutar main:\n7",
                    solucion: `// Function<T,R> transforma un valor en otro; base para compose, andThen y pipelines.
import java.util.function.Function;

public class E07_ComposeFunctions_Resuelto {
    public static void main(String[] args) {
        // Function f incrementa; en compose se aplicara despues de g.
        Function<Integer, Integer> incrementar = valor -> valor + 1;
        // Function g multiplica por dos; compose(g) la ejecuta antes que f.
        Function<Integer, Integer> duplicar = valor -> valor * 2;
        // f.compose(g): apply(3) calcula g(3)=6 y luego f(6)=7 (orden inverso a andThen).
        Function<Integer, Integer> funcionCompuesta = incrementar.compose(duplicar);
        // Imprime 7 verificando compose: primero doble, despues suma uno.
        System.out.println(funcionCompuesta.apply(3));
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E08 Pure Collect",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Generar lista duplicada funcionalmente sin mutar origen (map *2 + collect). Duplica\ncada elemento de orig con stream e imprime [4, 8].\nSalida esperada al ejecutar main:\n[4, 8]",
                    solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E08_PureCollect_Resuelto {
    public static void main(String[] args) {
        // Lista orig [2,4] permanece intacta; doble es copia transformada.
        List<Integer> orig = List.of(2, 4);
        // map(n->n*2)+collect crea [4,8] sin mutar orig.
        List<Integer> doble = orig.stream().map(numero -> numero * 2).collect(Collectors.toList());
        // Muestra [4, 8]: cada elemento de orig multiplicado por dos.
        System.out.println(doble);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E09 Repaso Final Combinado 1",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: De items filtra cadenas de al menos 2 caracteres, pasa a mayusculas e imprime (ab y\ncde, no f).\nSalida esperada al ejecutar main:\n[AB, CDE]",
                    solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class E09_RepasoFinalCombinado1_Resuelto {
    public static void main(String[] args) {
        // Tres cadenas de distinta longitud; "f" quedara fuera por filter length>=2.
        List<String> items = List.of("ab", "cde", "f");
        // filter + map toUpperCase + collect: [AB, CDE] excluyendo la f de un caracter.
        List<String> listaResultado = items.stream().filter(texto -> texto.length() >= 2).map(String::toUpperCase).collect(Collectors.toList());
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(listaResultado);
    }
}`,
                },
                {
                    kind: "ejercicio",
                    titulo: "E10 Repaso Final Combinado 2",
                    dificultad: "Medio",
                    enunciado: "OBJETIVO: Busca usuario \"car\" en lista (no existe -> \"?\"). Imprime usuario y longitud o 0 si no\nhay valor util.\nSalida esperada al ejecutar main:\n?\n0",
                    solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class E10_RepasoFinalCombinado2_Resuelto {
    public static void main(String[] args) {
        // Lista de usuarios ana y bob; buscaremos "car" que no existe.
        List<String> users = List.of("ana", "bob");
        // stream filter findFirst orElse devuelve ? cuando no hay coincidencia exacta.
        String usuarioEncontrado = users.stream().filter(usuario -> usuario.equals("car")).findFirst().orElse("?");
        // Muestra ?: usuario buscado no esta en la lista de usuarios.
        System.out.println(usuarioEncontrado);
        // Optional map length sobre null devuelve 0 via orElse cuando no hay valor util.
        System.out.println(Optional.ofNullable(usuarioEncontrado.equals("?") ? null : usuarioEncontrado).map(String::length).orElse(0));
    }
}`,
                },
            ],
        },
    ],
};
