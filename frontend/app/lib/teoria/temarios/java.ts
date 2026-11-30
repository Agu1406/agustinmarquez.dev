import type { TeoriaTemario } from "../types";

/**
 * Generado desde material/java (teoria) con
 * frontend/scripts/material-to-teoria-java.mjs. Corrige el .java fuente y regenera.
 */
export const temarioJava: TeoriaTemario = {
  slug: "java",
  titulo: "Java",
  descripcion:
    "Programación 0485. EV1–EV3: fundamentos, control de flujo, colecciones, POO, persistencia y programación funcional. Alineado con material/java.",
  temas: [
    {
      evaluacion: "EV1",
      unidad: "UT1 · Elementos de un programa",
      nivel: "Principiante",
      slug: "entorno-jvm-jdk",
      orden: 1,
      titulo: "Entorno, JVM y JDK",
      resumen: "Diferenciar JVM y JDK al instalar Java, y ejecutar un primer\nSystem.out.println para comprobar que el entorno funciona.",
      lecturaMin: 12,
      bloques: [
        {
          kind: "h3",
          texto: "U01 Programa1",
        },
        {
          kind: "p",
          texto: "Diferenciar JVM y JDK al instalar Java, y ejecutar un primer\nSystem.out.println para comprobar que el entorno funciona.",
        },
        {
          kind: "p",
          texto: "JVM (Java Virtual Machine): ejecuta bytecode y traduce el programa para el sistema.",
        },
        {
          kind: "p",
          texto: "JDK (Java Development Kit): compila, depura y permite crear aplicaciones Java.",
        },
        {
          kind: "p",
          texto: "El usuario final suele bastarle con la JVM; nosotros necesitamos JDK (y con el JDK ya ejecutamos y compilamos). La línea package se explicará más adelante; de momento puedes ignorarla.",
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
          texto: "U02 Programa2",
        },
        {
          kind: "p",
          texto: "Reconocer las líneas mínimas de un programa Java (public class …\ny public static void main(String[] args)) aunque aún no dominemos cada palabra clave.",
        },
        {
          kind: "p",
          texto: "public class U02_Programa2: class es la unidad que agrupa el código; el nombre",
        },
        {
          kind: "p",
          texto: "public static void main(String[] args): punto de entrada del programa; apréndelo de",
        },
        {
          kind: "p",
          texto: "System.out.println(...): imprime texto en consola.",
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
          texto: "U03 Programa3",
        },
        {
          kind: "p",
          texto: "Entender que las llaves { } delimitan bloques de código y practicar\nvarios System.out.println dentro del main.",
        },
        {
          kind: "p",
          texto: "CONTENIDO: Todos los bloques tiene inicio y fin. En Java, { } abren y cierran el cuerpo de la clase y la función main. Solo se ejecuta lo que está dentro de esas llaves; el JavaDoc y otros comentarios no forman parte del bytecode. Puedes usar tantos println como necesites, cada uno en su propia línea de código.",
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
          texto: "U04 CompilarYEjecutarTerminal",
        },
        {
          kind: "p",
          texto: "Compilar y ejecutar un programa Java desde la terminal con javac y\njava, y reconocer los errores más comunes de principiante. El IDE hace esto por ti con un\nbotón; aquí vemos qué pasa por debajo.",
        },
        {
          kind: "p",
          texto: "javac: compilador del JDK. Convierte .java en .class. Necesita la",
        },
        {
          kind: "p",
          texto: "java: lanza la JVM y ejecuta la clase. Necesita el nombre de la clase",
        },
        {
          kind: "p",
          texto: "'javac' no se reconoce como un comando: JDK sin instalar o fuera del PATH.",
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
          titulo: "E01 MiPrimerPrograma",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Recuerda, hay que memorizar como escribir las primeras cuatro líneas de código\nque aprendimos en teoría aunque no entendamos por ahora que significan: te darán vida al programa.\nIntenta escribir / crear / declarar la clase Java aquí y él main.",
          solucion: `public class E01_MiPrimerPrograma_Resuelto {
    public static void main(String[] args) {

    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E02 MiSegundoPrograma",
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
          titulo: "E03 MiTercerPrograma",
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
          titulo: "E04 MiNombreCompleto",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Imprime tu nombre completo y un saludo con dos System.out.println. Escribe la clase y el main de memoria, ejecuta el programa y comprueba el resultado en la consola.",
          solucion: `public class E04_MiNombreCompleto_Resuelto {
    public static void main(String[] args) {
        System.out.println("¡Hola!");
        System.out.println("Me llamo Ana García López.");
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
      titulo: "Tipos, variables y conversión",
      resumen: "Declarar los ocho tipos primitivos de Java mostrando el rango\nde los numericos (minimo y maximo) y un ejemplo de char y boolean.",
      lecturaMin: 13,
      bloques: [
        {
          kind: "h3",
          texto: "U01 DatosPrimitivos",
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
        // --- Enteros (de menor a mayor tamaño) ---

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

        // --- Decimales ---

        // float: decimal de precision sencilla (lleva una f al final)
        float floatMin = -3.4028235E38f;
        float floatMax = 3.4028235E38f;

        // double: decimal de doble precision (el mas usado)
        double doubleMin = -1.7976931348623157E308;
        double doubleMax = 1.7976931348623157E308;

        // --- Caracter ---

        // char: un solo simbolo (letra, numero, signo...); rango Unicode 0 a 65535
        char charMin = 0;
        char charMax = 65535;
        char unChar = 'A';

        // --- Logico ---

        // boolean: solo puede ser true (verdadero) o false (falso)
        boolean verdadero = true;
        boolean falso = false;

        System.out.print("" +
                "byte min: " + byteMin + "\\n" +
                "byte max: " + byteMax + "\\n" +
                "short min: " + shortMin + "\\n" +
                "short max: " + shortMax + "\\n" +
                "int min: " + intMin + "\\n" +
                "int max: " + intMax + "\\n" +
                "long min: " + longMin + "\\n" +
                "long max: " + longMax + "\\n" +
                "float min: " + floatMin + "\\n" +
                "float max: " + floatMax + "\\n" +
                "double min: " + doubleMin + "\\n" +
                "double max: " + doubleMax + "\\n" +
                "char min: " + (int) charMin + "\\n" +
                "char max: " + (int) charMax + "\\n" +
                "char ejemplo: " + unChar + "\\n" +
                "boolean true: " + verdadero + "\\n" +
                "boolean false: " + falso + "\\n" +
                "");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 DatosEnvolventes",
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
          texto: "U03 CasteoPrimitivos",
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
          texto: "U04 CasteoEnvolventes",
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
          titulo: "E01 OchoPrimitivos",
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
          titulo: "E02 RangosEnteros",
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
          titulo: "E03 CharYBoolean",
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
          titulo: "E04 EnvolventesBasicas",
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
      ],
    },
    {
      evaluacion: "EV1",
      unidad: "UT1 · Elementos de un programa",
      nivel: "Principiante",
      slug: "comentarios",
      orden: 3,
      titulo: "Comentarios y estilo",
      resumen: "Practica en ejercicios/pendientes y ejercicios/resueltos, el E01.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 Comentarios",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, el E01.",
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
          titulo: "E01 ComentariosEstilo",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Escribe los tres comentarios de Java: uno de linea con //,\r\nuno de bloque con /* y un JavaDoc sobre main. El programa imprime Listo.",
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
      lecturaMin: 18,
      bloques: [
        {
          kind: "h3",
          texto: "U01 OperadoresBasicos",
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
        int a;
        int b;
        int total;
        int personas;
        double precio;
        int unidades;
        int minutos;
        int horas;
        int minutosRestantes;
        int numero;
        int nota;
        boolean mayorDeEdad;
        boolean tieneEntrada;
        int x;
        int y;
        int mayor;
        int menor;
        int p;
        int q;
        int izquierda;
        int derecha;

        /*
        PRIMERA PARTE - Operadores aritmeticos con enteros.
          + suma    - resta    * producto    / cociente    % resto (modulo)
          Si los dos operandos son int, / descarta los decimales.
        */
        System.out.println("--- PRIMERA PARTE: Aritmeticos (int) ---\\n");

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
        System.out.println("--- SEGUNDA PARTE: Entera frente a decimal ---\\n");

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
        System.out.println("--- TERCERA PARTE: Modulo ---\\n");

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
        System.out.println("--- CUARTA PARTE: Comparacion ---\\n");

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
        System.out.println("--- QUINTA PARTE: Logicos ---\\n");

        mayorDeEdad = true;
        tieneEntrada = false;
        System.out.println("entra al concierto? " + (mayorDeEdad && tieneEntrada));
        System.out.println("puede pasar alguien? " + (mayorDeEdad || tieneEntrada));
        System.out.println("sin entrada? " + (!tieneEntrada));

        System.out.println("false && ... no llama a la derecha:");
        System.out.println("  resultado = " + (traza("izquierda", false) && traza("derecha", true)));
        System.out.println("true || ... tampoco llama a la derecha:");
        System.out.println("  resultado = " + (traza("izquierda", true) || traza("derecha", false)));
        System.out.println();

        /*
        SEXTA PARTE - Ternario: un if-else que elige entre dos VALORES.
          condicion ? valorSiTrue : valorSiFalse
          Encadenarlo mucho lo hace dificil de leer.
        */
        System.out.println("--- SEXTA PARTE: Ternario ---\\n");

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
        System.out.println("--- SEPTIMA PARTE: Expresiones ---\\n");

        p = q = 7;
        System.out.println("p = " + p + ", q = " + q);
        System.out.println("(p = 10) vale " + (p = 10));
        System.out.println();

        /*
        OCTAVA PARTE - La coma solo en el for.
          Aqui izquierda sube de 3 en 3 y derecha baja de 3 en 3 hasta cruzarse.
        */
        System.out.println("--- OCTAVA PARTE: Coma en el for ---\\n");

        for (izquierda = 0, derecha = 10; izquierda < derecha; izquierda += 3, derecha -= 3) {
            System.out.println("izquierda = " + izquierda + ", derecha = " + derecha);
        }
        System.out.println("\\nSiguiente: asignacion compuesta e incremento (U02), precedencia (U03).");
    }

    /** Imprime el nombre y devuelve el boolean. Sirve para ver el cortocircuito. */
    private static boolean traza(String nombre, boolean valor) {
        System.out.println("  se evalua " + nombre);
        return valor;
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 AsignacionEIncremento",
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
        int valor;
        double saldo;
        int segundos;
        int contador;
        int x;
        int y;
        int copia;
        int n;
        int doble;
        int pares;
        int sumaPares;
        int numero;
        int vidas;
        int suma;

        /*
        PRIMERA PARTE - Asignacion compuesta.
          x += 5   equivale a   x = x + 5
          Lo mismo con  -=  *=  /=  %=
        */
        System.out.println("--- PRIMERA PARTE: Asignacion compuesta ---\\n");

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

        saldo = 1000.0;
        saldo *= 1.05;
        System.out.println("saldo con un 5% de interes: " + saldo);

        segundos = 125;
        segundos %= 60;
        System.out.println("125 segundos, resto al pasar a minutos: " + segundos);
        System.out.println();

        /*
        SEGUNDA PARTE - ++ y -- como sentencia.
          Tres incrementos y un decremento. Prefijo y postfijo coinciden
          cuando la linea no usa el valor para otra cosa.
        */
        System.out.println("--- SEGUNDA PARTE: ++ y -- sueltos ---\\n");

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
        System.out.println("--- TERCERA PARTE: Prefijo y postfijo ---\\n");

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
        System.out.println("--- CUARTA PARTE: Evitar mezclar ---\\n");

        n = 10;
        n = n++;
        System.out.println("n = n++ deja n en " + n);

        n = 10;
        n = ++n;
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
        System.out.println("--- QUINTA PARTE: Contador y acumulador ---\\n");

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
          texto: "U03 ExpresionesYPrecedencia",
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
          texto: "Con la misma precedencia, casi todos se agrupan de izquierda a derecha. La asignación y el ternario se agrupan de derecha a izquierda: a = b = 4 es a = (b = 4).",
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
        System.out.println("--- PRIMERA PARTE: Aritmetica ---\\n");

        System.out.println("2 + 3 * 4     = " + (2 + 3 * 4));
        System.out.println("(2 + 3) * 4   = " + ((2 + 3) * 4));
        System.out.println("10 - 6 / 2    = " + (10 - 6 / 2));
        System.out.println("10 - 4 - 3    = " + (10 - 4 - 3) + "  (izquierda a derecha)");
        System.out.println("100 / 5 / 2   = " + (100 / 5 / 2));
        System.out.println("-3 * 2        = " + (-3 * 2));
        System.out.println("7 % 4 * 2     = " + (7 % 4 * 2) + "  (% y * empatan)");
        System.out.println();

        /*
        SEGUNDA PARTE - Asociatividad.
          a = b = c = 4  se lee de derecha a izquierda.
        */
        System.out.println("--- SEGUNDA PARTE: Asociatividad ---\\n");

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
        System.out.println("--- TERCERA PARTE: Logica ---\\n");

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
        System.out.println("--- CUARTA PARTE: & y == ---\\n");

        flags = 4;
        encendido = (flags & 4) == 4;
        System.out.println("(flags & 4) == 4 -> " + encendido);
        System.out.println();

        /*
        QUINTA PARTE - El casteo llega cuando lo escribes.
          (double) (7 / 2)  parte de la division entera 3 y luego la convierte.
          (double) 7 / 2   convierte el 7 antes de dividir.
        */
        System.out.println("--- QUINTA PARTE: Casteo dentro de la expresion ---\\n");

        System.out.println("7 / 2           = " + (7 / 2));
        System.out.println("7 / 2.0         = " + (7 / 2.0));
        System.out.println("7.0 / 2         = " + (7.0 / 2));
        System.out.println("(double) (7 / 2) = " + ((double) (7 / 2)));
        System.out.println("(double) 7 / 2   = " + ((double) 7 / 2));

        fahrenheit = 98;
        celsius = (fahrenheit - 32) * 5 / 9;
        malCelsius = fahrenheit - 32 * 5 / 9;
        System.out.println("(98 - 32) * 5 / 9 = " + celsius);
        System.out.println("98 - 32 * 5 / 9   = " + malCelsius);

        horasTotales = 47;
        dias = horasTotales / 24;
        horasSobrantes = horasTotales % 24;
        System.out.println(horasTotales + " horas = " + dias + " dia y " + horasSobrantes + " horas");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U04 OperadoresBitABit",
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

        /*
        PRIMERA PARTE - Ocho bits, el mas significativo a la izquierda.
        */
        System.out.println("--- PRIMERA PARTE: Binario ---\\n");

        numero = 45;
        System.out.println(numero + " en binario = " + bits8(numero));
        otro = 12;
        System.out.println(otro + " en binario = " + bits8(otro));
        System.out.println();

        /*
        SEGUNDA PARTE - &  |  ^  ~
          Se muestra solo el byte de la derecha para poder leerlo.
        */
        System.out.println("--- SEGUNDA PARTE: &, |, ^, ~ ---\\n");

        izq = 45;
        der = 12;
        System.out.println("a     = " + bits8(izq) + " (" + izq + ")");
        System.out.println("b     = " + bits8(der) + " (" + der + ")");
        System.out.println("a & b = " + bits8(izq & der) + " (" + (izq & der) + ")");
        System.out.println("a | b = " + bits8(izq | der) + " (" + (izq | der) + ")");
        System.out.println("a ^ b = " + bits8(izq ^ der) + " (" + (izq ^ der) + ")");
        System.out.println("~a    = " + bits8(~izq) + " (" + ((~izq) & 0xFF) + " en 8 bits)");
        System.out.println();

        /*
        TERCERA PARTE - Desplazamientos.
          << y >> sobre positivos coinciden con * y / por potencias de 2.
          >>> rellena con ceros: en un negativo se ve la diferencia con >>.
        */
        System.out.println("--- TERCERA PARTE: << >> >>> ---\\n");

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
        System.out.println("--- CUARTA PARTE: Mascaras ---\\n");

        v = 0;
        System.out.println("inicial    : " + bits8(v));
        v |= (1 << 3);
        System.out.println("encender 3 : " + bits8(v));
        v |= (1 << 0);
        System.out.println("encender 0 : " + bits8(v));
        v ^= (1 << 3);
        System.out.println("invertir 3 : " + bits8(v));
        v &= ~(1 << 0);
        System.out.println("apagar 0   : " + bits8(v));

        w = 0x25;
        System.out.println("bit 5 de 0x25 = " + ((w >> 5) & 1) + ", bit 4 = " + ((w >> 4) & 1));
        System.out.println();

        /*
        QUINTA PARTE - Varias opciones en un solo entero.
          Cada permiso ocupa un bit. Es la idea de los permisos rwx.
        */
        System.out.println("--- QUINTA PARTE: Permisos ---\\n");

        permisos = PERMISO_LEER | PERMISO_ESCRIBIR;
        System.out.println("permisos = " + permisos + "  " + bits8(permisos));
        System.out.println("puede leer?     " + tiene(permisos, PERMISO_LEER));
        System.out.println("puede ejecutar? " + tiene(permisos, PERMISO_EJECUTAR));

        permisos |= PERMISO_EJECUTAR;
        permisos &= ~PERMISO_ESCRIBIR;
        System.out.println("tras cambios: leer=" + tiene(permisos, PERMISO_LEER)
                + " escribir=" + tiene(permisos, PERMISO_ESCRIBIR)
                + " ejecutar=" + tiene(permisos, PERMISO_EJECUTAR));
    }

    /** Ocho bits de la derecha, el mas significativo primero. */
    private static String bits8(int valor) {
        String texto;
        int bit;

        texto = "";
        for (bit = 7; bit >= 0; bit--) {
            texto = texto + ((valor >> bit) & 1);
        }
        return texto;
    }

    private static String tiene(int permisos, int mascara) {
        if ((permisos & mascara) != 0) {
            return "si";
        }
        return "no";
    }
}`,
        },
        {
          kind: "h3",
          texto: "U05 BibliotecaMath",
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
        System.out.println("--- PRIMERA PARTE: sqrt y pow ---\\n");

        System.out.println("sqrt(144)   = " + Math.sqrt(144));
        System.out.println("pow(2, 10)  = " + Math.pow(2, 10));
        System.out.println("pow(9, 0.5) = " + Math.pow(9, 0.5));
        System.out.println("cbrt(27)    = " + Math.cbrt(27));
        System.out.println("hypot(3, 4) = " + Math.hypot(3, 4));
        System.out.println();

        /*
        SEGUNDA PARTE - Redondeos.
          floor  hacia -infinito          ceil   hacia +infinito
          round  al entero mas cercano    (int)  quita los decimales (hacia 0)
          Math.round(double) devuelve long.
          Con .5, round(2.5) da 3 y round(-2.5) da -2: suma 0.5 y aplica floor.
        */
        System.out.println("--- SEGUNDA PARTE: Redondeos ---\\n");

        System.out.println("    x   floor   ceil  round  (int)");
        fila(-2.5);
        fila(2.5);
        fila(2.4);
        System.out.println("abs(-7.25) = " + Math.abs(-7.25) + " | abs(-7) = " + Math.abs(-7));

        precio = 3.14159;
        aDosDecimales = Math.round(precio * 100) / 100.0;
        System.out.printf("%.5f redondeado a 2 decimales = %.2f%n", precio, aDosDecimales);
        System.out.println();

        /*
        TERCERA PARTE - Trigonometria en radianes.
        */
        System.out.println("--- TERCERA PARTE: Trigonometria ---\\n");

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
        System.out.println("--- CUARTA PARTE: log y exp ---\\n");

        System.out.println("log10(1000) = " + Math.log10(1000));
        System.out.println("log(e)      = " + Math.log(Math.E));
        System.out.println("Cifras de 123456 = " + ((int) Math.log10(123456) + 1));
        System.out.println();

        /*
        QUINTA PARTE - Aleatorios.
          Semilla fija: la serie no cambia entre ejecuciones.
          nextInt(6) devuelve 0, 1, 2, 3, 4 o 5. Sumar 1 lo lleva a 1..6.
        */
        System.out.println("--- QUINTA PARTE: Random ---\\n");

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
        System.out.println("--- SEXTA PARTE: Distancia ---\\n");

        x1 = 1;
        y1 = 2;
        x2 = 4;
        y2 = 6;
        distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        System.out.printf("Distancia entre (%.0f,%.0f) y (%.0f,%.0f) = %.2f%n", x1, y1, x2, y2, distancia);
    }

    private static void fila(double x) {
        System.out.printf("%5.1f %6.0f %6.0f %6d %6d%n",
                x, Math.floor(x), Math.ceil(x), Math.round(x), (int) x);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 SumarNumeros",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea dos enteros, asígnales valores y muestra su suma.",
          solucion: `public class E01_SumarNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 8;
        int b = 5;

        System.out.println(a + b);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E02 RestarNumeros",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea dos enteros, asígnales valores y muestra su resta.",
          solucion: `public class E02_RestarNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 12;
        int b = 7;

        System.out.println(a - b);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E03 MultiplicarNumeros",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea dos enteros, asígnales valores y muestra su producto.",
          solucion: `public class E03_MultiplicarNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 6;
        int b = 4;

        System.out.println(a * b);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E04 DividirNumeros",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea dos enteros y muestra la división entera y la división real.",
          solucion: `public class E04_DividirNumeros_Resuelto {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;

        System.out.println(a / b);
        System.out.println(a / (double) b);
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
      resumen: "ejecutar un bloque solo cuando se cumple una condicion booleana.",
      lecturaMin: 13,
      bloques: [
        {
          kind: "h3",
          texto: "U01 If",
        },
        {
          kind: "p",
          texto: "ejecutar un bloque solo cuando se cumple una condicion booleana.",
        },
        {
          kind: "p",
          texto: "if (condicion) { // se ejecuta si condicion es true",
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

        nota = 7;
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
          kind: "h3",
          texto: "U02 IfElse",
        },
        {
          kind: "p",
          texto: "elegir entre dos caminos segun una condicion.",
        },
        {
          kind: "p",
          texto: "if (condicion) { // rama A else { // rama B } }",
        },
        {
          kind: "code",
          archivo: "U02_IfElse.java",
          codigo: `public class U02_IfElse {

    public static void main(String[] args) {
        int edad;

        edad = 17;
        if (edad >= 18) {
            System.out.println("Mayor de edad");
        } else {
            System.out.println("Menor de edad");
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
          texto: "comparar una expresion con varios valores constantes (casos)\nsin encadenar muchos if-else. Cada case termina en break;\nsin break, la ejecucion sigue en el case de debajo.",
        },
        {
          kind: "p",
          texto: "switch (variable) { case valor1: break; default:",
        },
        {
          kind: "code",
          archivo: "U03_Switch.java",
          codigo: `public class U03_Switch {

    public static void main(String[] args) {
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
                System.out.println("Otro dia");
        }
    }
}`,
        },
        {
          kind: "h3",
          texto: "U04 SwitchExpresion",
        },
        {
          kind: "p",
          texto: "contrastar el switch clasico de \n(con break) y el switch expresion (con -> y valor de retorno),\nincluido el bloque con yield.",
        },
        {
          kind: "p",
          texto: "Relacionado con la practica Galicia datas (U2T2).",
        },
        {
          kind: "code",
          archivo: "U04_SwitchExpresion.java",
          codigo: `public class U04_SwitchExpresion {

    public static void main(String[] args) {
        int mes;
        int diasClasico;
        int diasExpresion;
        String tipoMes;

        mes = 2;

        /*
         * Clasico: si olvidas un break, "caes" al case siguiente (bug tipico).
         */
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
        }

        /*
         * Expresion: cada rama devuelve un valor; no hay caida entre cases.
         */
        diasExpresion = switch (mes) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> 28;
            default -> -1;
        };

        System.out.println("Clasico mes " + mes + ": " + diasClasico);
        System.out.println("Expresion mes " + mes + ": " + diasExpresion);

        /*
         * Bloque con yield: si una rama necesita varias lineas, se abre { }
         * y se devuelve el valor con yield.
         */
        tipoMes = switch (mes) {
            case 2 -> {
                System.out.println("Febrero es el mes mas corto");
                yield "corto";
            }
            case 4, 6, 9, 11 -> "medio";
            default -> "largo";
        };
        System.out.println("Tipo de mes: " + tipoMes);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U05 Repaso",
        },
        {
          kind: "p",
          texto: "juntar en un solo programa lo visto en condicionales:\nif, else if, switch, ternario y condiciones compuestas.",
        },
        {
          kind: "p",
          texto: "Aqui se usa el switch clasico de , con break, el de los examenes: sin break, la ejecucion sigue en el case de debajo. La version con flechas esta en .",
        },
        {
          kind: "code",
          archivo: "U05_Repaso.java",
          codigo: `public class U05_Repaso {

    public static void main(String[] args) {
        double peso;
        double altura;
        double imc;
        String categoria;
        int mes;
        int anio;
        boolean bisiesto;
        int dias;
        int opcion;
        int x;
        boolean activo;
        double suma;
        String usuario;
        String escrito;
        int z;
        int temperatura;
        String aviso;
        int edad;
        String acceso;
        double media;
        int asistencia;
        boolean promociona;
        int gramos;
        boolean urgente;
        double tarifa;

        /*
        PRIMERA PARTE - Varias franjas con else if.
          Solo entra una rama. El orden importa: de la mas restrictiva a la menos.
        */
        System.out.println("\\n--- PRIMERA PARTE: IMC ---");

        peso = 72.5;
        altura = 1.78;
        imc = peso / (altura * altura);
        if (imc < 18.5) {
            categoria = "bajo peso";
        } else if (imc < 25) {
            categoria = "peso normal";
        } else if (imc < 30) {
            categoria = "sobrepeso";
        } else {
            categoria = "obesidad";
        }
        System.out.printf("Peso %.1f kg, altura %.2f m -> IMC %.1f: %s%n",
                peso, altura, imc, categoria);

        /*
        SEGUNDA PARTE - switch con casos agrupados y anio bisiesto.
          Varios case seguidos, sin break, comparten el mismo bloque.
        */
        System.out.println("\\n--- SEGUNDA PARTE: Dias del mes ---");

        mes = 2;
        anio = 2024;
        bisiesto = (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
        switch (mes) {
            case 4:
            case 6:
            case 9:
            case 11:
                dias = 30;
                break;
            case 2:
                dias = bisiesto ? 29 : 28;
                break;
            default:
                dias = 31;
                break;
        }
        System.out.println("El mes " + mes + " del anio " + anio + " tiene " + dias + " dias");

        /*
        TERCERA PARTE - Menu. Cada case termina en break.
        */
        System.out.println("\\n--- TERCERA PARTE: Menu ---");

        opcion = 2;
        switch (opcion) {
            case 1:
                System.out.println("Has elegido: Ver perfil");
                break;
            case 2:
                System.out.println("Has elegido: Editar datos");
                break;
            case 3:
                System.out.println("Has elegido: Cerrar sesion");
                break;
            default:
                System.out.println("Opcion invalida");
                break;
        }

        /*
        CUARTA PARTE - Errores que salen en el examen.
          En un if de int, = no compila: la condicion tiene que ser boolean.
          Con un boolean, = si compila y ademas cambia la variable.
          Los double no se comparan con ==. Los String se comparan con equals.
          Un rango se escribe con las dos comparaciones unidas por &&.
        */
        System.out.println("\\n--- CUARTA PARTE: Cuatro comprobaciones ---");

        x = 3;
        if (x == 5) {
            System.out.println("x vale 5");
        } else {
            System.out.println("x vale " + x + ". En el if se compara con ==");
        }

        activo = true;
        if (activo = false) {
            System.out.println("Este texto no sale: la asignacion vale false");
        }
        System.out.println("activo = false dentro del if dejo activo en " + activo);

        suma = 0.1 + 0.2;
        System.out.println("0.1 + 0.2 == 0.3 -> " + (suma == 0.3));
        System.out.println("con tolerancia     -> " + (Math.abs(suma - 0.3) < 1e-9));

        usuario = "admin";
        escrito = new String("admin");
        System.out.println("== entre textos     -> " + (usuario == escrito));
        System.out.println("equals entre textos -> " + usuario.equals(escrito));

        z = 7;
        if (z >= 0 && z <= 10) {
            System.out.println("z (" + z + ") esta entre 0 y 10");
        }

        /*
        QUINTA PARTE - Anidado, ternario y condiciones compuestas.
        */
        System.out.println("\\n--- QUINTA PARTE: Anidado, ternario y tarifa ---");

        temperatura = 28;
        if (temperatura > 30) {
            aviso = "Alerta de calor";
        } else if (temperatura >= 20) {
            aviso = "Dia agradable";
        } else {
            aviso = "Dia fresco";
        }
        System.out.println("Temp " + temperatura + " C -> " + aviso);

        edad = 17;
        acceso = edad >= 18 ? "Acceso permitido" : "Acceso denegado";
        System.out.println("Edad " + edad + ": " + acceso);

        media = 8.2;
        asistencia = 65;
        promociona = (media >= 5 && asistencia >= 80) || media >= 8;
        System.out.printf("media=%.1f asistencia=%d%% -> %s%n",
                media, asistencia, promociona ? "PROMOCIONA" : "NO PROMOCIONA");

        gramos = 1200;
        urgente = true;
        if (gramos <= 500) {
            tarifa = 3.50;
        } else if (gramos <= 2000) {
            tarifa = 6.00;
        } else {
            tarifa = 9.50;
        }
        if (urgente) {
            tarifa = tarifa * 1.40;
        }
        System.out.printf("Paquete %d g, urgente: %s -> %.2f euros%n",
                gramos, urgente ? "si" : "no", tarifa);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 NumeroPositivo",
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
          titulo: "E02 MayorDeEdad",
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
          titulo: "E03 MultiploDeCinco",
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
          titulo: "E04 NotaMinima",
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
      ],
    },
    {
      evaluacion: "EV1",
      unidad: "UT2 · Control de flujo y métodos",
      nivel: "Intermedio",
      slug: "bucles",
      orden: 6,
      titulo: "Bucles",
      resumen: "repetir un bloque mientras se cumpla una condicion, sin fijar\nel numero de iteraciones en la cabecera del bucle.",
      lecturaMin: 14,
      bloques: [
        {
          kind: "h3",
          texto: "U01 While",
        },
        {
          kind: "p",
          texto: "repetir un bloque mientras se cumpla una condicion, sin fijar\nel numero de iteraciones en la cabecera del bucle.",
        },
        {
          kind: "p",
          texto: "Evaluar la condicion antes de cada vuelta.",
        },
        {
          kind: "p",
          texto: "Modificar dentro del cuerpo las variables que intervienen en la condicion",
        },
        {
          kind: "p",
          texto: "Inicializar el contador o acumulador antes del while.",
        },
        {
          kind: "code",
          archivo: "U01_While.java",
          codigo: `public class U01_While {

    public static void main(String[] args) {
        int numero;
        int suma;
        int contador;

        System.out.println("--- while: del 1 al 5 ---");
        numero = 1;
        while (numero <= 5) {
            System.out.println(numero);
            numero++;
        }

        System.out.println("--- while: suma acumulada 1+2+3+4+5 ---");
        suma = 0;
        contador = 1;
        while (contador <= 5) {
            suma += contador;
            contador++;
        }
        System.out.println("Suma = " + suma);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 DoWhile",
        },
        {
          kind: "p",
          texto: "ejecutar el cuerpo del bucle al menos una vez y repetir mientras\nla condicion sea verdadera.",
        },
        {
          kind: "p",
          texto: "La condicion se comprueba despues del cuerpo.",
        },
        {
          kind: "p",
          texto: "Garantiza una ejecucion minima (menus, peticion de datos al usuario).",
        },
        {
          kind: "p",
          texto: "Sintaxis: do { // cuerpo (siempre se ejecuta al menos una vez) while (condicion); }",
        },
        {
          kind: "code",
          archivo: "U02_DoWhile.java",
          codigo: `public class U02_DoWhile {

    public static void main(String[] args) {
        int numero;
        int opcion;
        int intentos;

        System.out.println("--- do-while: del 1 al 5 ---");
        numero = 1;
        do {
            System.out.println(numero);
            numero++;
        } while (numero <= 5);

        System.out.println("--- do-while: menu simplificado (sale con 0) ---");
        intentos = 0;
        do {
            intentos++;
            opcion = intentos == 1 ? 1 : 0; // simulacion: primera vuelta 1, luego 0
            System.out.println("Opcion simulada: " + opcion);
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
          texto: "entender la sintaxis y el uso del for cuando conoces\nde antemano cuantas veces debe repetirse un bloque.",
        },
        {
          kind: "p",
          texto: "Inicializacion - suele declarar el contador (ej. int numero = 0).",
        },
        {
          kind: "p",
          texto: "Condicion - se evalua antes de cada vuelta; si es falsa, el bucle termina.",
        },
        {
          kind: "p",
          texto: "Actualizacion - se ejecuta al final de cada vuelta (ej. numero++).",
        },
        {
          kind: "code",
          archivo: "U03_For.java",
          codigo: `public class U03_For {

    public static void main(String[] args) {
        System.out.println("--- for: del 1 al 5 ---");
        for (int numero = 1; numero <= 5; numero++) {
            System.out.println(numero);
        }

        System.out.println("--- for: pares del 2 al 10 ---");
        for (int numero = 2; numero <= 10; numero += 2) {
            System.out.println(numero);
        }

        System.out.println("--- for: cuenta atras 5 a 1 ---");
        for (int numero = 5; numero >= 1; numero--) {
            System.out.println(numero);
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
          texto: "elegir el bucle adecuado segun el problema, no memorizar un solo tipo.",
        },
        {
          kind: "p",
          texto: "while - repeticiones dependientes de una condicion que puede no ejecutarse nunca.",
        },
        {
          kind: "p",
          texto: "do-while - al menos una ejecucion obligatoria antes de comprobar la condicion.",
        },
        {
          kind: "p",
          texto: "for - repeticiones conocidas o indice sobre un rango (0..n, recorridos fijos).",
        },
        {
          kind: "code",
          archivo: "U04_Repaso.java",
          codigo: `public class U04_Repaso {

    private U04_Repaso() {
    }
}`,
        },
        {
          kind: "h3",
          texto: "U05 ValidarEntradaScanner",
        },
        {
          kind: "p",
          texto: "comprobar el tipo con hasNextInt/hasNextDouble\nantes de leer, para no romper el programa con una excepcion.",
        },
        {
          kind: "p",
          texto: "Relacionado con Galicia viaxe (U2T3).",
        },
        {
          kind: "code",
          archivo: "U05_ValidarEntradaScanner.java",
          codigo: `import java.util.Scanner;

public class U05_ValidarEntradaScanner {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int edad;

        System.out.print("Edad (entero): ");

        if (!teclado.hasNextInt()) {
            System.out.println("Dato no valido");
            return;
        }

        edad = teclado.nextInt();
        if (edad < 0 || edad > 120) {
            System.out.println("Fuera de rango");
        } else {
            System.out.println("Edad leida: " + edad);
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 Numeros1A10",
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
          titulo: "E02 Pares2A20",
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
          titulo: "E03 CuentaAtras",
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
          titulo: "E04 Suma1A100",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Usa un while para sumar los numeros del 1 al 100 y muestra Suma: con el resultado.",
          solucion: `public class E04_Suma1A100_Resuelto {
    public static void main(String[] args) {
        int numero = 1;
        int suma = 0;
        while (numero <= 100) {
            suma += numero;
            numero++;
        }
        System.out.println("Suma: " + suma);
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
      resumen: "entender que es un metodo, por que sirve y como se declara y se llama.",
      lecturaMin: 21,
      bloques: [
        {
          kind: "h3",
          texto: "U01 MetodosIntro",
        },
        {
          kind: "p",
          texto: "entender que es un metodo, por que sirve y como se declara y se llama.",
        },
        {
          kind: "p",
          texto: "modificador - en este curso usamos public static para llamar desde main.",
        },
        {
          kind: "p",
          texto: "tipo de retorno - void si no devuelve nada, o int, double, String, etc.",
        },
        {
          kind: "p",
          texto: "nombre - en camelCase, descriptivo (calcularMedia, mostrarMenu).",
        },
        {
          kind: "code",
          archivo: "U01_MetodosIntro.java",
          codigo: `public class U01_MetodosIntro {

    public static void mostrarBienvenida() {
        System.out.println("Bienvenido al programa");
    }

    public static int sumar(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int resultado;
        mostrarBienvenida();
        resultado = sumar(3, 5);
        System.out.println("3 + 5 = " + resultado);
        System.out.println("10 + 2 = " + sumar(10, 2));
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 MetodosVoidIntro",
        },
        {
          kind: "p",
          texto: "crear metodos que ejecutan una accion pero no devuelven ningun valor.",
        },
        {
          kind: "p",
          texto: "Sin parametros - mostrarMensaje() no necesita datos externos.",
        },
        {
          kind: "p",
          texto: "Con parametros - saludar(String nombre) recibe el nombre para personalizar el saludo.",
        },
        {
          kind: "p",
          texto: "Sin return - el metodo termina al llegar a la ultima linea o con return; vacio (salida anticipada).",
        },
        {
          kind: "code",
          archivo: "U02_MetodosVoidIntro.java",
          codigo: `public class U02_MetodosVoidIntro {

    public static void mostrarMensaje() {
        System.out.println("Hola desde un metodo void");
    }

    public static void saludar(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static void mostrarSeparador() {
        System.out.println("--------------------");
    }

    public static void main(String[] args) {
        mostrarSeparador();
        mostrarMensaje();
        saludar("Ana");
        saludar("Luis");
        mostrarSeparador();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U03 MetodosReturnIntro",
        },
        {
          kind: "p",
          texto: "escribir metodos que calculan un resultado y lo devuelven al codigo que los llama.",
        },
        {
          kind: "p",
          texto: "int - numeros enteros (sumar, contarDigitos).",
        },
        {
          kind: "p",
          texto: "double - numeros decimales (calcularAreaCirculo).",
        },
        {
          kind: "p",
          texto: "String - cadenas de texto (obtenerMensaje).",
        },
        {
          kind: "code",
          archivo: "U03_MetodosReturnIntro.java",
          codigo: `public class U03_MetodosReturnIntro {

    public static int sumar(int a, int b) {
        return a + b;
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

    public static void main(String[] args) {
        int suma;
        double area;
        String mensaje;
        boolean par;
        suma = sumar(7, 5);
        area = calcularAreaCirculo(3);
        mensaje = obtenerMensaje("Programacion");
        par = esPar(14);
        System.out.println("Suma: " + suma);
        System.out.println("Area: " + area);
        System.out.println(mensaje);
        System.out.println("Es par: " + par);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U04 MetodosParametrosIntro",
        },
        {
          kind: "p",
          texto: "pasar datos a un metodo para que trabaje con informacion distinta en cada llamada.",
        },
        {
          kind: "p",
          texto: "Los parametros son variables locales que reciben valores al invocar el metodo.\r\nEn la declaracion se indica el tipo y el nombre; en la llamada se envian los valores (argumentos).",
        },
        {
          kind: "p",
          texto: "Paso por valor: en Java los tipos primitivos (int, double, boolean…)\r\nse copian al metodo. Si cambias el parametro dentro del metodo, la variable original en main\r\nno se modifica.",
        },
        {
          kind: "p",
          texto: "Orden de los parametros: deben coincidir en tipo y posicion al llamar al metodo.\r\nsaludar(\"Ana\", 20) solo es valido si el metodo espera (String, int) en ese orden.",
        },
        {
          kind: "code",
          archivo: "U04_MetodosParametrosIntro.java",
          codigo: `public class U04_MetodosParametrosIntro {

    public static double calcularMedia(double notaUno, double notaDos, double notaTres) {
        double suma;
        double media;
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
          texto: "U05 MetodosEstructurasIntro",
        },
        {
          kind: "p",
          texto: "combinar metodos con condicionales y bucles para resolver problemas mas completos.",
        },
        {
          kind: "p",
          texto: "if / else - devolver distintos resultados segun una condicion.",
        },
        {
          kind: "p",
          texto: "for / while / do-while - repetir calculos (sumar 1..n, tablas, contadores).",
        },
        {
          kind: "p",
          texto: "switch - elegir un resultado entre varias opciones fijas (dia de la semana, menu).",
        },
        {
          kind: "code",
          archivo: "U05_MetodosEstructurasIntro.java",
          codigo: `public class U05_MetodosEstructurasIntro {

    public static String calificarNota(double nota) {
        if (nota >= 5) {
            return "Aprobado";
        }
        return "Suspenso";
    }

    public static int sumarDelUnoAlN(int limite) {
        int suma;
        int indice;
        suma = 0;
        for (indice = 1; indice <= limite; indice++) {
            suma += indice;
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
        int indice;
        paridad = (numero % 2 == 0) ? "par" : "impar";
        suma = 0;
        for (indice = 1; indice <= numero; indice++) {
            suma += indice;
        }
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
          texto: "U06 MetodosSobrecargaIntro",
        },
        {
          kind: "p",
          texto: "definir varios metodos con el mismo nombre pero distintos parametros.",
        },
        {
          kind: "p",
          texto: "Java distingue las versiones por la firma: numero y tipo de parametros.\r\nEl tipo de retorno por si solo no basta para sobrecargar.",
        },
        {
          kind: "p",
          texto: "Cuando usar sobrecarga: la misma operacion con distintos tipos o cantidades de datos\r\n(imprimir, calcular, formatear) sin inventar nombres distintos\r\n(maximoEntero, maximoDecimal).",
        },
        {
          kind: "code",
          archivo: "U06_MetodosSobrecargaIntro.java",
          codigo: `public class U06_MetodosSobrecargaIntro {

    public static int maximo(int a, int b) {
        return a >= b ? a : b;
    }

    public static double maximo(double a, double b) {
        return a >= b ? a : b;
    }

    public static int maximo(int a, int b, int c) {
        int mayor;
        mayor = maximo(a, b);
        return maximo(mayor, c);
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
          texto: "U07 MetodosComparacionIntro",
        },
        {
          kind: "p",
          texto: "repasar que tipo de metodo usar segun el problema y como organizar el codigo.",
        },
        {
          kind: "p",
          texto: "void sin parametros - accion fija (mostrarMenu, mostrarCreditos).",
        },
        {
          kind: "p",
          texto: "void con parametros - accion que depende de datos (saludar(nombre)).",
        },
        {
          kind: "p",
          texto: "con return - calculo o consulta que devuelve un valor para usarlo despues.",
        },
        {
          kind: "code",
          archivo: "U07_MetodosComparacionIntro.java",
          codigo: `public class U07_MetodosComparacionIntro {

    private U07_MetodosComparacionIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 VoidSinParametros",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea el metodo void mostrarMensaje, sin parametros, que imprima Hola desde la funcion. Llamalo desde main.",
          solucion: `public class E01_VoidSinParametros_Resuelto {
    public static void mostrarMensaje() {
        System.out.println("Hola desde la funcion");
    }

    public static void main(String[] args) {
        mostrarMensaje();
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E02 VoidConParametros",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea el metodo void saludar, que recibe un String nombre e imprime Hola, y el nombre. Llamalo desde main con Agustin.",
          solucion: `public class E02_VoidConParametros_Resuelto {
    public static void saludar(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static void main(String[] args) {
        saludar("Agustin");
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E03 RetornaInt",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea el metodo int sumar, con dos int, que devuelva la suma. En main suma 7 y 5 e imprime Suma: con el resultado.",
          solucion: `public class E03_RetornaInt_Resuelto {
    public static int sumar(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int resultado = sumar(7, 5);
        System.out.println("Suma: " + resultado);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E04 RetornaDouble",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea el metodo double calcularAreaCirculo, que recibe el radio y devuelve el area. En main usa radio 3 e imprime Area: con el resultado.",
          solucion: `public class E04_RetornaDouble_Resuelto {
    public static double calcularAreaCirculo(double radio) {
        return Math.PI * radio * radio;
    }

    public static void main(String[] args) {
        double area = calcularAreaCirculo(3);
        System.out.println("Area: " + area);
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
      resumen: "consolidar bucles y condicionales combinados antes de examen o practica final de EV1.",
      lecturaMin: 24,
      bloques: [
        {
          kind: "h3",
          texto: "U01 RepasoMixtoIntro",
        },
        {
          kind: "p",
          texto: "consolidar bucles y condicionales combinados antes de examen o practica final de EV1.",
        },
        {
          kind: "p",
          texto: "Condicionales - if, if-else, switch (u02condicionales).",
        },
        {
          kind: "p",
          texto: "Bucles - for, while, do-while (u03bucles).",
        },
        {
          kind: "p",
          texto: "Metodos - void, return, parametros (u04metodos).",
        },
        {
          kind: "code",
          archivo: "U01_RepasoMixtoIntro.java",
          codigo: `public class U01_RepasoMixtoIntro {

    public static void main(String[] args) {
        System.out.println("=== Repaso UT2: bucles + condicionales ===");
        System.out.println("Sigue el orden U01 -> U08 en teoria/ y luego los 30 ejercicios.");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 ForConCondicionalesIntro",
        },
        {
          kind: "p",
          texto: "recorrer un rango conocido y aplicar decisiones en cada vuelta.",
        },
        {
          kind: "p",
          texto: "for + if - filtrar (solo multiplos de 3, solo vocales, solo primos).",
        },
        {
          kind: "p",
          texto: "for + if-else - clasificar cada numero (par/impar, mayor/menor que X).",
        },
        {
          kind: "p",
          texto: "for + switch - traducir un indice a etiquetas (dias, notas, estaciones).",
        },
        {
          kind: "code",
          archivo: "U02_ForConCondicionalesIntro.java",
          codigo: `public class U02_ForConCondicionalesIntro {

    public static void main(String[] args) {
        int indice;
        System.out.println("--- for + if: multiplos de 3 (1..15) ---");
        for (indice = 1; indice <= 15; indice++) {
            if (indice % 3 == 0) {
                System.out.println(indice);
            }
        }
        System.out.println("--- for + if-else: par o impar ---");
        for (indice = 1; indice <= 6; indice++) {
            if (indice % 2 == 0) {
                System.out.println(indice + " PAR");
            } else {
                System.out.println(indice + " IMPAR");
            }
        }
        System.out.println("--- for + switch: dias 1..3 ---");
        for (indice = 1; indice <= 3; indice++) {
            switch (indice) {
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
                    System.out.println("Otro dia");
            }
        }
    }
}`,
        },
        {
          kind: "h3",
          texto: "U03 WhileConCondicionalesIntro",
        },
        {
          kind: "p",
          texto: "repetir mientras se cumpla una condicion y decidir en cada paso con if o switch.",
        },
        {
          kind: "p",
          texto: "while + if-else - clasificar valores mientras avanzas un contador.",
        },
        {
          kind: "p",
          texto: "while + if - mostrar solo los que cumplen una propiedad.",
        },
        {
          kind: "p",
          texto: "while + switch - elegir accion segun codigo mientras el bucle sigue activo.",
        },
        {
          kind: "code",
          archivo: "U03_WhileConCondicionalesIntro.java",
          codigo: `public class U03_WhileConCondicionalesIntro {

    public static void main(String[] args) {
        int contador;
        System.out.println("--- while + if-else: PAR/IMPAR 1..8 ---");
        contador = 1;
        while (contador <= 8) {
            if (contador % 2 == 0) {
                System.out.println(contador + " PAR");
            } else {
                System.out.println(contador + " IMPAR");
            }
            contador++;
        }
        System.out.println("--- while + switch: operaciones 1..3 ---");
        contador = 1;
        while (contador <= 3) {
            switch (contador) {
                case 1:
                    System.out.println("Sumar");
                    break;
                case 2:
                    System.out.println("Restar");
                    break;
                case 3:
                    System.out.println("Salir");
                    break;
                default:
                    System.out.println("Desconocido");
            }
            contador++;
        }
    }
}`,
        },
        {
          kind: "h3",
          texto: "U04 DoWhileConCondicionalesIntro",
        },
        {
          kind: "p",
          texto: "ejecutar al menos una vez y decidir dentro del cuerpo con if o switch.",
        },
        {
          kind: "p",
          texto: "Menus - mostrar opciones y repetir hasta elegir salir.",
        },
        {
          kind: "p",
          texto: "Validacion de entrada - pedir un dato al menos una vez y repetir si no es valido.",
        },
        {
          kind: "p",
          texto: "Recuentos descendentes - procesar y luego comprobar si quedan vueltas.",
        },
        {
          kind: "code",
          archivo: "U04_DoWhileConCondicionalesIntro.java",
          codigo: `public class U04_DoWhileConCondicionalesIntro {

    public static void main(String[] args) {
        int numero;
        System.out.println("--- do-while + if: cuenta atras 10..1, solo > 5 ---");
        numero = 10;
        do {
            if (numero > 5) {
                System.out.println(numero);
            }
            numero--;
        } while (numero >= 1);
        System.out.println("--- do-while + switch: simular menu 1..3 ---");
        numero = 1;
        do {
            switch (numero) {
                case 1:
                    System.out.println("Alta");
                    break;
                case 2:
                    System.out.println("Consulta");
                    break;
                case 3:
                    System.out.println("Salir");
                    break;
                default:
                    System.out.println("Opcion invalida");
            }
            numero++;
        } while (numero <= 3);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U05 AcumuladoresYContadoresIntro",
        },
        {
          kind: "p",
          texto: "no solo imprimir en cada vuelta, sino llevar estadisticas del recorrido.",
        },
        {
          kind: "p",
          texto: "Contador - variable que aumenta cuando ocurre algo (if (esPar) contadorPares++;).",
        },
        {
          kind: "p",
          texto: "Acumulador - variable que suma valores (acumulado += indice).",
        },
        {
          kind: "p",
          texto: "Maximo / minimo - comparar en cada vuelta con if y guardar el mejor valor.",
        },
        {
          kind: "code",
          archivo: "U05_AcumuladoresYContadoresIntro.java",
          codigo: `public class U05_AcumuladoresYContadoresIntro {

    public static void main(String[] args) {
        int indice;
        int limite;
        int contadorPares;
        int acumuladoPares;
        int maximo;
        limite = 20;
        contadorPares = 0;
        acumuladoPares = 0;
        maximo = 0;
        for (indice = 1; indice <= limite; indice++) {
            if (indice % 2 == 0) {
                contadorPares++;
                acumuladoPares += indice;
                if (indice > maximo) {
                    maximo = indice;
                }
            }
        }
        System.out.println("Pares encontrados: " + contadorPares);
        System.out.println("Suma de pares: " + acumuladoPares);
        System.out.println("Par maximo: " + maximo);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U06 BreakYContinueIntro",
        },
        {
          kind: "p",
          texto: "controlar el flujo dentro de bucles anidados o con condicionales.",
        },
        {
          kind: "p",
          texto: "break - sale del bucle mas interno inmediatamente (ej. primo encontrado un divisor).",
        },
        {
          kind: "p",
          texto: "continue - salta al siguiente ciclo sin ejecutar el resto del cuerpo.",
        },
        {
          kind: "p",
          texto: "Ejemplo clasico (primos): bucle externo recorre candidatos; bucle interno busca divisores.\r\nSi encuentra uno, break evita comprobar mas divisores.",
        },
        {
          kind: "code",
          archivo: "U06_BreakYContinueIntro.java",
          codigo: `public class U06_BreakYContinueIntro {

    public static void main(String[] args) {
        int candidato;
        int divisor;
        int limite;
        boolean esPrimo;
        limite = 30;
        System.out.println("--- Primos hasta " + limite + " (break) ---");
        for (candidato = 2; candidato <= limite; candidato++) {
            esPrimo = true;
            for (divisor = 2; divisor * divisor <= candidato; divisor++) {
                if (candidato % divisor == 0) {
                    esPrimo = false;
                    break;
                }
            }
            if (esPrimo) {
                System.out.println(candidato);
            }
        }
        System.out.println("--- Multiplos de 3 sin el 15 (continue) ---");
        for (candidato = 1; candidato <= 20; candidato++) {
            if (candidato % 3 != 0) {
                continue;
            }
            if (candidato == 15) {
                continue;
            }
            System.out.println(candidato);
        }
    }
}`,
        },
        {
          kind: "h3",
          texto: "U07 MenusConTecladoIntro",
        },
        {
          kind: "p",
          texto: "construir un menu que se repite hasta que el usuario elige salir.",
        },
        {
          kind: "p",
          texto: "Declarar Scanner teclado y variables al inicio del main.",
        },
        {
          kind: "p",
          texto: "do-while con condicion opcion != 0 (o similar).",
        },
        {
          kind: "p",
          texto: "Mostrar opciones, leer opcion, switch para cada caso.",
        },
        {
          kind: "code",
          archivo: "U07_MenusConTecladoIntro.java",
          codigo: `import java.util.Scanner;

public class U07_MenusConTecladoIntro {

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcion;
        do {
            System.out.println();
            System.out.println("1. Ver saludo");
            System.out.println("2. Ver fecha ficticia");
            System.out.println("0. Salir");
            System.out.print("Opcion: ");
            opcion = teclado.nextInt();
            switch (opcion) {
                case 1:
                    System.out.println("Hola desde el menu de repaso");
                    break;
                case 2:
                    System.out.println("Hoy practicas bucles + condicionales");
                    break;
                case 0:
                    System.out.println("Hasta luego");
                    break;
                default:
                    System.out.println("Opcion no valida");
            }
        } while (opcion != 0);
        teclado.close();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U08 MatrizCombinacionesIntro",
        },
        {
          kind: "p",
          texto: "saber que patron practicar segun el enunciado del examen.",
        },
        {
          kind: "p",
          texto: "Rango fijo 1..N o recorrer array ? for.",
        },
        {
          kind: "p",
          texto: "Condicion que puede no ejecutarse nunca ? while.",
        },
        {
          kind: "p",
          texto: "Menu o validar entrada al menos una vez ? do-while.",
        },
        {
          kind: "code",
          archivo: "U08_MatrizCombinacionesIntro.java",
          codigo: `public class U08_MatrizCombinacionesIntro {

    private U08_MatrizCombinacionesIntro() {
    }
}`,
        },
        {
          kind: "h3",
          texto: "U09 EstrategiaRepasoIntro",
        },
        {
          kind: "p",
          texto: "abordar los 30 ejercicios y los problemas de examen con metodo, no a ciegas.",
        },
        {
          kind: "p",
          texto: "Identifica el bucle (for / while / do-while).",
        },
        {
          kind: "p",
          texto: "Identifica la condicional (if / if-else / switch).",
        },
        {
          kind: "p",
          texto: "Detecta si necesitas contador, acumulador o menu ().",
        },
        {
          kind: "code",
          archivo: "U09_EstrategiaRepasoIntro.java",
          codigo: `public class U09_EstrategiaRepasoIntro {

    private U09_EstrategiaRepasoIntro() {
    }
}`,
        },
        {
          kind: "h3",
          texto: "U10 RepasoIntro",
        },
        {
          kind: "p",
          texto: "repaso rapido UT2 con menu canonico\r\n(boolean continuar + do-while + switch).",
        },
        {
          kind: "p",
          texto: "SOLUCION: un metodo por tema (tarifas, String/case, parking, switch,\r\ntres bucles, break/continue, Scanner, printf, digitos, metodos, arrays).\r\nSalir pone continuar = false.",
        },
        {
          kind: "code",
          archivo: "U10_RepasoIntro.java",
          codigo: `import java.util.Arrays;
import java.util.Scanner;

public class U10_RepasoIntro {

    public static void main(String[] args) {
        /* --- Variables al principio del metodo --- */
        Scanner teclado = new Scanner(System.in);
        boolean continuar;
        int opcion;
        continuar = true;

        do {
            System.out.println(""
                    + "\\n¡Opciones del menu!\\n"
                    + "[1] - If/else y tarifas cine (T1).\\n"
                    + "[2] - String: equals, ignoreCase, upper/lower.\\n"
                    + "[3] - Parking en centimos (T1).\\n"
                    + "[4] - Switch y bisiesto (T2).\\n"
                    + "[5] - Tres bucles: while, do-while, for.\\n"
                    + "[6] - Break y continue.\\n"
                    + "[7] - Validar Scanner (T3).\\n"
                    + "[8] - Printf y duracion (T3).\\n"
                    + "[9] - Digitos con while (T4).\\n"
                    + "[10] - Metodos: void, return, parametros.\\n"
                    + "[11] - Arrays heladas (T7).\\n"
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
                    repasoIfElseYTarifas();
                    break;
                case 2:
                    repasoStringEqualsYCase();
                    break;
                case 3:
                    repasoParkingCentimos();
                    break;
                case 4:
                    repasoSwitchYBisiesto();
                    break;
                case 5:
                    repasoTresBucles();
                    break;
                case 6:
                    repasoBreakContinue();
                    break;
                case 7:
                    repasoValidarScanner(teclado);
                    break;
                case 8:
                    repasoPrintfYDuracion();
                    break;
                case 9:
                    repasoDigitosWhile();
                    break;
                case 10:
                    repasoMetodosFirma();
                    break;
                case 11:
                    repasoArraysHeladas();
                    break;
                case 0:
                    System.out.println("Listo. Suerte en el examen.");
                    continuar = false;
                    break;
                default:
                    System.out.println("Opcion no valida.");
                    break;
            }
        } while (continuar);

        teclado.close();
    }

    /**
     * T1: if/else con rangos de edad (sin String todavia).
     */
    public static void repasoIfElseYTarifas() {
        int edad;
        int precio;

        System.out.println("--- 1. If/else tarifas ---");
        edad = 20;
        if (edad < 0 || edad > 120) {
            precio = -1;
        } else if (edad < 4) {
            precio = 0;
        } else if (edad <= 13) {
            precio = 5;
        } else if (edad >= 65) {
            precio = 4;
        } else {
            precio = 8;
        }
        System.out.println("Edad " + edad + " sin carne -> " + precio);
        System.out.println("TRUCO: ordena de lo mas concreto a lo general.");
        System.out.println("TRUCO: mayores con >= 65 (no solo > 65).");
    }

    /**
     * U2A1 / T1: == vs equals / equalsIgnoreCase; toUpperCase / toLowerCase.
     */
    public static void repasoStringEqualsYCase() {
        String literal;
        String leido;
        String minusculas;
        String mayusculas;

        System.out.println("--- 2. String equals y case ---");
        literal = "XOVE";
        leido = new String("XOVE");
        minusculas = literal.toLowerCase();
        mayusculas = "xove".toUpperCase();

        System.out.println("literal == leido -> " + (literal == leido));
        System.out.println("literal.equals(leido) -> " + literal.equals(leido));
        System.out.println("equalsIgnoreCase(\\"xove\\") -> "
                + literal.equalsIgnoreCase("xove"));
        System.out.println("toLowerCase -> " + minusculas);
        System.out.println("toUpperCase(\\"xove\\") -> " + mayusculas);
        System.out.println("TRUCO: Scanner crea objeto nuevo -> no uses ==.");
        System.out.println("TRUCO: carnés -> equalsIgnoreCase, o upper/lower + equals.");
    }

    /**
     * T1: parkingFee en centimos.
     */
    public static void repasoParkingCentimos() {
        int minutos;
        boolean residente;
        int fee;
        int extraHours;

        System.out.println("--- 3. Parking centimos ---");
        minutos = 61;
        residente = false;

        if (minutos < 0 || minutos > 1440) {
            fee = -1;
        } else if (minutos <= 15) {
            fee = 0;
        } else if (minutos <= 60) {
            fee = 150;
        } else {
            extraHours = (minutos - 60 + 59) / 60;
            fee = 150 + 100 * extraHours;
        }
        if (fee > 1200) {
            fee = 1200;
        }
        if (residente && fee >= 0) {
            fee = fee / 2;
        }

        System.out.println("61 min no residente -> " + fee + " (250).");
        System.out.println("TRUCO: (min - 60 + 59) / 60 redondea horas arriba.");
        System.out.println("TRUCO: tope 1200 ANTES de la mitad del residente.");
    }

    /**
     * T2: switch clasico vs expresion; bisiesto.
     */
    public static void repasoSwitchYBisiesto() {
        int mes;
        int anio;
        int diasClasico;
        int diasExpresion;
        boolean bisiesto;

        System.out.println("--- 4. Switch y bisiesto ---");
        mes = 2;
        anio = 2024;
        bisiesto = anio % 4 == 0 && (anio % 100 != 0 || anio % 400 == 0);

        diasClasico = 0;
        switch (mes) {
            case 2:
                if (bisiesto) {
                    diasClasico = 29;
                } else {
                    diasClasico = 28;
                }
                break;
            case 4:
            case 6:
            case 9:
            case 11:
                diasClasico = 30;
                break;
            default:
                diasClasico = 31;
        }

        diasExpresion = switch (mes) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> bisiesto ? 29 : 28;
            default -> -1;
        };

        System.out.println("Clasico feb/" + anio + " -> " + diasClasico);
        System.out.println("Expresion feb/" + anio + " -> " + diasExpresion);
        System.out.println("TRUCO clasico: sin break caes al case siguiente.");
        System.out.println("TRUCO expresion: default -> -1 si el mes no vale.");
    }

    /**
     * U2A4 / U2A5: while, do-while y for.
     */
    public static void repasoTresBucles() {
        int posicion;
        int n;

        System.out.println("--- 5. Tres bucles ---");

        System.out.print("while (0..2): ");
        posicion = 0;
        while (posicion < 3) {
            System.out.print(posicion + " ");
            posicion++;
        }
        System.out.println("| TRUCO: 0 veces si la condicion ya es falsa.");

        System.out.print("do-while (menu): ");
        n = 0;
        do {
            System.out.print("vuelta ");
            n++;
        } while (n < 1);
        System.out.println("| TRUCO: siempre 1 vez; ideal para menus.");

        System.out.print("for (indice): ");
        for (posicion = 0; posicion < 3; posicion++) {
            System.out.print(posicion + " ");
        }
        System.out.println("| TRUCO: init + condicion + paso en una linea.");
    }

    /**
     * U2A5: break vs continue.
     */
    public static void repasoBreakContinue() {
        int posicion;

        System.out.println("--- 6. Break y continue ---");
        System.out.print("continue (salta el 2): ");
        for (posicion = 0; posicion < 5; posicion++) {
            if (posicion == 2) {
                continue;
            }
            System.out.print(posicion + " ");
        }
        System.out.println();

        System.out.print("break (para en el 2): ");
        for (posicion = 0; posicion < 5; posicion++) {
            if (posicion == 2) {
                break;
            }
            System.out.print(posicion + " ");
        }
        System.out.println();
        System.out.println("TRUCO: continue = saltar esta vuelta; break = salir del bucle.");
    }

    /**
     * T3: hasNext* y nextLine tras numero.
     */
    public static void repasoValidarScanner(Scanner teclado) {
        int numero;
        String texto;

        System.out.println("--- 7. Validar Scanner ---");
        System.out.println("TRUCO: if (!hasNextInt()) { mensaje; return; }");
        System.out.print("Escribe un entero de prueba: ");
        if (!teclado.hasNextInt()) {
            System.out.println("No era un entero (asi evitas la excepcion).");
            teclado.next();
            return;
        }
        numero = teclado.nextInt();
        teclado.nextLine();
        System.out.print("Ahora una linea de texto: ");
        texto = teclado.nextLine();
        System.out.println("Leido: " + numero + " | \\"" + texto + "\\"");
        System.out.println("TRUCO: tras nextInt() haz nextLine() antes del destino.");
    }

    /**
     * T3: printf y durationText.
     */
    public static void repasoPrintfYDuracion() {
        int minutos;
        String texto;

        System.out.println("--- 8. Printf y duracion ---");
        minutos = 125;
        texto = String.format("%d h %02d min", minutos / 60, minutos % 60);
        System.out.println(minutos + " -> " + texto);
        System.out.printf("printf demo: %s vale %d%n", "edad", 20);
        System.out.println("TRUCO: %02d pone cero (05); %d no.");
        System.out.println("TRUCO: %n = salto de linea portable.");
    }

    /**
     * T4: digitos con % 10 y / 10.
     */
    public static void repasoDigitosWhile() {
        long codigo;
        long resto;
        int suma;
        int posicion;
        int digito;

        System.out.println("--- 9. Digitos con while ---");
        codigo = 185L;
        suma = 0;
        posicion = 0;
        resto = codigo;
        while (resto > 0) {
            digito = (int) (resto % 10);
            if (posicion % 2 == 0) {
                suma = suma + digito * 2;
            } else {
                suma = suma + digito;
            }
            System.out.println("  pos " + posicion + " digito " + digito);
            resto = resto / 10;
            posicion++;
        }
        System.out.println("Suma=" + suma + " multiplo de 10? " + (suma % 10 == 0));
        System.out.println("TRUCO: % 10 ultimo digito; / 10 lo quita.");
    }

    /**
     * Metodos: void vs return y parametros.
     */
    public static void repasoMetodosFirma() {
        int resultado;

        System.out.println("--- 10. Metodos ---");
        System.out.println("void -> hace algo (imprimir); no devuelve valor.");
        System.out.println("int/boolean/String -> return valor; lo guardas o usas.");
        mostrarSaludo("alumna");
        resultado = duplicar(7);
        System.out.println("duplicar(7) -> " + resultado);
        System.out.println("TRUCO: parametros = datos de entrada; return = salida.");
    }

    /**
     * Demo void: solo imprime.
     *
     * @param nombre texto a saludar
     */
    public static void mostrarSaludo(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    /**
     * Demo return: multiplica por 2.
     *
     * @param n valor de entrada
     * @return el doble de n
     */
    public static int duplicar(int n) {
        return n * 2;
    }

    /**
     * T7: arrays, heladas, dia mas frio, calibrar.
     */
    public static void repasoArraysHeladas() {
        int[] temps;
        int desvio;
        int heladas;
        int diaFrio;
        int minimo;
        int posicion;

        System.out.println("--- 11. Arrays heladas ---");
        temps = new int[] {2, -1, 0, -3};
        desvio = 1;
        System.out.println("length -> " + temps.length);

        for (posicion = 0; posicion < temps.length; posicion++) {
            temps[posicion] = temps[posicion] - desvio;
        }
        System.out.println("Tras calibrar: " + Arrays.toString(temps));

        heladas = 0;
        for (posicion = 0; posicion < temps.length; posicion++) {
            if (temps[posicion] < 0) {
                heladas++;
            }
        }

        minimo = temps[0];
        diaFrio = 1;
        for (posicion = 1; posicion < temps.length; posicion++) {
            if (temps[posicion] < minimo) {
                minimo = temps[posicion];
                diaFrio = posicion + 1;
            }
        }

        System.out.println("Heladas (<0): " + heladas);
        System.out.println("Dia mas frio (1-based): " + diaFrio);
        System.out.println("TRUCO: for (t : temps) t -= x NO modifica el array.");
        System.out.println("TRUCO: array vacio -> comprueba length antes de [0].");
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 ForConIf",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Recorre del 1 al 30 y muestra solo multiplos de 3.",
          solucion: `public class E01_ForConIf_Resuelto {
    public static void main(String[] args) {
        for (int numero = 1; numero <= 30; numero++) {
            if (numero % 3 == 0) {
                System.out.println(numero);
            }
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E02 WhileConIfElse",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Cuenta del 1 al 20 y muestra PAR/IMPAR con if-else.",
          solucion: `public class E02_WhileConIfElse_Resuelto {
    public static void main(String[] args) {
        int numero = 1;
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
          titulo: "E03 ForConSwitch",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Recorre del 1 al 7 y muestra el dia de la semana con switch.",
          solucion: `public class E03_ForConSwitch_Resuelto {
    public static void main(String[] args) {
        for (int dia = 1; dia <= 7; dia++) {
            switch (dia) {
                case 1 -> System.out.println("Lunes");
                case 2 -> System.out.println("Martes");
                case 3 -> System.out.println("Miercoles");
                case 4 -> System.out.println("Jueves");
                case 5 -> System.out.println("Viernes");
                case 6 -> System.out.println("Sabado");
                case 7 -> System.out.println("Domingo");
                default -> System.out.println("Dia invalido");
            }
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E04 DoWhileConIf",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Cuenta del 10 al 1 y muestra solo numeros mayores que 5.",
          solucion: `public class E04_DoWhileConIf_Resuelto {
    public static void main(String[] args) {
        int n = 10;
        do {
            if (n > 5) {
                System.out.println(n);
            }
            n--;
        } while (n >= 1);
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
      resumen: "Detectar errores durante el desarrollo con assert.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 DepuracionAsercionesIntro",
        },
        {
          kind: "p",
          texto: "Detectar errores durante el desarrollo con assert.",
        },
        {
          kind: "p",
          texto: "Las aserciones solo se comprueban si el programa se ejecuta con -ea.\r\nPractica en ejercicios/pendientes y ejercicios/resueltos, el E01.",
        },
        {
          kind: "code",
          archivo: "U01_DepuracionAsercionesIntro.java",
          codigo: `public class U01_DepuracionAsercionesIntro {

    public static int dividir(int a, int b) {
        assert b != 0 : "El divisor no puede ser cero";
        return a / b;
    }

    public static void main(String[] args) {
        System.out.println(dividir(10, 2));
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 AsercionesBasicas",
          dificultad: "Medio",
          enunciado: "OBJETIVO: n vale -1. Anade una asercion que compruebe que n es positivo\r\ne imprime n = con su valor.",
          solucion: `public class E01_AsercionesBasicas_Resuelto {
    public static void main(String[] args) {
        int n = 5;
        assert n > 0 : "n debe ser positivo";
        System.out.println("n = " + n);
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
      resumen: "entender que un String no cambia de contenido tras crearse;\r\noperaciones como + o concat generan nuevos objetos.\r\nDistinguir == (misma referencia) de equals (mi",
      lecturaMin: 17,
      bloques: [
        {
          kind: "h3",
          texto: "U01 StringInmutabilidad",
        },
        {
          kind: "p",
          texto: "entender que un String no cambia de contenido tras crearse;\r\noperaciones como + o concat generan nuevos objetos.\r\nDistinguir == (misma referencia) de equals (mismo contenido) y el pool\r\nde literales de forma breve.",
        },
        {
          kind: "p",
          texto: "Siguiente bloque: . Ejercicios E01 a E11 (strings),\r\nE14_CompareTo y E12 a E13 (envolventes) en ejercicios/pendientes\r\ny ejercicios/resueltos. Practica de centro en\r\npracticas/madridiescalderonbarcacadenas/.",
        },
        {
          kind: "p",
          texto: "Siguiente bloque: . Ejercicios E01 a E11 (strings), E14_CompareTo y E12 a E13 (envolventes) en ejercicios/pendientes y ejercicios/resueltos. Practica de centro en practicas/madridiescalderonbarcacadenas/.",
        },
        {
          kind: "code",
          archivo: "U01_StringInmutabilidad.java",
          codigo: `public class U01_StringInmutabilidad {

    public static void main(String[] args) {
        String original = "Hola";
        String referenciaMisma = original;

        // concat / + no modifican original: crean otro String
        String concatenado = original.concat(" mundo");
        String conMas = original + "!";

        System.out.println("original:     " + original);
        System.out.println("concatenado:  " + concatenado);
        System.out.println("con +:        " + conMas);
        System.out.println("original intacto: " + original.equals("Hola"));

        /*
         * += reserva un String nuevo en RAM (p. ej. "Daniel" + " Masso" -> "Daniel Masso")
         * y el recolector puede liberar el literal antiguo cuando ya no hay referencias.
         */
        String nombre1 = "Daniel";
        nombre1 += " Masso";
        System.out.println("tras +=: " + nombre1);

        /*
         * concat() tambien crea un String nuevo; si no se guarda el resultado,
         * el original sigue igual (error tipico en clase).
         */
        String nombre2 = "Agustin";
        nombre2.concat(" Pina");
        System.out.println("concat sin asignar (sigue Agustin): " + nombre2);
        nombre2 = nombre2.concat(" Pina");
        System.out.println("concat asignado: " + nombre2);

        // Literales iguales suelen compartir la misma referencia (string pool)
        String literalA = "Ana";
        String literalB = "Ana";
        String conNew = new String("Ana");

        System.out.println("literalA == literalB: " + (literalA == literalB));
        System.out.println("literalA == conNew:   " + (literalA == conNew));
        System.out.println("literalA.equals(conNew): " + literalA.equals(conNew));

        // == compara referencia; equals compara contenido
        System.out.println("original == referenciaMisma: " + (original == referenciaMisma));
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 MetodosString",
        },
        {
          kind: "p",
          texto: "usar length, charAt, substring,\r\nequals / equalsIgnoreCase, compareTo / compareToIgnoreCase\r\ne indexOf (resultado de compareTo: negativo, cero o positivo segun el orden\r\nlexicografico).",
        },
        {
          kind: "p",
          texto: "Bloque anterior: . Siguiente: .\r\nPractica: E02 a E06 y E14_CompareTo en ejercicios/pendientes\r\ny ejercicios/resueltos.",
        },
        {
          kind: "p",
          texto: "Bloque anterior: . Siguiente: . Practica: E02 a E06 y E14_CompareTo en ejercicios/pendientes y ejercicios/resueltos.",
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
        String nombreCompleto = "Daniel Masso";

        System.out.println("length: " + nombreCompleto.length());
        System.out.println("charAt(0) nombre: " + nombreCompleto.charAt(0));
        System.out.println("charAt(7) apellido: " + nombreCompleto.charAt(7));

        // substring(inicio, fin): fin exclusivo
        String nombre = nombreCompleto.substring(0, 6);
        String apellido = nombreCompleto.substring(7);
        System.out.println("substring nombre: " + nombre);
        System.out.println("substring apellido: " + apellido);

        String texto = "Programacion";
        System.out.println("Programacion substring(0, 7): " + texto.substring(0, 7));
        System.out.println("Programacion substring(7):    " + texto.substring(7));

        String a = "Java";
        String b = "java";
        System.out.println("equals: " + a.equals(b));
        System.out.println("equalsIgnoreCase: " + a.equalsIgnoreCase(b));

        // compareTo: <0 si this va antes, 0 si iguales, >0 si this va despues
        String x = "casa";
        String y = "caso";
        int orden = x.compareTo(y);
        System.out.println("compareTo(\\"casa\\", \\"caso\\"): " + orden);
        if (orden < 0) {
            System.out.println("\\"casa\\" va antes que \\"caso\\"");
        } else if (orden > 0) {
            System.out.println("\\"casa\\" va despues que \\"caso\\"");
        } else {
            System.out.println("Son iguales en orden");
        }

        System.out.println("compareToIgnoreCase(\\"Java\\", \\"java\\"): "
                + a.compareToIgnoreCase(b));

        // indexOf + Scanner: partir nombre y apellido por el primer espacio
        Scanner teclado = new Scanner(System.in);
        System.out.print("Introduce tu nombre completo --> ");
        String leido = teclado.nextLine();
        int posicion = leido.indexOf(' ');
        if (posicion >= 0) {
            System.out.println("Nombre: " + leido.substring(0, posicion));
            System.out.println("Apellido: " + leido.substring(posicion + 1));
        } else {
            System.out.println("Sin espacio; cadena completa: " + leido);
        }
        teclado.close();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U03 StringBuilderIntro",
        },
        {
          kind: "p",
          texto: "ver que StringBuilder es mutable: append\r\nmodifica el mismo objeto. En bucles con muchas concatenaciones evita crear un\r\nString nuevo en cada paso (a diferencia de += con String).",
        },
        {
          kind: "p",
          texto: "Bloque anterior: . Siguiente: .\r\nPractica: E09_StringBuilder en ejercicios/pendientes y ejercicios/resueltos.",
        },
        {
          kind: "p",
          texto: "Bloque anterior: . Siguiente: . Practica: E09_StringBuilder en ejercicios/pendientes y ejercicios/resueltos.",
        },
        {
          kind: "code",
          archivo: "U03_StringBuilderIntro.java",
          codigo: `public class U03_StringBuilderIntro {

    public static void main(String[] args) {
        /*
         * StringBuilder no crea un String nuevo en cada modificacion:
         * usa un buffer mutable y al final se obtiene el texto con toString().
         */
        StringBuilder sb = new StringBuilder();
        sb.append("Hola");
        sb.append(' ');
        sb.append("mundo");
        sb.append('!');
        System.out.println("StringBuilder: " + sb.toString());

        // Contraste: += con String crea objetos intermedios en cada vuelta
        String conMas = "";
        for (int numero = 1; numero <= 5; numero++) {
            conMas += numero;
            if (numero < 5) {
                conMas += ", ";
            }
        }
        System.out.println("Con += (String): " + conMas);

        // Preferible en bucles: un solo buffer mutable
        StringBuilder enBucle = new StringBuilder();
        enBucle.append("Numeros: ");
        for (int numero = 1; numero <= 5; numero++) {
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
          texto: "U04 EnvolventesIntro",
        },
        {
          kind: "p",
          texto: "usar la libreria estandar de Java para convertir texto a numeros\n(Integer.parseInt, Double.parseDouble), limpiar entrada (trim,\nreemplazo de coma), autoboxing basico y comparacion con equals frente a ==.",
        },
        {
          kind: "p",
          texto: "Los tipos envolventes ya se nombraron en UT1; aqui se aplican junto a cadenas.\nBloques de String: , ,\n. Ejercicios E12 y E13 en ejercicios/pendientes y\nejercicios/resueltos.",
        },
        {
          kind: "code",
          archivo: "U04_EnvolventesIntro.java",
          codigo: `import java.util.Scanner;

public class U04_EnvolventesIntro {

    public static void main(String[] args) {
        String textoEntero = "42";
        String textoDecimal = "3.14";

        int entero = Integer.parseInt(textoEntero);
        double decimal = Double.parseDouble(textoDecimal);

        Integer envolvente = entero;
        Integer otro = Integer.valueOf("42");

        System.out.println("Entero: " + entero);
        System.out.println("Decimal: " + decimal);
        System.out.println("Autoboxing: " + envolvente);
        System.out.println("valueOf: " + otro);
        System.out.println("equals: " + envolvente.equals(otro));
        System.out.println("== (referencias distintas): " + (envolvente == otro));

        // Entrada por teclado: validar/limpiar antes de parsear
        Scanner teclado = new Scanner(System.in);
        System.out.print("Introduce un numero (usa . o ,) --> ");
        String cadena = teclado.nextLine();
        cadena = cadena.replace(',', '.').trim();
        double leido = Double.parseDouble(cadena);
        int parteEntera = (int) leido;
        System.out.println("Double.parseDouble: " + leido);
        System.out.println("Casteo a int: " + parteEntera);
        teclado.close();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U05 CompararStringsEquals",
        },
        {
          kind: "p",
          texto: "entender por que == no sirve para comparar el\ncontenido de dos String y usar equals /\nequalsIgnoreCase.",
        },
        {
          kind: "p",
          texto: "Relacionado con la practica Galicia tarifas (U2T1) y con E12 ejercicio 1.",
        },
        {
          kind: "code",
          archivo: "U05_CompararStringsEquals.java",
          codigo: `public class U05_CompararStringsEquals {

    public static void main(String[] args) {
        String literal;
        String desdeTeclado;
        String otroLiteral;

        literal = "XOVE";
        otroLiteral = "XOVE";
        /*
         * MAL para contenido: == pregunta si son EL MISMO objeto en memoria.
         * Dos literales iguales a veces comparten objeto (pool), y parece que
         * funciona... hasta que el texto viene del Scanner.
         */
        System.out.println("literal == otroLiteral -> " + (literal == otroLiteral));

        /*
         * Simulamos un texto "leido": new String crea otro objeto.
         */
        desdeTeclado = new String("XOVE");
        System.out.println("literal == desdeTeclado -> " + (literal == desdeTeclado));
        System.out.println("literal.equals(desdeTeclado) -> " + literal.equals(desdeTeclado));
        System.out.println("equalsIgnoreCase(\\"xove\\") -> "
                + literal.equalsIgnoreCase("xove"));
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 CrearYConcatenarStrings",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea dos String, Juan y Perez, concatenalos con un espacio y muestra Nombre completo: y Hola, con el resultado.",
          solucion: `public class E01_CrearYConcatenarStrings_Resuelto {
    public static void main(String[] args) {
        String nombre = "Juan";
        String apellido = "Perez";
        String nombreCompleto = nombre + " " + apellido;
        System.out.println("Nombre completo: " + nombreCompleto);
        System.out.println("Hola, " + nombre + " " + apellido);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E02 LongitudString",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea el String Programacion en Java y muestra su longitud con length().",
          solucion: `public class E02_LongitudString_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion en Java";
        int longitud = texto.length();
        System.out.println("El texto \\"" + texto + "\\" tiene " + longitud + " caracteres");
        System.out.println("Longitud: " + texto.length());
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E03 CompararStrings",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Compara Hola con Hola y Hola con Adios usando equals. Imprime si son iguales.",
          solucion: `public class E03_CompararStrings_Resuelto {
    public static void main(String[] args) {
        String texto1 = "Hola";
        String texto2 = "Hola";
        String texto3 = "Adios";
        boolean sonIguales1 = texto1.equals(texto2);
        boolean sonIguales2 = texto1.equals(texto3);
        System.out.println("¿'" + texto1 + "' es igual a '" + texto2 + "'? " + sonIguales1);
        System.out.println("¿'" + texto1 + "' es igual a '" + texto3 + "'? " + sonIguales2);
        if (texto1.equals(texto2)) {
            System.out.println("Los textos son iguales");
        } else {
            System.out.println("Los textos son diferentes");
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E04 CharAtYSubstring",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Con el String Programacion muestra el primer caracter, el ultimo, la subcadena de 0 a 4 y el texto desde la posicion 4.",
          solucion: `public class E04_CharAtYSubstring_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion";
        char primerCaracter = texto.charAt(0);
        System.out.println("Primer caracter: " + primerCaracter);
        char ultimoCaracter = texto.charAt(texto.length() - 1);
        System.out.println("Ultimo caracter: " + ultimoCaracter);
        String subcadena = texto.substring(0, 4);
        System.out.println("Subcadena (0-4): " + subcadena);
        String desdeMedio = texto.substring(4);
        System.out.println("Desde la posicion 4 hasta el final: " + desdeMedio);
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
      resumen: "Practica en ejercicios/pendientes y ejercicios/resueltos\r\n(E01–E32). Teoria en orden: U01–U03 (base 1D), U04–U07 (copiar, sumar,\r\ninsertar, extremos), U08–U10 (",
      lecturaMin: 26,
      bloques: [
        {
          kind: "h3",
          texto: "U01 IntroduccionArrays",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/pendientes y ejercicios/resueltos\r\n(E01–E32). Teoria en orden: U01–U03 (base 1D), U04–U07 (copiar, sumar,\r\ninsertar, extremos), U08–U10 (bidimensionales, recorridos, burbuja).",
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
          archivo: "U01_IntroduccionArrays.java",
          codigo: `public class U01_IntroduccionArrays {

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
          texto: "U02 ArraysBucles",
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
          texto: "U03 ArraysLiteralesYLength",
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
        int[] notas = {10, 20, 30, 40};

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
          texto: "U04 CopiarArrays",
        },
        {
          kind: "p",
          texto: "copiar un array en otro independiente (mismo tamano y valores)\r\ny entender por que destino = origen no duplica el array.",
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
        int[] origen = {10, 20, 30, 40};
        int[] malCopia;
        int[] buenaCopia;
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
          texto: "U05 SumarArrays",
        },
        {
          kind: "p",
          texto: "sumar dos arrays de la misma longitud posicion a posicion\r\ny guardar el resultado en un tercer array.",
        },
        {
          kind: "p",
          texto: "Practica en E10_ArraySumarArrays.",
        },
        {
          kind: "code",
          archivo: "U05_SumarArrays.java",
          codigo: `public class U05_SumarArrays {

    public static void main(String[] args) {
        int[] arrayA = {1, 2, 3, 4, 5};
        int[] arrayB = {10, 20, 30, 40, 50};
        int[] suma;
        int indice;

        /*
         * Misma longitud. En cada indice i:
         * suma[i] = arrayA[i] + arrayB[i]
         *
         * A    => [1 ][2 ][3 ][4 ][5 ]
         * B    => [10][20][30][40][50]
         * suma => [11][22][33][44][55]
         */
        suma = new int[arrayA.length];
        for (indice = 0; indice < arrayA.length; indice++) {
            suma[indice] = arrayA[indice] + arrayB[indice];
        }

        System.out.print("Suma A+B: ");
        for (indice = 0; indice < suma.length; indice++) {
            System.out.print(suma[indice] + " ");
        }
        System.out.println();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U06 InsertarArrayEnOtro",
        },
        {
          kind: "p",
          texto: "copiar un array pequeno dentro de uno mas grande a partir\r\nde una posicion de inicio, sin salirse y dejando el resto del destino intacto.",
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
        int[] destino = {0, 0, 0, 0, 0, 0, 0, 0};
        int[] origen = {7, 8, 9};
        int inicio = 2;
        int indice;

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
          texto: "U07 IndicesExtremos",
        },
        {
          kind: "p",
          texto: "localizar la primera posicion del minimo y la ultima del\r\nmaximo, y calcular una media saltando esas dos posiciones (estilo U2A9).",
        },
        {
          kind: "p",
          texto: "Practica en E32_ArrayPrimeraMinUltimaMax y en la practica\r\nGalicia CIFP JudgesScore (U2A9).",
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
        int[] notas = {8, 6, 9, 7, 10};
        int indiceMin;
        int indiceMax;
        int indice;
        int total;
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
          texto: "U08 ArraysBidimensionales",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, del E16 al E21.",
        },
        {
          kind: "p",
          texto: "Arrays bidimensionales: declaracion, asignacion y lectura de valores.",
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
                {0, 1, 0},
                {1, 0, 1},
                {0, 1, 0}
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
          texto: "U09 RecorridosArrays",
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

        int[] notas = {10, 20, 30, 40};

        int[][] tablero = {
                {0, 1, 0},
                {1, 0, 1},
                {0, 1, 0}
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
          texto: "U10 ArrayBurbuja",
        },
        {
          kind: "p",
          texto: "recorrer el array varias veces intercambiando pares\r\nadyacentes desordenados hasta dejarlo ascendente. Practica en\r\nejercicios/pendientes y ejercicios/resueltos, el E12\r\n(E12_ArrayOrdenarBurbuja).",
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
          texto: "U11 BuscarYContar",
        },
        {
          kind: "p",
          texto: "buscar la primera aparicion de un valor y contar cuantas\r\nveces aparece en un array (patrones de U2A8).",
        },
        {
          kind: "code",
          archivo: "U11_BuscarYContar.java",
          codigo: `public class U11_BuscarYContar {

    public static void main(String[] args) {
        int[] datos = {3, 7, 3, 9, 3, 1};
        int buscado;
        int primera;
        int cuenta;
        int posicion;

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
          kind: "ejercicio",
          titulo: "E01 ArrayUnidimensional",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea un array de numeros enteros con 5 elementos, asignales valores y muestra todos los valores del array usando un bucle for int[] ejemplo = new int[] {4, 6, 5, 7, 2} Eso significa que el Array tiene 5 cajitas, una cosa es el valor dentro de las cajitas y otra la posicion que tienen las cajitas, ejemplo Valores = [4][6][5][7][2] Posiciones = [0][1][2][3][4]",
          solucion: `public class E01_ArrayUnidimensional_Resuelto {
    public static void main(String[] args) {
        // Crear array de 5 elementos
        int[] numeros = new int[5];
        
        // Asignar valores
        numeros[0] = 4;
        numeros[1] = 6;
        numeros[2] = 5;
        numeros[3] = 7;
        numeros[4] = 2;
        
        // Mostrar todos los valores usando bucle for
        System.out.println("Valores del array:");
        for (int indice = 0; indice < numeros.length; indice++) {
            System.out.println("Posicion " + indice + ": " + numeros[indice]);
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E02 ArrayConFuncion",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea un array de numeros enteros con 5 elementos y asignales valores. Crea una funcion llamada mostrarArray que reciba el array como parametro y muestre todos sus valores usando un bucle for. Llamala desde el main int[] ejemplo = new int[] {4, 6, 5, 7, 2} Eso significa que el Array tiene 5 cajitas, una cosa es el valor dentro de las cajitas y otra la posicion que tienen las cajitas, ejemplo Valores = [4][6][5][7][2] Posiciones = [0][1][2][3][4]",
          solucion: `public class E02_ArrayConFuncion_Resuelto {
    
    /**
     * Funcion que muestra todos los valores del array
     * @param array Array de enteros a mostrar
     */
    public static void mostrarArray(int[] array) {
        System.out.println("Valores del array:");
        for (int indice = 0; indice < array.length; indice++) {
            System.out.println("Posicion " + indice + ": " + array[indice]);
        }
    }
    
    public static void main(String[] args) {
        // Crear array de 5 elementos y asignar valores
        int[] numeros = {4, 6, 5, 7, 2};
        
        // Llamar a la funcion mostrarArray
        mostrarArray(numeros);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E03 ArrayConIf",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea un array de numeros enteros con 6 elementos y asignales valores. Usa un bucle for para recorrer el array y un if para mostrar solo los numeros mayores que 5 int[] ejemplo = new int[] {4, 6, 5, 7, 2} Eso significa que el Array tiene 5 cajitas, una cosa es el valor dentro de las cajitas y otra la posicion que tienen las cajitas, ejemplo Valores = [4][6][5][7][2] Posiciones = [0][1][2][3][4]",
          solucion: `public class E03_ArrayConIf_Resuelto {
    public static void main(String[] args) {
        // Crear array de 6 elementos y asignar valores
        int[] numeros = {4, 6, 5, 7, 2, 9};
        
        // Recorrer el array y mostrar solo los numeros mayores que 5
        System.out.println("Numeros mayores que 5:");
        for (int indice = 0; indice < numeros.length; indice++) {
            if (numeros[indice] > 5) {
                System.out.println("Posicion " + indice + ": " + numeros[indice]);
            }
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E04 ArraySumarElementos",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea un array de numeros enteros con 5 elementos y asignales valores. Crea una funcion llamada sumarArray que reciba el array como parametro, use un bucle for para sumar todos sus elementos y retorne el resultado. Llamala desde el main y muestra la suma int[] ejemplo = new int[] {4, 6, 5, 7, 2} Eso significa que el Array tiene 5 cajitas, una cosa es el valor dentro de las cajitas y otra la posicion que tienen las cajitas, ejemplo Valores = [4][6][5][7][2] Posiciones = [0][1][2][3][4]",
          solucion: `public class E04_ArraySumarElementos_Resuelto {
    
    /**
     * Funcion que suma todos los elementos del array
     * @param array Array de enteros a sumar
     * @return Suma de todos los elementos
     */
    public static int sumarArray(int[] array) {
        int suma = 0;
        for (int indice = 0; indice < array.length; indice++) {
            suma += array[indice];
        }
        return suma;
    }
    
    public static void main(String[] args) {
        // Crear array de 5 elementos y asignar valores
        int[] numeros = {4, 6, 5, 7, 2};
        
        // Llamar a la funcion y mostrar el resultado
        int resultado = sumarArray(numeros);
        System.out.println("La suma de todos los elementos es: " + resultado);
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
      resumen: "Practica en ejercicios/pendientes y ejercicios/resueltos, del E01 al E10.",
      lecturaMin: 23,
      bloques: [
        {
          kind: "h3",
          texto: "U01 ArrayListIntro",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/pendientes y ejercicios/resueltos, del E01 al E10.",
        },
        {
          kind: "p",
          texto: "Clase introductoria a : listas dinamicas que crecen y se reducen en ejecucion.",
        },
        {
          kind: "code",
          archivo: "U01_ArrayListIntro.java",
          codigo: `import java.util.ArrayList;

public class U01_ArrayListIntro {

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
          texto: "U02 ArrayListOperaciones",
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
          texto: "U03 ArrayListRecorridos",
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
          texto: "U04 ArrayListCoches",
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
		System.out.println("\\n--- Inventario del concesionario ---");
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
          texto: "U05 ArrayListConcesionario",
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
		System.out.println("\\n--- Stock final ---");
		for (Coche coche : stock) {
			System.out.println(coche);
		}
	}
}`,
        },
        {
          kind: "h3",
          texto: "U06 MapasIntro",
        },
        {
          kind: "p",
          texto: "Clase introductoria a los mapas (): pares clave -> valor.",
        },
        {
          kind: "code",
          archivo: "U06_MapasIntro.java",
          codigo: `import java.util.HashMap;

public class U06_MapasIntro {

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
          texto: "U07 MapasOperacionesYRecorridos",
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
		System.out.println("--- Todos los pares (entrySet) ---");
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
          texto: "U08 SetIntro",
        },
        {
          kind: "p",
          texto: "Clase introductoria a los conjuntos (): elementos unicos, sin repeticiones.",
        },
        {
          kind: "code",
          archivo: "U08_SetIntro.java",
          codigo: `import java.util.HashSet;

public class U08_SetIntro {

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
          texto: "U09 SetOperacionesYRecorridos",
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
		System.out.println("--- Recorrido for-each ---");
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
          texto: "U10 LinkedListIntro",
        },
        {
          kind: "p",
          texto: "Clase introductoria a : lista enlazada con la misma interfaz que .",
        },
        {
          kind: "code",
          archivo: "U10_LinkedListIntro.java",
          codigo: `import java.util.LinkedList;

public class U10_LinkedListIntro {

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
		System.out.println("--- Recorrido for-each ---");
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
          texto: "U11 LinkedListOperacionesYExtremos",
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

		System.out.println("--- Cola FIFO ---");
		while (!cola.isEmpty()) {
			String atendido = cola.removeFirst();
			System.out.println("Atendiendo: " + atendido + " | Restantes: " + cola);
		}
	}
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E01 ArrayListBasico",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea un ArrayList de Integer, anade 4, 6, 5, 7 y 2, y muestralos con un for usando size y get.",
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
          titulo: "E02 ArrayListConFuncion",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea un ArrayList con Java, SQL, HTML y CSS, y una funcion mostrarLista que reciba la lista y la imprima.",
          solucion: `import java.util.ArrayList;

public class E02_ArrayListConFuncion_Resuelto {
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
          titulo: "E03 ArrayListBuscarMayor",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Calcula el maximo de la lista 12, 7, 30, 4 y 18 con una funcion buscarMayor.",
          solucion: `import java.util.ArrayList;

public class E03_ArrayListBuscarMayor_Resuelto {
    public static void main(String[] args) {
        ArrayList<Integer> lista = new ArrayList<>();
        lista.add(12);
        lista.add(7);
        lista.add(30);
        lista.add(4);
        lista.add(18);

        int mayor = buscarMayor(lista);
        System.out.println("El mayor valor es: " + mayor);
    }

    public static int buscarMayor(ArrayList<Integer> lista) {
        int mayor = lista.get(0);
        for (int n : lista) {
            if (n > mayor) {
                mayor = n;
            }
        }
        return mayor;
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E04 ArrayListEliminar",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea la lista Ana, Luis, Marta y Pedro. Elimina Ana y comprueba con contains si sigue en la lista.",
          solucion: `import java.util.ArrayList;

public class E04_ArrayListEliminar_Resuelto {
    public static void main(String[] args) {
        ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Marta");
        nombres.add("Pedro");

        nombres.remove("Ana");

        System.out.println("Lista final: " + nombres);
        System.out.println("¿Contiene 'Ana'? " + nombres.contains("Ana"));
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
      resumen: "Teoria: genericos, regex y datos de intercambio (RA6).",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 GenericosRegexIntro",
        },
        {
          kind: "p",
          texto: "Teoria: genericos, regex y datos de intercambio (RA6).",
        },
        {
          kind: "code",
          archivo: "U01_GenericosRegexIntro.java",
          codigo: `public class U01_GenericosRegexIntro {

    private U01_GenericosRegexIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "GenericosRegex",
          dificultad: "Medio",
          enunciado: "Completa GenericosRegex según el enunciado del material.",
          solucion: `public class GenericosRegex_RESUELTO {
    // Resuelto: anadir implementacion didactica progresiva.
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
      resumen: "punto de entrada del subtema. Ampliar JavaDoc y demos aqui\r\no en mas clases U02_ en la misma carpeta teoria/.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 Repasout4Intro",
        },
        {
          kind: "p",
          texto: "punto de entrada del subtema. Ampliar JavaDoc y demos aqui\r\no en mas clases U02_ en la misma carpeta teoria/.",
        },
        {
          kind: "p",
          texto: "Ejercicios en ejercicios/pendientes y ejercicios/resueltos.\r\nPracticas (si aplica) en practicas/<proyecto>/.",
        },
        {
          kind: "p",
          texto: "Ejercicios en ejercicios/pendientes y ejercicios/resueltos. Practicas (si aplica) en practicas/<proyecto>/.",
        },
        {
          kind: "code",
          archivo: "U01_Repasout4Intro.java",
          codigo: `public class U01_Repasout4Intro {

    private U01_Repasout4Intro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Repaso",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (repaso): plantilla de practica guiada.\r\n\nObjetivo: repaso integrado.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Repaso_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: repaso");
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
      resumen: "distinguir la clase (plantilla con atributos) del\r\nobjeto (instancia concreta creada con new).",
      lecturaMin: 30,
      bloques: [
        {
          kind: "h3",
          texto: "U01 ClasesIntro",
        },
        {
          kind: "p",
          texto: "distinguir la clase (plantilla con atributos) del\r\nobjeto (instancia concreta creada con new).",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/01-clases/pendientes y resueltos.",
        },
        {
          kind: "p",
          texto: "class Coche { String marca; int velocidad;",
        },
        {
          kind: "p",
          texto: "Coche c = new Coche(); c.marca = \"Toyota\"; }",
        },
        {
          kind: "code",
          archivo: "U01_ClasesIntro.java",
          codigo: `public class U01_ClasesIntro {

    static class Coche {
        String marca;
        int velocidad;
    }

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
          texto: "U02 ConstructoresIntro",
        },
        {
          kind: "p",
          texto: "inicializar objetos al crearlos con un metodo especial que lleva\r\nel mismo nombre que la clase. this distingue atributos del objeto de los\r\nparametros.",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/ (constructores).",
        },
        {
          kind: "code",
          archivo: "U02_ConstructoresIntro.java",
          codigo: `public class U02_ConstructoresIntro {

    static class Libro {
        String titulo;
        String autor;

        Libro(String titulo, String autor) {
            this.titulo = titulo;
            this.autor = autor;
        }
    }

    public static void main(String[] args) {
        /*
         * this permite saber a que objeto se asignan titulo/autor
         * (libro1 vs libro2) al ejecutar el constructor.
         */
        Libro libro1 = new Libro("Don Quijote de la Mancha", "Miguel de Cervantes");
        Libro libro2 = new Libro("La granja animal", "George Orwell");

        System.out.println(
                "¡Datos del primer libro!\\n"
                        + "- Titulo: " + libro1.titulo + ".\\n"
                        + "- Autor: " + libro1.autor + ".\\n");
        System.out.println(
                "¡Datos del segundo libro!\\n"
                        + "- Titulo: " + libro2.titulo + ".\\n"
                        + "- Autor: " + libro2.autor + ".\\n");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U03 EncapsulamientoIntro",
        },
        {
          kind: "p",
          texto: "ocultar atributos con private y acceder mediante\r\nmetodos get / set, validando datos cuando haga falta.",
        },
        {
          kind: "p",
          texto: "private - solo visible dentro de la clase.",
        },
        {
          kind: "p",
          texto: "public getters/setters - interfaz controlada hacia fuera.",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/ (encapsulamiento).",
        },
        {
          kind: "code",
          archivo: "U03_EncapsulamientoIntro.java",
          codigo: `public class U03_EncapsulamientoIntro {

    static class Cuenta {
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
    }

    public static void main(String[] args) {
        Cuenta cuenta1 = new Cuenta("Daniel", 123456.99);
        Cuenta cuenta2 = new Cuenta("Agustin", 2000.56);

        /*
         * No se puede: cuenta1.titular = "...";  (private)
         * Solo getters (y setters cuando existan).
         */
        imprimirDatosCuenta(cuenta1);
        imprimirDatosCuenta(cuenta2);

        Cuenta cuenta = new Cuenta("Demo", 0);
        cuenta.setSaldo(100);
        cuenta.setSaldo(-50);
        System.out.println("Saldo tras setSaldo(-50) rechazado: " + cuenta.getSaldo());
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
          texto: "U04 EstaticoIntro",
        },
        {
          kind: "p",
          texto: "compartir un atributo entre todas las instancias de la clase\r\n(por ejemplo un contador de objetos creados) y generar IDs unicos.",
        },
        {
          kind: "code",
          archivo: "U04_EstaticoIntro.java",
          codigo: `public class U04_EstaticoIntro {

    static class Usuario {
        static int contador = 0;
        String id;

        Usuario() {
            contador++;
            this.id = "ID" + contador;
        }
    }

    public static void main(String[] args) {
        Usuario u1 = new Usuario();
        Usuario u2 = new Usuario();
        Usuario u3 = new Usuario();
        System.out.println("Usuarios creados: " + Usuario.contador);
        System.out.println(u1.id + ", " + u2.id + ", " + u3.id);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U05 InstanciasIntro",
        },
        {
          kind: "p",
          texto: "comprobar que cada objeto mantiene su propio estado: cambiar\r\nun atributo en una instancia no afecta a otra de la misma clase.",
        },
        {
          kind: "code",
          archivo: "U05_InstanciasIntro.java",
          codigo: `public class U05_InstanciasIntro {

    static class Contador {
        int valor;

        void incrementar() {
            valor++;
        }
    }

    static class Coche {
        private String marca;
        private String color;
        private int velocidadMax;

        Coche(String marca, String color, int velocidadMax) {
            this.marca = marca;
            this.color = color;
            this.velocidadMax = velocidadMax;
        }

        @Override
        public String toString() {
            return "Coche{" + marca + ", " + color + ", " + velocidadMax + " km/h}";
        }
    }

    public static void main(String[] args) {
        Contador c1 = new Contador();
        Contador c2 = new Contador();
        c1.incrementar();
        c1.incrementar();
        c2.incrementar();
        System.out.println("c1 = " + c1.valor + ", c2 = " + c2.valor);

        Coche coche1 = new Coche("Seat", "Rojo", 180);
        Coche coche2 = new Coche("Ford", "Azul", 200);
        System.out.println(coche1);
        System.out.println(coche2);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U06 MetodosIntro",
        },
        {
          kind: "p",
          texto: "definir comportamiento dentro de la clase (calcular area,\r\ntoString con @Override) y llamarlo desde el objeto.",
        },
        {
          kind: "p",
          texto: "Practica en ejercicios/ (metodos).",
        },
        {
          kind: "code",
          archivo: "U06_MetodosIntro.java",
          codigo: `public class U06_MetodosIntro {

    static class Rectangulo {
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
    }

    public static void main(String[] args) {
        Rectangulo figura1 = new Rectangulo(10, 10);
        Rectangulo figura2 = new Rectangulo(15, 20);

        System.out.println("Area figura 1 --> " + figura1.calcularArea());
        System.out.println("Area figura 2 --> " + figura2.calcularArea());
        System.out.println(figura1);
        System.out.println(figura2);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U07 EjemploObjetosJuego",
        },
        {
          kind: "p",
          texto: "crear instancias independientes de ,\r\n e  y mostrar que cada objeto guarda\r\nsus propios valores. Complementa  (clases internas simples).",
        },
        {
          kind: "code",
          archivo: "U07_EjemploObjetosJuego.java",
          codigo: `public class U07_EjemploObjetosJuego {

    public static void main(String[] args) {
        U07_Jugador jugador1 = new U07_Jugador("Diego", 19);
        jugador1.online = true;
        jugador1.saldo = 25.75;

        U07_Jugador jugador2 = new U07_Jugador("Lucia", 21);
        jugador2.online = false;
        jugador2.saldo = 8.40;

        U07_Partida partida = new U07_Partida("Bosque Sombrio", 10, true);
        U07_Inventario inventario = new U07_Inventario("Pocion", 3, 1.2);

        System.out.println("Jugador 1: " + jugador1.nombre + ", edad " + jugador1.edad
                + ", online=" + jugador1.online + ", saldo=" + jugador1.saldo);
        System.out.println("Jugador 2: " + jugador2.nombre + ", edad " + jugador2.edad
                + ", online=" + jugador2.online + ", saldo=" + jugador2.saldo);
        System.out.println("Partida: " + partida.nombreMapa + ", max " + partida.maxJugadores
                + ", clasificada=" + partida.clasificada);
        System.out.println("Inventario: " + inventario.objeto + " x" + inventario.cantidad
                + ", peso=" + inventario.pesoTotal);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U07 Inventario",
        },
        {
          kind: "p",
          texto: "tercer tipo de objeto del ejemplo de juego (junto a\r\n y ).",
        },
        {
          kind: "code",
          archivo: "U07_Inventario.java",
          codigo: `public class U07_Inventario {

    public String objeto;
    public int cantidad;
    public double pesoTotal;

    public U07_Inventario(String objeto, int cantidad, double pesoTotal) {
        this.objeto = objeto;
        this.cantidad = cantidad;
        this.pesoTotal = pesoTotal;
    }
}`,
        },
        {
          kind: "h3",
          texto: "U07 Jugador",
        },
        {
          kind: "p",
          texto: "modelar un jugador con nombre, edad, estado online y saldo.\r\nUsado desde  junto a  e\r\n.",
        },
        {
          kind: "code",
          archivo: "U07_Jugador.java",
          codigo: `public class U07_Jugador {

    /** Atributos comunes a todos los objetos de esta clase. */
    public String nombre;
    public int edad;
    public boolean online;
    public double saldo;

    public U07_Jugador(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
        this.online = false;
        this.saldo = 0.0;
    }
}`,
        },
        {
          kind: "h3",
          texto: "U07 ObjetosIntro",
        },
        {
          kind: "p",
          texto: "crear varias instancias independientes; cada objeto tiene sus\r\npropios valores de atributo.",
        },
        {
          kind: "p",
          texto: "Demo ampliada con varias clases del dominio juego:\r\n (, ,\r\n).",
        },
        {
          kind: "p",
          texto: "Demo ampliada con varias clases del dominio juego: (, , ).",
        },
        {
          kind: "code",
          archivo: "U07_ObjetosIntro.java",
          codigo: `public class U07_ObjetosIntro {

    static class Persona {
        String nombre;
        int edad;
    }

    public static void main(String[] args) {
        Persona ana = new Persona();
        ana.nombre = "Ana";
        ana.edad = 20;

        Persona luis = new Persona();
        luis.nombre = "Luis";
        luis.edad = 24;

        System.out.println(ana.nombre + ", " + ana.edad);
        System.out.println(luis.nombre + ", " + luis.edad);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U07 Partida",
        },
        {
          kind: "p",
          texto: "otra clase del mismo dominio que , para\r\nmostrar varios tipos de objetos relacionados.",
        },
        {
          kind: "code",
          archivo: "U07_Partida.java",
          codigo: `public class U07_Partida {

    public String nombreMapa;
    public int maxJugadores;
    public boolean clasificada;

    public U07_Partida(String nombreMapa, int maxJugadores, boolean clasificada) {
        this.nombreMapa = nombreMapa;
        this.maxJugadores = maxJugadores;
        this.clasificada = clasificada;
    }
}`,
        },
        {
          kind: "h3",
          texto: "U08 PooBasicaIntro",
        },
        {
          kind: "p",
          texto: "pasar de programacion estructurada a clases y objetos.\r\nOrden sugerido de los bloques *Intro en teoria/:",
        },
        {
          kind: "p",
          texto: "Practica multi-clase: practicas/internoconcesionario/.",
        },
        {
          kind: "code",
          archivo: "U08_PooBasicaIntro.java",
          codigo: `public class U08_PooBasicaIntro {

    public static void main(String[] args) {
        System.out.println("POO basica - lee cada *Intro en teoria/");
        System.out.println("Orden: clases -> constructores -> encapsulamiento -> estatico");
        System.out.println("       -> instancias -> metodos -> objetos/juego -> repaso Moto");
        System.out.println("Practica: internoconcesionario");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U09 RepasoMoto",
        },
        {
          kind: "p",
          texto: "reunir constructor, getters/setters, toString y un metodo\r\nde comportamiento (). Driver: .",
        },
        {
          kind: "code",
          archivo: "U09_RepasoMoto.java",
          codigo: `public class U09_RepasoMoto {

    private String matricula;
    private String marca;
    private String titular;
    private int velocidadMax;
    private boolean itv;

    public U09_RepasoMoto(String matricula, String marca, String titular, int velocidadMax) {
        this.matricula = matricula;
        this.marca = marca;
        this.titular = titular;
        this.velocidadMax = velocidadMax;
        this.itv = true;
    }

    public String getMatricula() {
        return matricula;
    }

    public String getMarca() {
        return marca;
    }

    public String getTitular() {
        return titular;
    }

    public int getVelocidadMax() {
        return velocidadMax;
    }

    public boolean isItv() {
        return itv;
    }

    public void setTitular(String titular) {
        this.titular = titular;
    }

    public void hacerRuido() {
        System.out.println("¡Runnnnnn! ¡Runnnnn!");
    }

    @Override
    public String toString() {
        return "¡Datos de la moto!\\n"
                + "- Titular: " + this.titular + "\\n"
                + "- Matricula: " + this.matricula + "\\n"
                + "- Marca: " + this.marca + "\\n"
                + "- Velocidad Maxima: " + this.velocidadMax + "\\n"
                + "- ITV: " + this.itv + "\\n";
    }
}`,
        },
        {
          kind: "h3",
          texto: "U09 RepasoMotoDemo",
        },
        {
          kind: "p",
          texto: "crear dos motos, imprimir toString y llamar a\r\n.",
        },
        {
          kind: "code",
          archivo: "U09_RepasoMotoDemo.java",
          codigo: `public class U09_RepasoMotoDemo {

    public static void main(String[] args) {
        U09_RepasoMoto moto001 = new U09_RepasoMoto("ABC123", "Kawazaki", "Daniel", 180);
        U09_RepasoMoto moto002 = new U09_RepasoMoto("DF5432", "Yamaha", "Agustin", 120);

        System.out.println(moto001);
        System.out.println(moto002);

        moto001.hacerRuido();
        moto002.hacerRuido();
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 ClaseYObjeto",
          dificultad: "Medio",
          enunciado: "Ejercicio POO Basico - Clases\r\nDefine una clase Coche con atributos marca y velocidad.\r\nCrea un objeto en main y muestra sus datos.",
          solucion: `public class Ejercicio1_ClaseYObjeto_RESUELTO {

    public static void main(String[] args) {
        CocheResuelto coche = new CocheResuelto();
        coche.marca = "Toyota";
        coche.velocidad = 120;

        System.out.println("Marca: " + coche.marca);
        System.out.println("Velocidad: " + coche.velocidad + " km/h");
    }
}

class CocheResuelto {
    String marca;
    int velocidad;
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 ConstructoresBasicos",
          dificultad: "Medio",
          enunciado: "Ejercicio POO Basico - Constructores\r\nCrea una clase Libro con constructor que reciba titulo y autor.",
          solucion: `public class Ejercicio1_ConstructoresBasicos_RESUELTO {
    public static void main(String[] args) {
        LibroResuelto libro = new LibroResuelto("Clean Code", "Robert C. Martin");
        System.out.println("Titulo: " + libro.titulo);
        System.out.println("Autor: " + libro.autor);
    }
}

class LibroResuelto {
    String titulo;
    String autor;

    LibroResuelto(String titulo, String autor) {
        this.titulo = titulo;
        this.autor = autor;
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 EncapsulamientoCuenta",
          dificultad: "Medio",
          enunciado: "Ejercicio POO Basico - Encapsulamiento\r\nUsa atributos privados y metodos get/set con validacion.",
          solucion: `public class Ejercicio1_EncapsulamientoCuenta_RESUELTO {
    public static void main(String[] args) {
        CuentaResuelta cuenta = new CuentaResuelta();
        cuenta.setSaldo(150.50);
        cuenta.setSaldo(-30);
        System.out.println("Saldo final: " + cuenta.getSaldo());
    }
}

class CuentaResuelta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }

    public void setSaldo(double saldo) {
        if (saldo >= 0) {
            this.saldo = saldo;
        } else {
            System.out.println("No se admiten saldos negativos.");
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 EstaticoContador",
          dificultad: "Medio",
          enunciado: "Ejercicio POO Basico - Estatico\r\nUsa un atributo static para contar cuantas instancias se crean.",
          solucion: `public class Ejercicio1_EstaticoContador_RESUELTO {
    public static void main(String[] args) {
        new UsuarioResuelto();
        new UsuarioResuelto();
        new UsuarioResuelto();

        System.out.println("Total usuarios creados: " + UsuarioResuelto.totalUsuarios);
    }
}

class UsuarioResuelto {
    static int totalUsuarios = 0;

    UsuarioResuelto() {
        totalUsuarios++;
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
      resumen: "manejar errores en tiempo de ejecucion con try-catch-finally,\r\nthrow, throws y excepciones propias, sin detener todo el programa.\r\nSe apoya en temas previos: In",
      lecturaMin: 15,
      bloques: [
        {
          kind: "h3",
          texto: "U01 ExcepcionesIntro",
        },
        {
          kind: "p",
          texto: "manejar errores en tiempo de ejecucion con try-catch-finally,\r\nthrow, throws y excepciones propias, sin detener todo el programa.\r\nSe apoya en temas previos: Integer.parseInt (UT3), arrays (UT4) y encapsulamiento\r\n(Cuenta en POO basica).",
        },
        {
          kind: "p",
          texto: "— que es una excepcion y tipos habituales",
        },
        {
          kind: "p",
          texto: "— try, catch y finally",
        },
        {
          kind: "p",
          texto: "— throw, throws y clases propias",
        },
        {
          kind: "code",
          archivo: "U01_ExcepcionesIntro.java",
          codigo: `public class U01_ExcepcionesIntro {

    public static void main(String[] args) {
        System.out.println("Excepciones — orden de estudio:");
        System.out.println("  1. U02_ExcepcionesConceptos");
        System.out.println("  2. U03_TryCatchFinallyIntro");
        System.out.println("  3. U04_ThrowThrowsYExcepcionesPropias");
        System.out.println("  4. U05_ExcepcionesYPooDemo");
        System.out.println("Practica: ejercicios/ (1-11 y E12-E14) + ejemplointernoexcepciones");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 ExcepcionesConceptos",
        },
        {
          kind: "p",
          texto: "ver fallos en tiempo de ejecucion (el codigo compila, pero al\r\ncorrer puede romper) y reconocer las excepciones mas usadas en este subtema,\r\nenlazando con parseo de Strings (UT3), division y arrays (UT4).",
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
        System.out.println("=== EXCEPCIONES: CONCEPTOS ===\\n");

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
            int x = 10 / 0;
            System.out.println(x);
        } catch (ArithmeticException e) {
            System.out.println("   Capturado: " + e.getClass().getSimpleName());
            System.out.println("   Mensaje: " + e.getMessage());
        }
        System.out.println();

        System.out.println("3) NullPointerException (usar un String null)");
        try {
            String texto = null;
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
            int[] numeros = {10, 20};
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
        System.out.println("\\nSiguiente: U03_TryCatchFinallyIntro");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U03 TryCatchFinallyIntro",
        },
        {
          kind: "p",
          texto: "capturar errores en tiempo de ejecucion sin detener todo el programa\r\ny ejecutar codigo de limpieza con finally. Varios catch: de mas concreto\r\na mas general. Entrada por teclado como en UT3 (Scanner + parseInt).",
        },
        {
          kind: "p",
          texto: "Indice: . Anterior: .\r\nSiguiente: .",
        },
        {
          kind: "p",
          texto: "Indice: . Anterior: . Siguiente: .",
        },
        {
          kind: "code",
          archivo: "U03_TryCatchFinallyIntro.java",
          codigo: `import java.util.Scanner;

public class U03_TryCatchFinallyIntro {

    public static void main(String[] args) {
        System.out.println("=== TRY - CATCH - FINALLY ===\\n");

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
        System.out.println("1) TRY-CATCH BASICO (division entre cero)");
        try {
            int resultado = 10 / 0;
            System.out.println("Resultado: " + resultado);
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        }
    }

    private static void ejemploMultiplesCatch(String textoNumero, String textoDivisor) {
        System.out.println("2) VARIOS CATCH con entradas: " + textoNumero + " y " + textoDivisor);
        /*
         * Java entra en el primer catch que coincida.
         * Orden: de mas concreto a mas general.
         */
        try {
            int numero = Integer.parseInt(textoNumero);
            int divisor = Integer.parseInt(textoDivisor);
            int resultado = numero / divisor;
            System.out.println("Resultado: " + resultado);
        } catch (NumberFormatException e) {
            System.out.println("Error: debes escribir numeros validos.");
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        }
    }

    private static void ejemploFinally() {
        System.out.println("3) FINALLY (siempre se ejecuta)");
        try {
            System.out.println("Dentro del try.");
            int valor = 5 / 0;
            System.out.println(valor);
        } catch (ArithmeticException e) {
            System.out.println("Se capturo: " + e.getClass().getSimpleName());
        } finally {
            System.out.println("finally: bloque de limpieza / cierre de operacion.");
        }
    }

    private static void ejemploCatchGenerico() {
        System.out.println("4) CATCH GENERICO (Exception) — util al empezar (ejercicios 1-4)");
        try {
            Integer.parseInt("xyz");
        } catch (Exception e) {
            System.out.println("Error controlado: " + e.getClass().getSimpleName()
                    + " -> " + e.getMessage());
        }
    }

    private static void ejemploScanner() {
        System.out.println("5) SCANNER + parseInt (estilo UT3)");
        Scanner teclado = new Scanner(System.in);
        System.out.print("Escribe un entero --> ");
        String linea = teclado.nextLine().trim();
        try {
            int n = Integer.parseInt(linea);
            System.out.println("Numero leido: " + n);
        } catch (NumberFormatException e) {
            System.out.println("No es un entero valido: \\"" + linea + "\\"");
        } finally {
            System.out.println("finally: fin de la lectura.");
        }
        teclado.close();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U04 ThrowThrowsYExcepcionesPropias",
        },
        {
          kind: "p",
          texto: "lanzar excepciones cuando una regla de negocio no se cumple y\r\ndeclarar metodos que pueden fallar con throws.",
        },
        {
          kind: "p",
          texto: "Unchecked ( y subclases, p. ej.\r\n      ): no obligan a throws ni a capturar.",
        },
        {
          kind: "p",
          texto: "Checked (extienden  pero no RuntimeException):\r\n      el compilador exige try-catch o throws en la cabecera.",
        },
        {
          kind: "code",
          archivo: "U04_ThrowThrowsYExcepcionesPropias.java",
          codigo: `public class U04_ThrowThrowsYExcepcionesPropias {

    public static void main(String[] args) {
        System.out.println("=== THROW, THROWS Y EXCEPCIONES PROPIAS ===\\n");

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
        System.out.println("3) Varias reglas con throw (como ejercicio 11)");
        System.out.println("   Operacion: " + dividendo + " / " + divisor);
        try {
            double resultado = dividirConReglas(dividendo, divisor);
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
          texto: "U05 ExcepcionesYPooDemo",
        },
        {
          kind: "p",
          texto: "combinar encapsulamiento (private saldo) con\r\nthrow / try-catch-finally. Si el importe no es valido o no hay\r\nsaldo,  lanza .",
        },
        {
          kind: "p",
          texto: "Puente con .\r\nPractica: E14_CuentaRetirar y ejemplointernoexcepciones.",
        },
        {
          kind: "p",
          texto: "Puente con . Practica: E14_CuentaRetirar y ejemplointernoexcepciones.",
        },
        {
          kind: "code",
          archivo: "U05_ExcepcionesYPooDemo.java",
          codigo: `public class U05_ExcepcionesYPooDemo {

    static class Cuenta {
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
         * Resta importe del saldo o lanza IllegalArgumentException
         * si importe &lt;= 0 o saldo insuficiente.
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
    }

    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta("Daniel", 100.0);
        System.out.println("Cuenta de " + cuenta.getTitular() + " — saldo inicial: " + cuenta.getSaldo());

        intentarRetiro(cuenta, 30);
        intentarRetiro(cuenta, -5);
        intentarRetiro(cuenta, 200);
        System.out.println("Saldo final: " + cuenta.getSaldo());
    }

    private static void intentarRetiro(Cuenta cuenta, double importe) {
        System.out.println("\\nIntentando retirar " + importe + "…");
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
          kind: "ejercicio",
          titulo: "E12 NullPointerYArray",
          dificultad: "Medio",
          enunciado: "OBJETIVO: En un try, provoca (o simula) un\r\nNullPointerException y un ArrayIndexOutOfBoundsException\r\nen dos bloques separados. Captura cada uno con su catch concreto e\r\nimprime el nombre de la excepcion. Enlace: teoria U02_ExcepcionesConceptos.",
          solucion: `public class E12_NullPointerYArray_Resuelto {

    public static void main(String[] args) {
        try {
            String texto = null;
            System.out.println(texto.length());
        } catch (NullPointerException e) {
            System.out.println("Capturado: " + e.getClass().getSimpleName());
        }

        try {
            int[] numeros = {10, 20};
            System.out.println(numeros[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Capturado: " + e.getClass().getSimpleName());
            System.out.println("Mensaje: " + e.getMessage());
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E13 ThrowsChecked",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Crea una excepcion propia comprobada (extiende Exception)\r\ny un metodo validarEdad(int) con throws. En el main, llama\r\nal metodo dentro de try/catch con edades valida e invalida.\r\nEnlace: teoria U04_ThrowThrowsYExcepcionesPropias.",
          solucion: `public class E13_ThrowsChecked_Resuelto {

    static class EdadInvalidaException extends Exception {
        public EdadInvalidaException(String mensaje) {
            super(mensaje);
        }
    }

    public static void validarEdad(int edad) throws EdadInvalidaException {
        if (edad < 0 || edad > 120) {
            throw new EdadInvalidaException("Edad fuera de rango (0-120): " + edad);
        }
    }

    public static void main(String[] args) {
        probar(25);
        probar(-1);
    }

    private static void probar(int edad) {
        try {
            validarEdad(edad);
            System.out.println("Edad " + edad + " valida.");
        } catch (EdadInvalidaException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "E14 CuentaRetirar",
          dificultad: "Medio",
          enunciado: "OBJETIVO: Modela una Cuenta con saldo encapsulado y metodo\r\nretirar(double) que lanza IllegalArgumentException si el importe\r\nno es positivo o supera el saldo. En el main, intenta varios retiros con\r\ntry/catch/finally. Enlace: teoria U05_ExcepcionesYPooDemo.",
          solucion: `public class E14_CuentaRetirar_Resuelto {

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

    public static void main(String[] args) {
        Cuenta cuenta = new Cuenta(100);
        intentar(cuenta, 40);
        intentar(cuenta, -1);
        intentar(cuenta, 200);
        System.out.println("Saldo final: " + cuenta.getSaldo());
    }

    private static void intentar(Cuenta cuenta, double importe) {
        System.out.println("\\nRetirar " + importe);
        try {
            cuenta.retirar(importe);
            System.out.println("OK. Saldo: " + cuenta.getSaldo());
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("finally: operacion cerrada.");
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio10 TryCatchFinally",
          dificultad: "Medio",
          enunciado: "Ejercicio 10: Varios catch + finally: null/indice\r\nVersion sin resolver.",
          solucion: `public class Ejercicio10_TryCatchFinally_RESUELTO {
    public static void main(String[] args) {
        try {
                    String s = "java"; int[] a = {1,2}; System.out.println(s.charAt(1)); System.out.println(a[0]);
                    System.out.println("Bloque try ejecutado correctamente.");
                } catch (NumberFormatException e) {
                    System.out.println("Error de formato numerico.");
                } catch (ArithmeticException e) {
                    System.out.println("Error aritmetico.");
                } catch (ArrayIndexOutOfBoundsException e) {
                    System.out.println("Indice fuera de rango.");
                } catch (NullPointerException e) {
                    System.out.println("Referencia nula.");
                } finally {
                    System.out.println("Finally: fin del ejercicio.");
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
      resumen: "entender que es un fichero, como se representa una ruta,\r\nque son los streams, por que se usa try-with-resources y que tipos\r\nde fichero existen antes de entrar",
      lecturaMin: 12,
      bloques: [
        {
          kind: "h3",
          texto: "U01 FicherosIntro",
        },
        {
          kind: "p",
          texto: "entender que es un fichero, como se representa una ruta,\r\nque son los streams, por que se usa try-with-resources y que tipos\r\nde fichero existen antes de entrar en texto, objeto y binario.",
        },
        {
          kind: "code",
          archivo: "U01_FicherosIntro.java",
          codigo: `import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class U01_FicherosIntro {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO_PRUEBA = CARPETA_DEMO + "/conceptos_prueba.txt";

	public static void main(String[] args) {
		System.out.println("=== FICHEROS: CONCEPTOS BASE ===\\n");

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
		System.out.println("2) RUTA Y CLASE File");
		/*
		 * La ruta es un String. Puede ser relativa al directorio desde el que ejecutas
		 * el programa (en el IDE suele ser la raiz del proyecto java/).
		 *
		 * File NO lee ni escribe contenido: representa un fichero o carpeta en disco
		 * y permite consultar exists(), length(), getName(), delete()...
		 */
		File fichero = new File(FICHERO_PRUEBA);
		File carpeta = new File(CARPETA_DEMO);

		System.out.println("   Ruta relativa: " + FICHERO_PRUEBA);
		System.out.println("   Existe el fichero? " + fichero.exists());
		System.out.println("   Nombre: " + fichero.getName());
		System.out.println("   Es directorio la carpeta? " + carpeta.isDirectory());
		System.out.println("   Ruta absoluta: " + fichero.getAbsolutePath());
		System.out.println();
	}

	private static void consultarRutaConPath() {
		System.out.println("3) CLASE Path Y Files (NIO)");
		/*
		 * Path.of(ruta) es la forma moderna de trabajar con rutas.
		 * Files ofrece utilidades: crear carpetas, borrar, leer todo el fichero...
		 */
		Path carpeta = Path.of(CARPETA_DEMO);
		Path fichero = Path.of(FICHERO_PRUEBA);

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

		File creado = new File(FICHERO_PRUEBA);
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
          texto: "U02 FicherosTextoIntro",
        },
        {
          kind: "p",
          texto: "trabajar con archivos legibles por humanos (`.txt`) usando\r\nFileWriter, BufferedWriter, FileReader y BufferedReader.",
        },
        {
          kind: "code",
          archivo: "U02_FicherosTextoIntro.java",
          codigo: `import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class U02_FicherosTextoIntro {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO = CARPETA_DEMO + "/demo_texto.txt";

	public static void main(String[] args) {
		System.out.println("=== FICHEROS DE TEXTO ===\\n");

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
          texto: "U03 FicherosObjetoIntro",
        },
        {
          kind: "p",
          texto: "guardar un objeto Java en disco con ObjectOutputStream,\r\nrecuperarlo con ObjectInputStream, actualizarlo y eliminar el fichero.",
        },
        {
          kind: "p",
          texto: "Conceptos previos: . Texto: .",
        },
        {
          kind: "code",
          archivo: "U03_FicherosObjetoIntro.java",
          codigo: `import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.nio.file.Files;
import java.nio.file.Path;

public class U03_FicherosObjetoIntro {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO = CARPETA_DEMO + "/demo_alumno.obj";

	public static void main(String[] args) {
		System.out.println("=== FICHEROS DE OBJETO (SERIALIZACION) ===\\n");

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
          texto: "U04 FicherosBinariosIntro",
        },
        {
          kind: "p",
          texto: "trabajar con bytes en bruto (imagenes, copias, datos primitivos)\r\nusando FileInputStream, FileOutputStream, DataInputStream\r\ny DataOutputStream.",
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
          archivo: "U04_FicherosBinariosIntro.java",
          codigo: `import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class U04_FicherosBinariosIntro {

	private static final String CARPETA_DEMO =
			"src/ev2/ut5_pooexcepcionesio/u03ficherosio/teoria/datos_demo";
	private static final String FICHERO_DATOS = CARPETA_DEMO + "/demo_datos.bin";
	private static final String FICHERO_COPIA = CARPETA_DEMO + "/demo_copia.bin";

	public static void main(String[] args) {
		System.out.println("=== FICHEROS BINARIOS ===\\n");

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
          kind: "ejercicio",
          titulo: "Ejercicio10 InputOutputFicheros",
          dificultad: "Medio",
          enunciado: "Ejercicio 10: Crear reporte TXT tras copiar JPG\r\nVersion sin resolver.",
          solucion: `import java.io.BufferedWriter;
import java.io.File;
import java.io.FileWriter;
import java.io.IOException;

public class Ejercicio10_InputOutputFicheros_RESUELTO {
    public static void main(String[] args) {
        String basePath = "src/ev2/ut4_colecciones/inputoutputficheros";
        File copia = new File(basePath + "/imagen_copia3.jpg");
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(basePath + "/reporte_copia.txt"))) {
            bw.write("Nombre: " + copia.getName());
            bw.newLine();
            bw.write("Tamano bytes: " + copia.length());
            bw.newLine();
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 InputOutputFicheros",
          dificultad: "Medio",
          enunciado: "Ejercicio 1: Crear un TXT y escribir una linea\r\nVersion sin resolver.",
          solucion: `import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class Ejercicio1_InputOutputFicheros_RESUELTO {
    public static void main(String[] args) {
        String basePath = "src/ev2/ut4_colecciones/inputoutputficheros";
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(basePath + "/salida1.txt"))) {
            bw.write("Hola fichero");
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio2 InputOutputFicheros",
          dificultad: "Medio",
          enunciado: "Ejercicio 2: Escribir varias lineas en TXT\r\nVersion sin resolver.",
          solucion: `import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class Ejercicio2_InputOutputFicheros_RESUELTO {
    public static void main(String[] args) {
        String basePath = "src/ev2/ut4_colecciones/inputoutputficheros";
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(basePath + "/salida2.txt"))) {
            for (int n = 1; n <= 5; n++) {
                bw.write("Linea " + n);
                bw.newLine();
            }
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio3 InputOutputFicheros",
          dificultad: "Medio",
          enunciado: "Ejercicio 3: Escribir TXT con append\r\nVersion sin resolver.",
          solucion: `import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class Ejercicio3_InputOutputFicheros_RESUELTO {
    public static void main(String[] args) {
        String basePath = "src/ev2/ut4_colecciones/inputoutputficheros";
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(basePath + "/salida2.txt", true))) {
            bw.write("Linea anadida en append");
            bw.newLine();
        } catch (IOException e) {
            System.out.println(e.getMessage());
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
      resumen: "Teoria: GUI y eventos basicos para E/S (RA5).",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 GuiEventosIntro",
        },
        {
          kind: "p",
          texto: "Teoria: GUI y eventos basicos para E/S (RA5).",
        },
        {
          kind: "code",
          archivo: "U01_GuiEventosIntro.java",
          codigo: `public class U01_GuiEventosIntro {

    private U01_GuiEventosIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "FormularioBasico",
          dificultad: "Medio",
          enunciado: "Completa FormularioBasico según el enunciado del material.",
          solucion: `public class FormularioBasico_RESUELTO {
    // Ejemplo resuelto: pendiente de implementacion GUI segun toolkit elegido.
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
      resumen: "punto de entrada del subtema. Ampliar JavaDoc y demos aqui\r\no en mas clases U02_ en la misma carpeta teoria/.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 Repasout5Intro",
        },
        {
          kind: "p",
          texto: "punto de entrada del subtema. Ampliar JavaDoc y demos aqui\r\no en mas clases U02_ en la misma carpeta teoria/.",
        },
        {
          kind: "p",
          texto: "Ejercicios en ejercicios/pendientes y ejercicios/resueltos.\r\nPracticas (si aplica) en practicas/<proyecto>/.",
        },
        {
          kind: "p",
          texto: "Ejercicios en ejercicios/pendientes y ejercicios/resueltos. Practicas (si aplica) en practicas/<proyecto>/.",
        },
        {
          kind: "code",
          archivo: "U01_Repasout5Intro.java",
          codigo: `public class U01_Repasout5Intro {

    private U01_Repasout5Intro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Repaso",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (repaso): plantilla de practica guiada.\r\n\nObjetivo: repaso integrado.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Repaso_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: repaso");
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
      resumen: "ampliar POO basica (UT5) con jerarquias, en este orden:\n\r\n\r\n  u01herencia — extends, super, @Override,\r\n      protected (teoria/Animal/U01_HerenciaIntro)\n\r\n  u0",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U00 HerenciaPolimorfismoIndice",
        },
        {
          kind: "p",
          texto: "ampliar POO basica (UT5) con jerarquias, en este orden:\n\r\n\r\n  u01herencia — extends, super, @Override,\r\n      protected (teoria/Animal/U01_HerenciaIntro)\n\r\n  u02polimorfismo — array de supertipo, enlace dinamico,\r\n      instanceof (Figura, Vehiculo, Cuenta, Empleado)\n\r\n  u03abstraccion — abstract class / metodos abstractos\n\r\n  u04interfaces — interface / implements",
        },
        {
          kind: "p",
          texto: "Despues: u05coleccionesestructuras, u06concurrenciamultihilo,\r\nu07repaso, u08examenes.",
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
          kind: "ejercicio",
          titulo: "Animal",
          dificultad: "Medio",
          enunciado: "Clase base Animal para el ejercicio de herencia.\r\n\nRequisitos:\r\n - Atributo protegido: nombre (String)\r\n - Constructor que reciba el nombre\r\n - Metodo hacerSonido() (puede ser generico)",
          solucion: `public class Animal {
    private String nombre;
    private String genero;
    private String color;

    /**
     * Permite crear nuevos objetos (instanacias) de la clase Animal,
     * recibiendo en forma de argumentos los siguientes datos:
     * @param nombre (String)
     * @param genero (String)
     * @param color (String)
     */
    public Animal (String nombre, String genero, String color) {
        this.nombre = nombre;
        this.genero = genero;
        this.color = color;
    }

    /**
     * Permite ver el color del animal en forma de String.
     * @return (String) color del animal.
     */
    public String getColor() {
        return color;
    }

    /**
     * Permite ver el genero del animal en forma de String.
     * @return (String) genero del animal.
     */
    public String getGenero() {
        return genero;
    }

    /**
     * Permite ver el nombre del animal en forma de String.
     * @return (String) nombre del animal.
     */
    public String getNombre() {
        return nombre;
    }

    /**
     * Permite modificar/actualizar el nombre del animal.
     * @param nombre (String)
     */
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    /**
     * Permite modificar/actualizar el genero del animal
     * @param genero (String)
     */
    public void setGenero(String genero) {
        this.genero = genero;
    }

    /**
     * Permite modificar/actualizar el color del animal
     * @param color (String)
     */
    public void setColor(String color) {
        this.color = color;
    }

    /**
     * Crea un String con la información de un "X" animal en el
     * formato que nosotros elegimos.
     * @return (String).
     */
    @Override
    public String toString() {
        return "¡INFORMACIÓN DEL ANIMAL! \\n" +
                "Nombre: " + nombre + "\\n" +
                "Genero: " + genero + "\\n" +
                "Color: " + color + "\\n";
    }

    public void hacerSonido () {
        System.out.println("El animal esta haciendo ruido...");
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 HerenciaAnimal",
          dificultad: "Medio",
          enunciado: "Ejercicio 1: Herencia basica con animales.\r\n\nCompleta ,  y  en sus archivos.\r\nEn el main, crea un Perro y un Gato y llama a hacerSonido() en cada uno.",
          solucion: `// Solución en material/java (pareja resuelto).`,
        },
        {
          kind: "ejercicio",
          titulo: "Gato",
          dificultad: "Medio",
          enunciado: "Subclase Gato que hereda de Animal.\r\n\nDebe sobrescribir hacerSonido() para imprimir algo como \"Miau\".",
          solucion: `public class Gato extends Animal {

    public Gato(String nombre) {
        super(nombre, "Desconocido", "Desconocido");
    }

    @Override
    public void hacerSonido() {
        System.out.println(getNombre() + " dice: Miau!");
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Perro",
          dificultad: "Medio",
          enunciado: "Subclase Perro que hereda de Animal.\r\n\nDebe sobrescribir hacerSonido() para imprimir algo como \"Guau\".",
          solucion: `public class Perro extends Animal {

    public Perro(String nombre) {
        super(nombre, "Desconocido", "Desconocido");
    }

    @Override
    public void hacerSonido() {
        System.out.println(getNombre() + " dice: Guau!");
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
      orden: 21,
      titulo: "Colecciones y estructuras",
      resumen: "estructuras avanzadas (grafos, tablas hash) en practicas de centro.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 ColeccionesEstructurasIntro",
        },
        {
          kind: "p",
          texto: "estructuras avanzadas (grafos, tablas hash) en practicas de centro.",
        },
        {
          kind: "p",
          texto: "Ejercicios genericos en ejercicios/pendientes y ejercicios/resueltos.\r\nMaterial principal en practicas/ (UAX: grafo, tabla hash, feedback estructuras).",
        },
        {
          kind: "code",
          archivo: "U01_ColeccionesEstructurasIntro.java",
          codigo: `public class U01_ColeccionesEstructurasIntro {

    private U01_ColeccionesEstructurasIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 FrecuenciasMap",
          dificultad: "Medio",
          enunciado: "Ejercicio: conteo de frecuencias con mapas.\r\n\nObjetivo: recorrer un array y acumular ocurrencias por clave.",
          solucion: `import java.util.HashMap;
import java.util.Map;

public class Ejercicio1_FrecuenciasMap_RESUELTO {

    public static Map<String, Integer> contarFrecuencias(String[] datos) {
        Map<String, Integer> frecuencias = new HashMap<>();
        for (String dato : datos) {
            frecuencias.put(dato, frecuencias.getOrDefault(dato, 0) + 1);
        }
        return frecuencias;
    }

    public static void main(String[] args) {
        String[] palabras = {"java", "sql", "java", "poo", "sql", "java"};
        System.out.println(contarFrecuencias(palabras));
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
      orden: 22,
      titulo: "Concurrencia y multihilo",
      resumen: "comprender hilos, sincronizacion basica y problemas de carrera.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 ConcurrenciaMultihiloIntro",
        },
        {
          kind: "p",
          texto: "comprender hilos, sincronizacion basica y problemas de carrera.",
        },
        {
          kind: "p",
          texto: "Teoria: concurrencia y multihilo en Java.",
        },
        {
          kind: "code",
          archivo: "U01_ConcurrenciaMultihiloIntro.java",
          codigo: `public class U01_ConcurrenciaMultihiloIntro {

    private U01_ConcurrenciaMultihiloIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 ContadorHilos",
          dificultad: "Medio",
          enunciado: "Ejercicio: contador compartido con dos hilos (sin resolver).",
          solucion: `public class Ejercicio1_ContadorHilos_RESUELTO {

    private static int contador = 0;
    private static final Object lock = new Object();

    public static void main(String[] args) throws InterruptedException {
        Runnable tarea = () -> {
            for (int numero = 0; numero < 1000; numero++) {
                synchronized (lock) {
                    contador++;
                }
            }
        };

        Thread h1 = new Thread(tarea);
        Thread h2 = new Thread(tarea);
        h1.start();
        h2.start();
        h1.join();
        h2.join();

        System.out.println("Contador final: " + contador);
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
      orden: 23,
      titulo: "Repaso de POO avanzada",
      resumen: "Examenes y convocatorias de centro en practicas/\r\n(p. ej. madrid-iescanaveral-convocatoria2022, madrid-cesjuanpablosegundo-ex-t5).",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 RepasoUt6Intro",
        },
        {
          kind: "p",
          texto: "Examenes y convocatorias de centro en practicas/\r\n(p. ej. madrid-iescanaveral-convocatoria2022, madrid-cesjuanpablosegundo-ex-t5).",
        },
        {
          kind: "p",
          texto: "Teoria: repaso y evaluacion UT6 (EV3).",
        },
        {
          kind: "p",
          texto: "Examenes y convocatorias de centro en practicas/ (p. ej. madrid-iescanaveral-convocatoria2022, madrid-cesjuanpablosegundo-ex-t5).",
        },
        {
          kind: "code",
          archivo: "U01_RepasoUt6Intro.java",
          codigo: `public class U01_RepasoUt6Intro {

    private U01_RepasoUt6Intro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Repaso",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (repaso): plantilla de practica guiada.\r\n\nObjetivo: repaso integrado.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Repaso_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: repaso");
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
      orden: 24,
      titulo: "JDBC",
      resumen: "centralizar la conexion a MySQL para los SandBoxes del bloque 01-jdbc.",
      lecturaMin: 15,
      bloques: [
        {
          kind: "h3",
          texto: "U01 JdbcTeoriaConnection",
        },
        {
          kind: "p",
          texto: "centralizar la conexion a MySQL para los SandBoxes del bloque 01-jdbc.",
        },
        {
          kind: "p",
          texto: "Cargar el driver MySQL y abrir  contra JdbcTeoria.",
        },
        {
          kind: "p",
          texto: "Exponer host, puerto, usuario y contrasena configurables (XAMPP).",
        },
        {
          kind: "p",
          texto: "Reutilizarse desde los SandBoxes de conexion, SELECT, CRUD y transacciones.",
        },
        {
          kind: "code",
          archivo: "U01_JdbcTeoriaConnection.java",
          codigo: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

public class U01_JdbcTeoriaConnection {

    private static final String HOST = "localhost";
    private static final int PORT = 3306;
    private static final String DATABASE = "JdbcTeoria";
    /** Usuario XAMPP por defecto. */
    private static final String USER = "root";
    /** En XAMPP suele ir vacio. */
    private static final String PASSWORD = "";

    private U01_JdbcTeoriaConnection() {
    }

    /**
     * Abre una conexion a {@code JdbcTeoria}. Carga el driver MySQL explicitamente
     * (didactica; JDBC 4+ puede omitir {@code Class.forName}).
     */
    public static Connection getConnection() throws SQLException {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new SQLException(
                    "No se encontro el driver MySQL. Anade mysql-connector-j.jar al classpath.", e);
        }

        String url = "jdbc:mysql://" + HOST + ":" + PORT + "/" + DATABASE
                + "?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";

        Properties props = new Properties();
        props.setProperty("user", USER);
        props.setProperty("password", PASSWORD);
        return DriverManager.getConnection(url, props);
    }

    /** Prueba rapida de conexion (sesion 2). */
    public static void main(String[] args) {
        try (Connection cn = getConnection()) {
            System.out.println("Conexion OK a " + DATABASE + " en " + HOST + ":" + PORT);
            System.out.println("AutoCommit: " + cn.getAutoCommit());
        } catch (SQLException e) {
            System.err.println("Error SQL: " + e.getMessage());
            System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());
        }
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 SandBox",
        },
        {
          kind: "p",
          texto: "Sesion 2 - Primera conexion JDBC y metadatos basicos (RA9 CE a, b).",
        },
        {
          kind: "p",
          texto: "Requisitos: XAMPP/MySQL activo, script jdbc_teoria.sql ejecutado, Connector/J en classpath. Configura credenciales en .",
        },
        {
          kind: "code",
          archivo: "U01_SandBox.java",
          codigo: `import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.SQLException;

public class U01_SandBox {

    public static void main(String[] args) {
        System.out.println("=== SESION 2: CONEXION JDBC ===\\n");

        ejemploConexionBasica();
        System.out.println();
        ejemploMetadatos();
        System.out.println();
        ejemploErroresComunes();
    }

    private static void ejemploConexionBasica() {
        System.out.println("1) CONEXION BASICA");
        try (Connection cn = U01_JdbcTeoriaConnection.getConnection()) {
            System.out.println("Conectado correctamente.");
            System.out.println("Cerrada? " + cn.isClosed());
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void ejemploMetadatos() {
        System.out.println("2) METADATOS DE LA BD");
        try (Connection cn = U01_JdbcTeoriaConnection.getConnection()) {
            DatabaseMetaData meta = cn.getMetaData();
            System.out.println("Producto: " + meta.getDatabaseProductName());
            System.out.println("Version: " + meta.getDatabaseProductVersion());
            System.out.println("Driver: " + meta.getDriverName());
            System.out.println("URL: " + meta.getURL());
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void ejemploErroresComunes() {
        System.out.println("3) ERRORES FRECUENTES (referencia)");
        System.out.println("- Communications link failure -> MySQL parado en XAMPP");
        System.out.println("- Unknown database -> ejecuta el script SQL de inicializacion de tu BD");
        System.out.println("- ClassNotFoundException driver -> falta el .jar en -cp");
        System.out.println("- Access denied -> revisa USER/PASSWORD en U01_JdbcTeoriaConnection");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
        System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());
    }
}`,
        },
        {
          kind: "h3",
          texto: "U02 EntornoXamppIntro",
        },
        {
          kind: "p",
          texto: "Descarga XAMPP: https://www.apachefriends.org/",
        },
        {
          kind: "p",
          texto: "Instala (Windows: carpeta habitual C:\\xampp).",
        },
        {
          kind: "p",
          texto: "Abre XAMPP Control Panel y pulsa Start en MySQL.",
        },
        {
          kind: "p",
          texto: "Apache solo si quieres phpMyAdmin por web.",
        },
        {
          kind: "code",
          archivo: "U02_EntornoXamppIntro.java",
          codigo: `public class U02_EntornoXamppIntro {

    private U02_EntornoXamppIntro() {
    }
}`,
        },
        {
          kind: "h3",
          texto: "U03 SandBox",
        },
        {
          kind: "p",
          texto: "Sesion 4 - : INSERT, UPDATE, DELETE (RA9 CE c, e).",
        },
        {
          kind: "p",
          texto: "Usa placeholders ? en lugar de concatenar SQL. Incluye demo de riesgo de inyeccion SQL.",
        },
        {
          kind: "code",
          archivo: "U03_SandBox.java",
          codigo: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U01_JdbcTeoriaConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class U03_SandBox {

    public static void main(String[] args) {
        System.out.println("=== SESION 4: PREPAREDSTATEMENT CRUD ===\\n");

        int idNuevo = insertarLibro("Patrones de diseno", "GoF", 42.00, 3);
        System.out.println("Insertado id: " + idNuevo);
        System.out.println();

        if (idNuevo > 0) {
            boolean ok = actualizarPrecio(idNuevo, 38.50);
            System.out.println("Precio actualizado? " + ok);
            System.out.println();

            mostrarLibro(idNuevo);
            System.out.println();

            boolean borrado = eliminarLibro(idNuevo);
            System.out.println("Eliminado? " + borrado);
        }

        System.out.println();
        demoInyeccionSql();
    }

    private static int insertarLibro(String titulo, String autor, double precio, int stock) {
        System.out.println("1) INSERT con PreparedStatement");
        String sql = "INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             PreparedStatement ps = cn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, titulo);
            ps.setString(2, autor);
            ps.setDouble(3, precio);
            ps.setInt(4, stock);
            ps.executeUpdate();

            try (ResultSet keys = ps.getGeneratedKeys()) {
                if (keys.next()) {
                    return keys.getInt(1);
                }
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
        return -1;
    }

    private static boolean actualizarPrecio(int id, double nuevoPrecio) {
        System.out.println("2) UPDATE");
        String sql = "UPDATE libros SET precio = ? WHERE id = ?";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             PreparedStatement ps = cn.prepareStatement(sql)) {

            ps.setDouble(1, nuevoPrecio);
            ps.setInt(2, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            imprimirError(e);
            return false;
        }
    }

    private static void mostrarLibro(int id) {
        System.out.println("3) SELECT por ID");
        String sql = "SELECT titulo, precio FROM libros WHERE id = ?";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             PreparedStatement ps = cn.prepareStatement(sql)) {

            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    System.out.println("  " + rs.getString("titulo") + " -> " + rs.getDouble("precio") + " EUR");
                }
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static boolean eliminarLibro(int id) {
        System.out.println("4) DELETE");
        String sql = "DELETE FROM libros WHERE id = ?";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             PreparedStatement ps = cn.prepareStatement(sql)) {

            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            imprimirError(e);
            return false;
        }
    }

    private static void demoInyeccionSql() {
        System.out.println("5) POR QUE NO CONCATENAR SQL");
        String entradaMaliciosa = "' OR '1'='1";
        System.out.println("Entrada usuario: " + entradaMaliciosa);
        System.out.println("Mal (concatenacion): SELECT * FROM libros WHERE titulo = '" + entradaMaliciosa + "'");
        System.out.println("Bien (PreparedStatement): SELECT * FROM libros WHERE titulo = ?  --> parametro escapado");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
    }
}`,
        },
        {
          kind: "h3",
          texto: "U04 SandBox",
        },
        {
          kind: "p",
          texto: "Sesion 3 - y recorrido de (RA9 CE d).",
        },
        {
          kind: "p",
          texto: "Tabla demo: libros en BD JdbcTeoria. Patron: executeQuery + while(rs.next()).",
        },
        {
          kind: "code",
          archivo: "U04_SandBox.java",
          codigo: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U01_JdbcTeoriaConnection;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class U04_SandBox {

    public static void main(String[] args) {
        System.out.println("=== SESION 3: STATEMENT + SELECT ===\\n");

        listarTodos();
        System.out.println();
        contarLibros();
        System.out.println();
        selectConCondicion();
    }

    private static void listarTodos() {
        System.out.println("1) LISTAR TODOS LOS LIBROS");
        String sql = "SELECT id, titulo, autor, precio, stock FROM libros ORDER BY id";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             Statement st = cn.createStatement();
             ResultSet rs = st.executeQuery(sql)) {

            while (rs.next()) {
                int id = rs.getInt("id");
                String titulo = rs.getString("titulo");
                String autor = rs.getString("autor");
                double precio = rs.getDouble("precio");
                int stock = rs.getInt("stock");
                System.out.printf("  [%d] %s - %s (%.2f EUR, stock %d)%n",
                        id, titulo, autor, precio, stock);
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void contarLibros() {
        System.out.println("2) CONTAR REGISTROS");
        String sql = "SELECT COUNT(*) AS total FROM libros";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             Statement st = cn.createStatement();
             ResultSet rs = st.executeQuery(sql)) {

            if (rs.next()) {
                System.out.println("Total libros: " + rs.getInt("total"));
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void selectConCondicion() {
        System.out.println("3) SELECT CON WHERE (precio > 30)");
        String sql = "SELECT titulo, precio FROM libros WHERE precio > 30 ORDER BY precio DESC";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             Statement st = cn.createStatement();
             ResultSet rs = st.executeQuery(sql)) {

            while (rs.next()) {
                System.out.println("  - " + rs.getString("titulo") + ": " + rs.getDouble("precio") + " EUR");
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
          texto: "U05 SandBox",
        },
        {
          kind: "p",
          texto: "Sesion 5 - Transacciones (setAutoCommit, commit/rollback) y (RA9).",
        },
        {
          kind: "p",
          texto: "Ejemplo: transferir stock entre dos libros como operacion atomica. Si falla, rollback deshace todo.",
        },
        {
          kind: "code",
          archivo: "U05_SandBox.java",
          codigo: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U01_JdbcTeoriaConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Statement;

public class U05_SandBox {

    public static void main(String[] args) {
        System.out.println("=== SESION 5: TRANSACCIONES ===\\n");

        transferirStock(1, 2, 2);
        System.out.println();
        transferirStockConError(1, 2, 9999);
    }

    /**
     * Resta stock del libro origen y suma al destino en una sola transaccion.
     */
    private static void transferirStock(int idOrigen, int idDestino, int cantidad) {
        System.out.println("1) TRANSFERENCIA OK: " + cantidad + " unidades de id " + idOrigen + " -> " + idDestino);

        String sqlRestar = "UPDATE libros SET stock = stock - ? WHERE id = ? AND stock >= ?";
        String sqlSumar = "UPDATE libros SET stock = stock + ? WHERE id = ?";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection()) {
            boolean autoCommitAnterior = cn.getAutoCommit();
            cn.setAutoCommit(false);

            try (PreparedStatement restar = cn.prepareStatement(sqlRestar);
                 PreparedStatement sumar = cn.prepareStatement(sqlSumar)) {

                restar.setInt(1, cantidad);
                restar.setInt(2, idOrigen);
                restar.setInt(3, cantidad);
                int filasRestadas = restar.executeUpdate();

                if (filasRestadas == 0) {
                    throw new SQLException("Stock insuficiente en libro origen");
                }

                sumar.setInt(1, cantidad);
                sumar.setInt(2, idDestino);
                sumar.executeUpdate();

                cn.commit();
                System.out.println("  Transaccion confirmada (commit).");
            } catch (SQLException e) {
                cn.rollback();
                System.out.println("  Transaccion revertida (rollback): " + e.getMessage());
            } finally {
                cn.setAutoCommit(autoCommitAnterior);
            }
        } catch (SQLException e) {
            imprimirError(e);
        }
    }

    private static void transferirStockConError(int idOrigen, int idDestino, int cantidad) {
        System.out.println("2) TRANSFERENCIA FALLIDA (stock imposible): " + cantidad + " unidades");
        transferirStock(idOrigen, idDestino, cantidad);
        System.out.println("  (Los datos no deben haber cambiado por el rollback)");
    }

    private static void imprimirError(SQLException e) {
        System.err.println("SQLException: " + e.getMessage());
        System.err.println("SQLState: " + e.getSQLState() + " | ErrorCode: " + e.getErrorCode());

        SQLException causa = e.getNextException();
        while (causa != null) {
            System.err.println("  Causa encadenada: " + causa.getMessage());
            causa = causa.getNextException();
        }
    }
}`,
        },
        {
          kind: "h3",
          texto: "U06 JdbcIntro",
        },
        {
          kind: "p",
          texto: "conectar Java con MySQL, ejecutar SQL y CRUD con JDBC.",
        },
        {
          kind: "p",
          texto: "- XAMPP, MySQL, Connector/J",
        },
        {
          kind: "p",
          texto: "teoria/02-conexion-driver/U05_SandBox.java",
        },
        {
          kind: "p",
          texto: "teoria/03-statement-select/U05_SandBox.java",
        },
        {
          kind: "code",
          archivo: "U06_JdbcIntro.java",
          codigo: `public class U06_JdbcIntro {

    private U06_JdbcIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ej1 ProbarConexion",
          dificultad: "Medio",
          enunciado: "Ejercicio 1  - Probar conexion a JdbcTeoria (RA9-b).\r\n\r\nDebe imprimir Conexion OK. Configura .\r\nResuelto en ejercicios/resueltos/Ej1_ProbarConexion_RESUELTO.java.",
          solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U01_JdbcTeoriaConnection;

import java.sql.Connection;
import java.sql.SQLException;

public class Ej1_ProbarConexion_RESUELTO {

    public static void main(String[] args) {
        try (Connection cn = U01_JdbcTeoriaConnection.getConnection()) {
            if (!cn.isClosed()) {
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
          titulo: "Ej2 ListarLibros",
          dificultad: "Medio",
          enunciado: "Ejercicio 2  - Listar titulos de la tabla libros.\r\n\nObjetivo RA9-d: recuperar y mostrar informacion almacenada.\r\n\nSalida esperada (una linea por libro):\r\n  [id] titulo",
          solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U01_JdbcTeoriaConnection;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class Ej2_ListarLibros_RESUELTO {

    public static void main(String[] args) {
        String sql = "SELECT id, titulo FROM libros ORDER BY id";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             Statement st = cn.createStatement();
             ResultSet rs = st.executeQuery(sql)) {

            while (rs.next()) {
                System.out.println("[" + rs.getInt("id") + "] " + rs.getString("titulo"));
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ej3 InsertarLibro",
          dificultad: "Medio",
          enunciado: "Ejercicio 3  - Insertar un libro nuevo.\r\n\nObjetivo RA9-c: almacenar informacion con PreparedStatement.\r\n\nInserta: titulo=\"Introduccion a JDBC\", autor=\"Clase FP\", precio=19.99, stock=10\r\nImprime el id generado o -1 si falla.",
          solucion: `import ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U01_JdbcTeoriaConnection;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class Ej3_InsertarLibro_RESUELTO {

    public static void main(String[] args) {
        String sql = "INSERT INTO libros (titulo, autor, precio, stock) VALUES (?, ?, ?, ?)";

        try (Connection cn = U01_JdbcTeoriaConnection.getConnection();
             PreparedStatement ps = cn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            ps.setString(1, "Introduccion a JDBC");
            ps.setString(2, "Clase FP");
            ps.setDouble(3, 19.99);
            ps.setInt(4, 10);
            ps.executeUpdate();

            try (ResultSet keys = ps.getGeneratedKeys()) {
                if (keys.next()) {
                    System.out.println("Nuevo id: " + keys.getInt(1));
                } else {
                    System.out.println("Nuevo id: -1");
                }
            }
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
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
      orden: 25,
      titulo: "Bases de datos",
      resumen: "aplicaciones multi-capas con persistencia (API REST, JDBC, MVC).",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 BasesDatosProyectosIntro",
        },
        {
          kind: "p",
          texto: "aplicaciones multi-capas con persistencia (API REST, JDBC, MVC).",
        },
        {
          kind: "p",
          texto: "Proyectos en practicas/: biblioteca Bili, aplicaciones bancaria y ecommerce (Valladolid).",
        },
        {
          kind: "code",
          archivo: "U01_BasesDatosProyectosIntro.java",
          codigo: `public class U01_BasesDatosProyectosIntro {

    private U01_BasesDatosProyectosIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Basesdatos",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (basesdatos): plantilla de practica guiada.\r\n\nObjetivo: CRUD conceptual.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Basesdatos_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: basesdatos");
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
      orden: 26,
      titulo: "POO avanzado y persistencia",
      resumen: "Practica de examen con Hibernate/JPA en\r\nev3/ut7_persistenciajdbcapi/u05repaso/practicas/examen3evbibliotecacomunidadjdbchibernate/.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 PooAvanzadoIntro",
        },
        {
          kind: "p",
          texto: "Practica de examen con Hibernate/JPA en\r\nev3/ut7_persistenciajdbcapi/u05repaso/practicas/examen3evbibliotecacomunidadjdbchibernate/.",
        },
        {
          kind: "p",
          texto: "Teoria: persistencia orientada a objetos (UT7, RA8) - reservado.",
        },
        {
          kind: "p",
          texto: "Practica de examen con Hibernate/JPA en ev3/ut7_persistenciajdbcapi/u05repaso/practicas/examen3evbibliotecacomunidadjdbchibernate/.",
        },
        {
          kind: "code",
          archivo: "U01_PooAvanzadoIntro.java",
          codigo: `public class U01_PooAvanzadoIntro {

    private U01_PooAvanzadoIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 PooAvanzado",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (pooavanzado): plantilla de practica guiada.\r\n\nObjetivo: interface minima.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_PooAvanzado_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: pooavanzado");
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
      orden: 27,
      titulo: "Bases de datos orientadas a objetos",
      resumen: "Subtema puente entre POO y persistencia con enfoque BDOO.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 BdooIntro",
        },
        {
          kind: "p",
          texto: "Subtema puente entre POO y persistencia con enfoque BDOO.",
        },
        {
          kind: "p",
          texto: "Teoria: persistencia en bases de datos orientadas a objetos (RA8).",
        },
        {
          kind: "code",
          archivo: "U01_BdooIntro.java",
          codigo: `public class U01_BdooIntro {

    private U01_BdooIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Bdoo",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (bdoo): plantilla de practica guiada.\r\n\nObjetivo: entidad persistente (esqueleto).\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Bdoo_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: bdoo");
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
      orden: 28,
      titulo: "Repaso de persistencia",
      resumen: "Hueco para evaluacion integrada de JDBC y proyectos BD.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 RepasoUt7Intro",
        },
        {
          kind: "p",
          texto: "Hueco para evaluacion integrada de JDBC y proyectos BD.",
        },
        {
          kind: "p",
          texto: "Teoria: repaso UT7 (EV3) - reservado.",
        },
        {
          kind: "code",
          archivo: "U01_RepasoUt7Intro.java",
          codigo: `public class U01_RepasoUt7Intro {

    private U01_RepasoUt7Intro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Repaso",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (repaso): plantilla de practica guiada.\r\n\nObjetivo: repaso integrado.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Repaso_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: repaso");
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
      orden: 29,
      titulo: "Spring",
      resumen: "Subtema planificado para IoC, beans y proyectos Spring.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 SpringIntro",
        },
        {
          kind: "p",
          texto: "Subtema planificado para IoC, beans y proyectos Spring.",
        },
        {
          kind: "p",
          texto: "Teoria: Spring Framework (UT8) - reservado.",
        },
        {
          kind: "code",
          archivo: "U01_SpringIntro.java",
          codigo: `public class U01_SpringIntro {

    private U01_SpringIntro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Spring",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (spring): plantilla de practica guiada.\r\n\nObjetivo: contexto Spring (esqueleto).\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Spring_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Proyecto Spring: ver practicas Maven aparte");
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
      orden: 30,
      titulo: "Repaso de Spring",
      resumen: "Hueco para evaluacion de frameworks / Spring.",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 RepasoUt8Intro",
        },
        {
          kind: "p",
          texto: "Hueco para evaluacion de frameworks / Spring.",
        },
        {
          kind: "p",
          texto: "Teoria: repaso UT8 (EV3) - reservado.",
        },
        {
          kind: "code",
          archivo: "U01_RepasoUt8Intro.java",
          codigo: `public class U01_RepasoUt8Intro {

    private U01_RepasoUt8Intro() {
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio01 Repaso",
          dificultad: "Medio",
          enunciado: "Ejercicio 01 (repaso): plantilla de practica guiada.\r\n\nObjetivo: repaso integrado.\n\r\nCompletar el metodo main.",
          solucion: `public class Ejercicio01_Repaso_RESUELTO {

    public static void main(String[] args) {
        System.out.println("Ejercicio de ejemplo: repaso");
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
      orden: 31,
      titulo: "Lambdas",
      resumen: "Interfaz SAM en otro archivo del mismo paquete (divide).",
      lecturaMin: 14,
      bloques: [
        {
          kind: "h3",
          texto: "U01 InterfacesFuncionalesIntro",
        },
        {
          kind: "p",
          texto: "Interfaz SAM en otro archivo del mismo paquete (divide).",
        },
        {
          kind: "code",
          archivo: "U01_InterfacesFuncionalesIntro.java",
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
 * <p><b>Que es SAM?</b> Single Abstract Method: una interfaz con exactamente un metodo
 * abstracto. La lambda es la implementacion de ese metodo sin escribir {@code new ... { }}.</p>
 *
 * <p><b>Demo en este archivo (en orden):</b></p>
 * <ol>
 *   <li>Calculadoras propias (suma, resta, divide) como en la primera clase.</li>
 *   <li>Tipos estandar del JDK: Predicate, Function, Consumer, Supplier.</li>
 * </ol>
 *
 * <p><b>Guion de clase:</b> primero "contrato + lambda = comportamiento". Despues los tipos
 * del JDK que reutilizaras en filter, map, forEach y streams.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 */
public class U01_InterfacesFuncionalesIntro {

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

    /**
     * Parte 1: SAM con interfaces que tu defines (metáfora de la calculadora).
     */
    private static void demostrarCalculadorasPropias() {
        System.out.println("=== Interfaces propias (SAM) ===");

        /**
         * Instancio la interfaz con una lambda: defino las reglas de la operacion.
         * Desde aqui puedo llamar a sumar / resta / dividir como si fuera un objeto util.
         */
        CalculadoraSuma calculadoraSuma = (numero1, numero2) -> numero1 + numero2;
        CalculadoraResta calculadoraResta = (numero1, numero2) -> numero1 - numero2;
        CalculadoraDivide calculadoraDivide = (numero1, numero2) -> numero1 / numero2;

        int resultadoSuma = calculadoraSuma.sumar(2, 6);
        System.out.println("Resultado suma (guardado en variable): " + resultadoSuma);

        System.out.println("Resultado resta: " + calculadoraResta.resta(10, 5));
        System.out.println("Resultado division: " + calculadoraDivide.dividir(100, 10));

        /**
         * Enfoque tradicional sin interfaz funcional: variables sueltas por operacion.
         * Funciona, pero si repites el patron muchas veces generas codigo similar (rompe D.R.Y).
         */
        int numero1 = 2;
        int numero2 = 4;
        int resultadoTradicional = numero1 + numero2;
        System.out.println("Resultado tradicional de suma: " + resultadoTradicional);
        System.out.println();
    }

    /**
     * Parte 2: Java ya trae interfaces funcionales para casos comunes (java.util.function).
     */
    private static void demostrarTiposDelJdk() {
        System.out.println("=== Tipos del JDK (java.util.function) ===");

        /**
         * Predicate<T>  -> pregunta si cumple condicion (test). Uso: filter, removeIf.
         * Function<T,R> -> transforma T en R (apply). Uso: map.
         * Consumer<T>   -> recibe T y no devuelve nada (accept). Uso: forEach.
         * Supplier<T>   -> no recibe nada, produce T (get). Uso: fabricas, valores lazy.
         */
        Predicate<String> esLarga = texto -> texto.length() > 5;
        Function<String, Integer> longitud = String::length;
        Consumer<String> imprimir = texto -> System.out.println(">> " + texto);
        Supplier<Double> aleatorio = Math::random;

        System.out.println("esLarga('lambda'): " + esLarga.test("lambda"));
        System.out.println("longitud('stream'): " + longitud.apply("stream"));
        imprimir.accept("Consumer de ejemplo");
        System.out.println("aleatorio: " + aleatorio.get());
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 LambdaIntro",
        },
        {
          kind: "p",
          texto: "Que es una lambda? Una funcion anonima: un trozo de comportamiento con\r\nparametros y cuerpo, sin declarar una clase nueva. Sintaxis tipica:\r\n(param1, param2) -> expresion o param -> { bloque; }.",
        },
        {
          kind: "p",
          texto: "Contar pares: bucle for vs stream().filter().count() (primera clase).",
        },
        {
          kind: "p",
          texto: "Sumar pares * 10: bucle vs filter + map + reduce (PDF diapos 4-5).",
        },
        {
          kind: "p",
          texto: "Ordenar palabras: clase anonima vs lambda en Comparator (PDF diapos 9).",
        },
        {
          kind: "code",
          archivo: "U01_LambdaIntro.java",
          codigo: `import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class U01_LambdaIntro {

    public static void main(String[] args) {
        demostrarContarParesTradicionalVsFuncional();
        demostrarSumaParesPorDiezTradicionalVsFuncional();
        demostrarComparatorClaseAnonimaVsLambda();
    }

    /**
     * Primera introduccion: mismo resultado, distinto estilo.
     * Lista de ejemplo: (1, 3, 5, 7, 9, 2, 4, 6, 8) -> pares: (2, 4, 6, 8) -> total: 4.
     */
    private static void demostrarContarParesTradicionalVsFuncional() {
        List<Integer> listaNumeros = List.of(1, 3, 5, 7, 9, 2, 4, 6, 8);

        System.out.println("EJEMPLO: contar numeros pares");
        System.out.println("Enfoque tradicional:");

        int totalParesTradicional = 0;
        for (int posicion = 0; posicion < listaNumeros.size(); posicion++) {
            if (listaNumeros.get(posicion) % 2 == 0) {
                totalParesTradicional++;
            }
        }
        System.out.println("En la lista hay " + totalParesTradicional + " pares.\\n");

        System.out.println("Enfoque funcional (lambda + stream):");

        /**
         * Flujo mental del stream:
         * (1, 3, 5, 7, 9, 2, 4, 6, 8) --filter par--> (2, 4, 6, 8) --count--> 4
         *
         * La lambda en filter solo pregunta: "es este numero par?".
         */
        long totalParesFuncional = listaNumeros.stream()
                .filter(numero -> numero % 2 == 0)
                .count();

        System.out.println("En la lista hay " + totalParesFuncional + " pares.\\n");
    }

    /** PDF diapos 4-5: sumar pares * 10 con bucle vs stream. */
    private static void demostrarSumaParesPorDiezTradicionalVsFuncional() {
        List<Integer> listaNumeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);

        System.out.println("EJEMPLO: sumar (pares * 10)");
        System.out.println("Enfoque tradicional:");

        int resultadoImperativo = 0;
        for (int indice = 0; indice < listaNumeros.size(); indice++) {
            if (listaNumeros.get(indice) % 2 == 0) {
                resultadoImperativo += listaNumeros.get(indice) * 10;
            }
        }
        System.out.println("Resultado: " + resultadoImperativo);

        System.out.println("Enfoque funcional:");

        /**
         * Misma idea que contar pares, pero encadenamos transformacion (map) y acumulacion (reduce).
         * filter  -> se quedan los pares
         * map     -> cada par pasa a par * 10
         * reduce  -> los suma (Integer::sum es referencia a metodo; se ve en U01_ReferenciasMetodoIntro)
         */
        int resultadoFuncional = listaNumeros.stream()
                .filter(numero -> numero % 2 == 0)
                .map(numero -> numero * 10)
                .reduce(0, Integer::sum);

        System.out.println("Resultado: " + resultadoFuncional + "\\n");
    }

    /** PDF diapos 9: Comparator con clase anonima vs lambda. */
    private static void demostrarComparatorClaseAnonimaVsLambda() {
        List<String> palabras = new java.util.ArrayList<>(List.of("java", "lambda", "stream", "pf"));

        System.out.println("EJEMPLO: ordenar por longitud de palabra");

        /**
         * Tradicional: clase anonima solo para implementar compare().
         * Mucho codigo para una regla simple (longitud de String).
         */
        Collections.sort(palabras, new Comparator<String>() {
            @Override
            public int compare(String primeraPalabra, String segundaPalabra) {
                return primeraPalabra.length() - segundaPalabra.length();
            }
        });
        System.out.println("Orden con clase anonima: " + palabras);

        palabras = new java.util.ArrayList<>(List.of("java", "lambda", "stream", "pf"));

        /**
         * Lambda: misma regla de negocio, menos ceremonia.
         * El compilador entiende que esto implementa Comparator porque compare es el unico metodo abstracto (SAM).
         */
        Collections.sort(palabras, (primeraPalabra, segundaPalabra) ->
                primeraPalabra.length() - segundaPalabra.length());
        System.out.println("Orden con lambda: " + palabras);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 ProgramacionFuncionalIntro",
        },
        {
          kind: "p",
          texto: "Que es la programacion funcional? Un estilo de programacion donde el calculo\r\nse expresa como composicion de funciones y transformaciones sobre datos, en lugar de\r\nir modificando variables paso a paso con bucles e instrucciones imperativas. No es\r\n\"sin clases ni objetos\": en Java convive con el paradigma orientado a objetos.",
        },
        {
          kind: "p",
          texto: "01-lambda-y-sam/ - expresiones lambda e interfaces funcionales (PDF 6-12)",
        },
        {
          kind: "p",
          texto: "02-streams-api/ - pipelines sobre colecciones (PDF 16-26)",
        },
        {
          kind: "p",
          texto: "03-optional-y-composicion/ - Optional y encadenar funciones (PDF 13-15)",
        },
        {
          kind: "code",
          archivo: "U01_ProgramacionFuncionalIntro.java",
          codigo: `public class U01_ProgramacionFuncionalIntro {

    private U01_ProgramacionFuncionalIntro() {
    }

    public static void main(String[] args) {
        System.out.println("=== UT9 Programacion funcional en Java ===");
        System.out.println("PDF UT9 (repaso): src/ev3/ut9_programacionfuncional/pf/repaso/teoria/01_functional_prog.pdf");
        System.out.println("PDF universidad: src/ev3/ut9_programacionfuncional/pf/repaso/teoria/universidad/");
        System.out.println();
        System.out.println("1. Lambda   -> ev3/ut9_programacionfuncional/pf/lambda/teoria/");
        System.out.println("2. Streams  -> ev3/ut9_programacionfuncional/pf/streams/teoria/");
        System.out.println("3. Optional -> ev3/ut9_programacionfuncional/pf/optional/teoria/");
        System.out.println("4. Principios -> ev3/ut9_programacionfuncional/pf/principios/teoria/");
        System.out.println("5. Repaso   -> ev3/ut9_programacionfuncional/pf/repaso/ejercicios/");
        System.out.println();
        System.out.println("Practicas TPP (paquete = ruta bajo src/):");
        System.out.println("  Sesion1 -> pf/lambda/practicas/valencianaepigtppsesion1/");
        System.out.println("  Sesion2+4 -> pf/streams/practicas/valencianaepigtppsesion2|4/");
        System.out.println("  Sesion3 -> pf/optional/practicas/valencianaepigtppsesion3/");
        System.out.println("  Sesion5 -> pf/repaso/practicas/valencianaepigtppsesion5/");
        System.out.println();
        System.out.println("Lee el JavaDoc de cada *Intro.java antes de ejecutar la demo.");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 ReferenciasMetodoIntro",
        },
        {
          kind: "p",
          texto: "Que es? Forma corta de escribir una lambda cuando el cuerpo solo llama a un\r\nmetodo o constructor que ya existe. Sintaxis: Clase::metodo, objeto::metodo\r\no Clase::new.",
        },
        {
          kind: "p",
          texto: "Tipo 1 - metodo estatico (Integer::parseInt).",
        },
        {
          kind: "p",
          texto: "Tipo 2 - objeto concreto + escalera for / for-each / forEach / ::.",
        },
        {
          kind: "p",
          texto: "Tipo 3 - instancia generica (String::length).",
        },
        {
          kind: "code",
          archivo: "U01_ReferenciasMetodoIntro.java",
          codigo: `import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;

public class U01_ReferenciasMetodoIntro {

    public static void main(String[] args) {
        demostrarTipo1MetodoEstatico();
        demostrarTipo2RecorridoDeLista();
        demostrarTipo3InstanciaGenerica();
        demostrarTipo4Constructor();
        demostrarUsosEnSortYStream();
        demostrarCuandoNoUsarReferencia();
    }

    /**
     * TIPO 1 - Metodo estatico.
     * Lambda simple: texto -> Integer.parseInt(texto)
     * Referencia:     Integer::parseInt
     */
    private static void demostrarTipo1MetodoEstatico() {
        System.out.println();
        System.out.println("TIPO 1: metodo estatico (Integer::parseInt)");

        String numeroTexto = "1406";

        /**
         * Tradicional: llamo al metodo estatico parseInt y uso el Integer resultante.
         */
        Integer numeroTradicional = Integer.parseInt(numeroTexto);
        numeroTradicional += 1406;
        System.out.println("Tradicional (parseInt + suma): " + numeroTradicional);

        /**
         * Tradicional con metodo propio: mismo parseInt, pero con nombre reutilizable.
         */
        System.out.println("Tradicional (metodo convertirTextoNumero): " + convertirTextoNumero("2000"));

        /**
         * Lambda con condicion: aqui NO se puede usar :: porque hay logica extra (length < 10).
         * Contrasta con la referencia pura de abajo.
         */
        Function<String, Integer> convertidorConCondicion = texto ->
                (texto.length() < 10) ? Integer.parseInt(texto) : null;

        System.out.println("Lambda con condicion (2000): " + convertidorConCondicion.apply("2000"));
        System.out.println("Lambda con condicion (1500): " + convertidorConCondicion.apply("1500"));

        /**
         * Referencia: solo delega en parseInt, sin condiciones. Es el atajo de:
         * texto -> Integer.parseInt(texto)
         */
        Function<String, Integer> convertidorReferencia = Integer::parseInt;

        System.out.println("Referencia (2000): " + convertidorReferencia.apply("2000"));
        System.out.println("Referencia (1500): " + convertidorReferencia.apply("1500"));

        /**
         * Salida esperada:
         * TIPO 1: metodo estatico (Integer::parseInt)
         * Tradicional (parseInt + suma): 2812
         * Tradicional (metodo convertirTextoNumero): 2000
         * Lambda con condicion (2000): 2000
         * Lambda con condicion (1500): 1500
         * Referencia (2000): 2000
         * Referencia (1500): 1500
         */
    }

    static Integer convertirTextoNumero(String texto) {
        return Integer.parseInt(texto);
    }

    /**
     * TIPO 2 - Objeto concreto (System.out::println) y escalera de recorridos.
     */
    private static void demostrarTipo2RecorridoDeLista() {
        System.out.println();
        System.out.println("TIPO 2: recorrer lista (for -> for-each -> forEach -> ::)");

        List<String> listaNombres = List.of("Alice", "Bob", "John");

        System.out.println("--- for con indice (control total) ---");

        /**
         * Enfoque tradicional junior: controlas indice, condicion de parada y acceso con get().
         */
        for (int posicion = 0; posicion < listaNombres.size(); posicion++) {
            System.out.println("Posicion " + posicion + " - nombre: " + listaNombres.get(posicion));
        }

        System.out.println("--- for-each (menos ruido, misma idea) ---");

        /**
         * for-each: recorre cada elemento sin manejar el indice manualmente.
         *
         * IMPORTANTE: la variable "nombre" es una COPIA de cada String de la lista.
         * Aunque hagas nombre = nombre + " sufijo", NO modificas la lista ni los textos
         * originales (String es inmutable y la lista es inmutable con List.of).
         */
        for (String nombre : listaNombres) {
            System.out.println("Nombre: " + nombre);
        }

        System.out.println("--- forEach con lambda ---");

        /**
         * Enfoque funcional: la coleccion aplica una accion por elemento (Consumer).
         * Sacrificas control fino del indice a cambio de codigo mas declarativo (DRY).
         */
        listaNombres.forEach(nombre -> System.out.println(nombre));

        System.out.println("--- forEach con referencia (maxima simplificacion) ---");

        /**
         * System.out::println = "usa println de este objeto concreto".
         * Equivalente a la lambda de arriba cuando solo imprimes el parametro tal cual.
         */
        listaNombres.forEach(System.out::println);

        /**
         * Salida esperada (resumen):
         * Posicion 0 - nombre: Alice
         * Posicion 1 - nombre: Bob
         * Posicion 2 - nombre: John
         * Nombre: Alice
         * Nombre: Bob
         * Nombre: John
         * Alice, Bob, John (lambda)
         * Alice, Bob, John (referencia)
         */
    }

    /**
     * TIPO 3 - Instancia generica: String::length
     */
    private static void demostrarTipo3InstanciaGenerica() {
        System.out.println();
        System.out.println("TIPO 3: instancia generica (String::length)");

        Function<String, Integer> conLambda = texto -> texto.length();
        Function<String, Integer> conReferencia = String::length;

        String palabra = "stream";

        System.out.println("Con lambda:     " + conLambda.apply(palabra));
        System.out.println("Con referencia: " + conReferencia.apply(palabra));

        /**
         * Salida esperada:
         * Con lambda:     6
         * Con referencia: 6
         */
    }

    /**
     * TIPO 4 - Constructor: ArrayList::new
     */
    private static void demostrarTipo4Constructor() {
        System.out.println();
        System.out.println("TIPO 4: constructor (ArrayList::new)");

        Supplier<ArrayList<String>> conLambda = () -> new ArrayList<>();
        Supplier<ArrayList<String>> conReferencia = ArrayList::new;

        ArrayList<String> listaLambda = conLambda.get();
        ArrayList<String> listaReferencia = conReferencia.get();

        listaLambda.add("creada con lambda");
        listaReferencia.add("creada con ::new");

        System.out.println("Con lambda:     " + listaLambda);
        System.out.println("Con referencia: " + listaReferencia);

        /**
         * Salida esperada:
         * Con lambda:     [creada con lambda]
         * Con referencia: [creada con ::new]
         */
    }

    /** Reutiliza tipos 1 y 3 en sort y stream (lo veras en ejercicios y en U01_LambdaIntro). */
    private static void demostrarUsosEnSortYStream() {
        System.out.println();
        System.out.println("USOS HABITUALES: sort y stream");

        List<String> palabras = new ArrayList<>(List.of("stream", "java", "lambda", "pf"));
        palabras.sort(Comparator.comparing(String::length));
        System.out.println("Orden por longitud: " + palabras);

        List<String> textos = List.of("  hola ", "  mundo ");
        List<String> normalizados = textos.stream()
                .map(String::trim)
                .map(String::toUpperCase)
                .toList();
        System.out.println("Textos normalizados: " + normalizados);

        int suma = List.of(1, 2, 3, 4).stream().reduce(0, Integer::sum);
        System.out.println("Suma con Integer::sum: " + suma);

        /**
         * Salida esperada:
         * Orden por longitud: [pf, java, stream, lambda]
         * Textos normalizados: [HOLA, MUNDO]
         * Suma con Integer::sum: 10
         */
    }

    /** Contraejemplo: logica extra -> lambda obligatoria. */
    private static void demostrarCuandoNoUsarReferencia() {
        System.out.println();
        System.out.println("CUANDO NO USAR :: (quedarse con lambda)");

        List<String> nombres = List.of("Ana", "Luis", "Eva");

        nombres.forEach(nombre -> System.out.println(">> " + nombre));

        Comparator<String> criterioExtra = (primera, segunda) ->
                (primera.length() + 1) - (segunda.length() + 1);

        List<String> copia = new ArrayList<>(nombres);
        copia.sort(criterioExtra);
        System.out.println("Orden con logica extra: " + copia);

        /**
         * Salida esperada:
         * >> Ana
         * >> Luis
         * >> Eva
         * Orden con logica extra: [Ana, Eva, Luis]
         */
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio10 SortIgnoreCase",
          dificultad: "Medio",
          enunciado: "Ejercicio 10 (Lambda y SAM): orden sin distinguir mayusculas.\r\n\r\nProposito:\r\nAplicar compareToIgnoreCase para ordenacion alfabetica case-insensitive, comun en listas de nombres propios o etiquetas.\r\n\r\nObjetivos de aprendizaje:\r\n  - Usar compareToIgnoreCase en lambda Comparator.\r\n  - Ordenar ciudades con distinta capitalizacion.\r\n  - Verificar orden alfabetico real (Almeria antes que barcelona).\r\n\r\nTu tarea:\r\nOrdena ciudades ignorando mayusculas con Collections.sort y compareToIgnoreCase. Imprime",
          solucion: `// ArrayList importada porque removeIf y sort modifican la lista original, no una copia.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class Ejercicio10_SortIgnoreCase_RESUELTO {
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
        {
          kind: "ejercicio",
          titulo: "Ejercicio11 UniPredicateStringIsEmpty",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja2 ej.1): Predicate String isEmpty.\r\n\r\nProposito:\r\nElegir referencia compatible con Predicate y contrastar con lambda.\r\n\r\nOrigen:\r\n  TPP Hoja2 ej.1\r\n\r\nTu tarea:\r\nDeclara Predicate con String::isEmpty y lambda; test con cadena vacia y no vacia.\r\n\r\nSalida esperada al ejecutar main:\r\nfalse\r\ntrue",
          solucion: `// interfaz SAM booleana
import java.util.function.Predicate;

public class Ejercicio11_UniPredicateStringIsEmpty_RESUELTO {
    public static void main(String[] args) {
        // referencia a metodo de instancia
        Predicate<String> conReferencia = String::isEmpty;
        // lambda equivalente
        Predicate<String> conLambda = texto -> texto.isEmpty();
        // cadena vacia
        System.out.println(conReferencia.test(""));
        // cadena no vacia
        System.out.println(conLambda.test("java"));
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio12 UniPredicateCharacterMayus",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja2 ej.2): Predicate Character mayuscula.\r\n\r\nProposito:\r\nMetodo estatico Character::isUpperCase como Predicate.\r\n\r\nOrigen:\r\n  TPP Hoja2 ej.2\r\n\r\nTu tarea:\r\nReferencia y lambda; probar 'A' y 'a'.\r\n\r\nSalida esperada al ejecutar main:\r\ntrue\r\nfalse",
          solucion: `// Predicate sobre Character
import java.util.function.Predicate;

public class Ejercicio12_UniPredicateCharacterMayus_RESUELTO {
    public static void main(String[] args) {
        // metodo estatico
        Predicate<Character> ref = Character::isUpperCase;
        // lambda
        Predicate<Character> lam = c -> Character.isUpperCase(c);
        // mayuscula
        System.out.println(ref.test('A'));
        // minuscula
        System.out.println(lam.test('a'));
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio13 UniFunctionStringLength",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja2 ej.3): Function String length.\r\n\r\nProposito:\r\nString::length como Function<String,Integer>.\r\n\r\nOrigen:\r\n  TPP Hoja2 ej.3\r\n\r\nTu tarea:\r\nAmbas formas; apply a dos cadenas.\r\n\r\nSalida esperada al ejecutar main:\r\n4\r\n10",
          solucion: `// Function String a Integer
import java.util.function.Function;

public class Ejercicio13_UniFunctionStringLength_RESUELTO {
    public static void main(String[] args) {
        // referencia
        Function<String, Integer> ref = String::length;
        // lambda
        Function<String, Integer> lam = t -> t.length();
        // java
        System.out.println(ref.apply("java"));
        // functional
        System.out.println(lam.apply("functional"));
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
      orden: 32,
      titulo: "Streams",
      resumen: "Que son? Operaciones terminales que preguntan algo sobre el stream sin\r\nconstruir necesariamente una lista nueva:",
      lecturaMin: 25,
      bloques: [
        {
          kind: "h3",
          texto: "U01 StreamsBusquedaIntro",
        },
        {
          kind: "p",
          texto: "Que son? Operaciones terminales que preguntan algo sobre el stream sin\r\nconstruir necesariamente una lista nueva:",
        },
        {
          kind: "p",
          texto: "findFirst / findAny - devuelven Optional con un elemento.",
        },
        {
          kind: "p",
          texto: "anyMatch - existe al menos uno que cumple?",
        },
        {
          kind: "p",
          texto: "allMatch - todos cumplen?",
        },
        {
          kind: "code",
          archivo: "U01_StreamsBusquedaIntro.java",
          codigo: `import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class U01_StreamsBusquedaIntro {

    public static void main(String[] args) {
        Random rnd = new Random(0);
        List<Integer> muestra = Stream.generate(() -> rnd.nextInt(10))
                .limit(20)
                .collect(Collectors.toList());

        System.out.println("Muestra: " + muestra);

        Optional<Integer> primero = muestra.stream()
                .filter(numero -> numero > 5)
                .findFirst();
        System.out.println("findFirst > 5: " + primero);

        boolean alguno = muestra.stream().anyMatch(numero -> numero > 5);
        boolean todosNegativos = muestra.stream().allMatch(numero -> numero < 0);
        boolean ningunoNegativo = muestra.stream().noneMatch(numero -> numero < 0);

        System.out.println("anyMatch > 5: " + alguno);
        System.out.println("allMatch < 0: " + todosNegativos);
        System.out.println("noneMatch < 0: " + ningunoNegativo);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 StreamsFundamentosIntro",
        },
        {
          kind: "p",
          texto: "Que es un Stream? Una secuencia de elementos sobre la que encadenas\r\noperaciones (filtrar, transformar, ordenar...) sin escribir bucles explicitos. No\r\nalmacena datos como una List: es un pipeline que recorre la fuente bajo demanda.",
        },
        {
          kind: "p",
          texto: "Menos listas temporales y menos indices manuales.",
        },
        {
          kind: "p",
          texto: "Cada operacion tiene nombre (filter, map, sorted): el codigo se lee como frase.",
        },
        {
          kind: "p",
          texto: "Facilita reutilizar patrones y reducir errores off-by-one en bucles.",
        },
        {
          kind: "code",
          archivo: "U01_StreamsFundamentosIntro.java",
          codigo: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

public class U01_StreamsFundamentosIntro {

    public static void main(String[] args) {
        List<String> nombres = List.of("Alice", "Bob", "John", "Jane");

        System.out.println("--- Imperativo ---");
        System.out.println(filtrarImperativo(nombres));

        System.out.println("--- Stream ---");
        System.out.println(filtrarConStream(nombres));
    }

    private static List<String> filtrarImperativo(List<String> nombres) {
        List<String> nombresFiltrados = new ArrayList<>();
        for (String nombre : nombres) {
            if (nombre.startsWith("J")) {
                nombresFiltrados.add(nombre);
            }
        }
        Collections.sort(nombresFiltrados);
        List<String> listaResultado = new ArrayList<>();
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
          texto: "U01 StreamsGeneracionIntro",
        },
        {
          kind: "p",
          texto: "Que es la fuente de un stream? Cualquier origen de datos de la que obtienes\r\nun Stream: una coleccion (list.stream()), valores sueltos\r\n(Stream.of), un array (Arrays.stream), o secuencias generadas\r\n(iterate, generate).",
        },
        {
          kind: "p",
          texto: "Stream.of - cantidad finita conocida de elementos.",
        },
        {
          kind: "p",
          texto: "Arrays.stream - partir de array primitivo u objeto.",
        },
        {
          kind: "p",
          texto: "Stream.iterate - secuencia por regla (ej. n, n+1, n+2...); suele ir con limit.",
        },
        {
          kind: "code",
          archivo: "U01_StreamsGeneracionIntro.java",
          codigo: `import java.util.Arrays;
import java.util.stream.Stream;

public class U01_StreamsGeneracionIntro {

    public static void main(String[] args) {
        Stream<Integer> deValores = Stream.of(1, 2, 3, 4, 5);
        System.out.print("Stream.of: ");
        deValores.forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        int[] numbers = {1, 2, 3, 4, 5};
        System.out.print("Arrays.stream: ");
        Arrays.stream(numbers).forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Stream.iterate (5 numeros): ");
        Stream.iterate(1, numero -> numero + 1).limit(5).forEach(numero -> System.out.print(numero + " "));
        System.out.println();

        System.out.print("Stream.generate (3 aleatorios): ");
        Stream.generate(Math::random).limit(3).forEach(r -> System.out.printf("%.3f ", r));
        System.out.println();
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 StreamsOperacionesIntermediasIntro",
        },
        {
          kind: "p",
          texto: "Que son? Pasos del pipeline que transforman el stream pero no lo cierran:\r\ndevuelven otro Stream. Son lazy (perezosas): no hacen trabajo hasta una terminal.",
        },
        {
          kind: "p",
          texto: "filter - se queda con elementos que cumplen condicion.",
        },
        {
          kind: "p",
          texto: "map - transforma cada elemento (uno a uno).",
        },
        {
          kind: "p",
          texto: "flatMap - aplana estructuras anidadas (List de List -> stream plano).",
        },
        {
          kind: "code",
          archivo: "U01_StreamsOperacionesIntermediasIntro.java",
          codigo: `import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class U01_StreamsOperacionesIntermediasIntro {

    public static void main(String[] args) {
        List<String> nombres = List.of("Ana Lopez", "Bob", "Ana Garcia", "Carlos", "Ana");

        List<String> troceado = nombres.stream()
                .filter(texto -> texto.contains(" "))
                .distinct()
                .limit(2)
                .collect(Collectors.toList());
        System.out.println("filter + distinct + limit: " + troceado);

        List<Integer> longitudes = nombres.stream()
                .map(String::length)
                .collect(Collectors.toList());
        System.out.println("map length: " + longitudes);

        List<List<Integer>> anidadas = Arrays.asList(
                Arrays.asList(1, 5, 9),
                Arrays.asList(6, 8, 11));
        List<Integer> cuadrados = anidadas.stream()
                .flatMap(listaInterna -> listaInterna.stream())
                .map(numero -> numero * numero)
                .collect(Collectors.toList());
        System.out.println("flatMap + map cuadrado: " + cuadrados);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 StreamsParalelosIntro",
        },
        {
          kind: "p",
          texto: "Que es? Un stream que puede procesar trozos de datos en paralelo usando\r\nel ForkJoinPool interno de Java. La API es casi identica a stream().",
        },
        {
          kind: "p",
          texto: "En listas pequenas el coste de coordinar hilos puede hacerlo mas lento.",
        },
        {
          kind: "p",
          texto: "Si map/reduce mutan estado compartido, hay condiciones de carrera.",
        },
        {
          kind: "p",
          texto: "El orden puede no ser determinista si dependes de side effects.",
        },
        {
          kind: "code",
          archivo: "U01_StreamsParalelosIntro.java",
          codigo: `import java.util.List;

public class U01_StreamsParalelosIntro {

    public static void main(String[] args) {
        List<Integer> numeros = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        int sumaSecuencial = numeros.stream()
                .map(numero -> numero * numero)
                .reduce(0, Integer::sum);

        int sumaParalela = numeros.parallelStream()
                .map(numero -> numero * numero)
                .reduce(0, Integer::sum);

        System.out.println("Secuencial: " + sumaSecuencial);
        System.out.println("Paralelo:   " + sumaParalela);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 StreamsPerezaIntro",
        },
        {
          kind: "p",
          texto: "Que es la pereza en streams? Las operaciones intermedias (filter, map, peek)\r\nno recorren datos al definirlas. Solo cuando llamas una operacion terminal (count,\r\ncollect, forEach...) Java ejecuta el pipeline completo.",
        },
        {
          kind: "p",
          texto: "Por que existe? Permite fusionar pasos y evitar trabajo innecesario: si\r\nbuscas el primer elemento que cumple condicion, no hace falta procesar el resto de\r\nla lista (short-circuit).",
        },
        {
          kind: "p",
          texto: "Frente al enfoque tradicional: en un for, cada linea se ejecuta en el\r\nmomento en que la escribes. En un stream mal construido puedes pensar que ya corrio\r\nfilter cuando aun no ha pasado nada; hay que recordar: sin terminal, no hay recorrido.",
        },
        {
          kind: "p",
          texto: "peek: operacion intermedia de depuracion; observa elementos cuando el\r\nstream realmente se ejecuta (al llegar la terminal).",
        },
        {
          kind: "code",
          archivo: "U01_StreamsPerezaIntro.java",
          codigo: `import java.util.List;

public class U01_StreamsPerezaIntro {

    public static void main(String[] args) {
        List<String> nombres = List.of("Ana", "Bob", "Carlos", "Diana");

        System.out.println("Cadena perezosa (sin terminal aun no ejecuta efectos):");
        var stream = nombres.stream()
                .peek(nombre -> System.out.println("  peek: " + nombre))
                .filter(nombre -> nombre.length() > 3);

        System.out.println("Llamando terminal count...");
        long total = stream.count();
        System.out.println("count = " + total);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 StreamsReduceIntro",
        },
        {
          kind: "p",
          texto: "Que son operaciones terminales? Cierran el pipeline y producen un resultado\r\nconcreto: un numero, un boolean, una List, un String...",
        },
        {
          kind: "p",
          texto: "reduce: combina todos los elementos en un solo valor acumulando (suma,\r\nproducto, max...). Recibe identidad inicial y funcion acumuladora\r\n(acumulador, elemento) -> ....",
        },
        {
          kind: "p",
          texto: "collect: materializa el stream en una estructura: toList(),\r\njoining(\"-\"), groupingBy... Es la forma idiomatica de \"guardar\r\nresultados\" sin mutar listas externas con forEach+add.",
        },
        {
          kind: "p",
          texto: "Por que reduce/collect frente a un acumulador manual? Expresas la agregacion\r\nen una linea; menos variables mutables; alinea con RA6 (operaciones agregadas).",
        },
        {
          kind: "code",
          archivo: "U01_StreamsReduceIntro.java",
          codigo: `import java.util.List;
import java.util.stream.Collectors;

public class U01_StreamsReduceIntro {

    public static void main(String[] args) {
        List<Integer> numeros = List.of(1, 2, 3, 4, 5, 6, 7, 8);

        int suma = numeros.stream().reduce(0, (acumulador, elemento) -> acumulador + elemento);
        System.out.println("Suma reduce: " + suma);

        int sumaParesX10 = numeros.stream()
                .filter(numero -> numero % 2 == 0)
                .map(numero -> numero * 10)
                .reduce(0, Integer::sum);
        System.out.println("Suma pares*10: " + sumaParesX10);

        String unidos = numeros.stream()
                .map(String::valueOf)
                .collect(Collectors.joining("-"));
        System.out.println("joining: " + unidos);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio10 MapUpperAll",
          dificultad: "Medio",
          enunciado: "Ejercicio 10 (Streams API): map toUpperCase a todos.\r\n\r\nProposito:\r\nTransformacion uniforme de coleccion de strings a mayusculas preservando estructura de lista.\r\n\r\nObjetivos de aprendizaje:\r\n  - map(String::toUpperCase).\r\n  - collect nueva lista.\r\n  - Imprimir resultado.\r\n\r\nTu tarea:\r\nConvierte todos los nombres a mayusculas con stream e imprime la nueva lista.\r\n\r\nSalida esperada al ejecutar main:\r\n[ANA, BOB, CARA]",
          solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class Ejercicio10_MapUpperAll_RESUELTO {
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
        {
          kind: "ejercicio",
          titulo: "Ejercicio11 UniNoneMatchSinPares",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja2 bloque2 ej.3): noneMatch sin pares.\r\n\r\nProposito:\r\nnoneMatch sobre lista solo impares.\r\n\r\nOrigen:\r\n  TPP Hoja2 bloque2 ej.3\r\n\r\nTu tarea:\r\nComprobar si ningun elemento es par.\r\n\r\nSalida esperada al ejecutar main:\r\ntrue",
          solucion: `// asList
import java.util.Arrays;
// lista
import java.util.List;

public class Ejercicio11_UniNoneMatchSinPares_RESUELTO {
    public static void main(String[] args) {
        // impares
        java.util.List<Integer> nums = java.util.Arrays.asList(1, 3, 5, 7);
        // noneMatch
        boolean noneEven = nums.stream().noneMatch(n -> n % 2 == 0);
        // lista
        System.out.println(nums);
        // true
        System.out.println(noneEven);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio12 UniDistinctFilterCountPares",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja2 bloque2 ej.6): distinct filter count pares.\r\n\r\nProposito:\r\ndistinct + filter pares + count.\r\n\r\nOrigen:\r\n  TPP Hoja2 bloque2 ej.6\r\n\r\nTu tarea:\r\nContar pares distintos en lista con repetidos.\r\n\r\nSalida esperada al ejecutar main:\r\nCantidad de numeros pares distintos: 2",
          solucion: `// asList
import java.util.Arrays;
// lista
import java.util.List;

public class Ejercicio12_UniDistinctFilterCountPares_RESUELTO {
    public static void main(String[] args) {
        // datos
        java.util.List<Integer> values = java.util.Arrays.asList(1, 2, 2, 3, 4, 4, 5);
        // pipeline
        long total = values.stream().distinct().filter(n -> n % 2 == 0).count();
        // salida
        System.out.println("Cantidad de numeros pares distintos: " + total);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio13 UniFilterSortedCiudades",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja2 bloque2 ej.5): filter sorted ciudades.\r\n\r\nProposito:\r\nCiudades que empiezan por A o G, ordenadas.\r\n\r\nOrigen:\r\n  TPP Hoja2 bloque2 ej.5\r\n\r\nTu tarea:\r\nfilter + sorted + forEach.\r\n\r\nSalida esperada al ejecutar main:\r\nAviles\r\nGijon",
          solucion: `// asList
import java.util.Arrays;
// lista
import java.util.List;

public class Ejercicio13_UniFilterSortedCiudades_RESUELTO {
    public static void main(String[] args) {
        // ciudades
        java.util.List<String> cities = java.util.Arrays.asList("Oviedo", "Gijon", "Aviles", "Mieres");
        // cabecera
        System.out.println("Ciudades que empiezan por A o G, ordenadas:");
        // pipeline
        cities.stream().filter(c -> c.startsWith("A") || c.startsWith("G")).sorted().forEach(System.out::println);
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
      orden: 33,
      titulo: "Optional",
      resumen: "Que es composicion? Unir funciones, comparadores o predicados pequenos en\r\nreglas mas grandes sin reescribir la logica entera cada vez.",
      lecturaMin: 9,
      bloques: [
        {
          kind: "h3",
          texto: "U01 ComposicionFuncionalIntro",
        },
        {
          kind: "p",
          texto: "Que es composicion? Unir funciones, comparadores o predicados pequenos en\r\nreglas mas grandes sin reescribir la logica entera cada vez.",
        },
        {
          kind: "p",
          texto: "Function: andThen aplica f despues de g (f(g(x)));\r\ncompose aplica g antes de f. Orden distinto: conviene nombrarlos en voz alta.",
        },
        {
          kind: "p",
          texto: "Comparator: comparing elige clave; thenComparing desempata;\r\nreversed invierte orden. Sustituye comparadores manuales largos en sort.",
        },
        {
          kind: "p",
          texto: "Predicate: and, or, negate combinan condiciones\r\nreutilizables (ej. \"blanco\" y \"barato\").",
        },
        {
          kind: "code",
          archivo: "U01_ComposicionFuncionalIntro.java",
          codigo: `import java.util.Comparator;
import java.util.function.Function;
import java.util.function.Predicate;

public class U01_ComposicionFuncionalIntro {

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
    }

    public static void main(String[] args) {
        Function<Integer, Integer> incrementar = valor -> valor + 1;
        Function<Integer, Integer> duplicar = valor -> valor * 2;
        Function<Integer, Integer> incrementarDespuesDuplicar = incrementar.andThen(duplicar);
        Function<Integer, Integer> duplicarDespuesIncrementar = incrementar.compose(duplicar);

        System.out.println("andThen duplicar(incrementar(1)): " + incrementarDespuesDuplicar.apply(1));
        System.out.println("compose incrementar(duplicar(1)): " + duplicarDespuesIncrementar.apply(1));

        Coche cocheBlancoBarato = new Coche("white", 15000, 90);
        Coche cocheNegroCaro = new Coche("black", 25000, 120);
        Coche cocheBlancoMedio = new Coche("white", 18000, 100);

        Comparator<Coche> porPrecioYHp = Comparator
                .comparing(Coche::precio)
                .reversed()
                .thenComparing(Coche::hp);

        java.util.List<Coche> coches = java.util.Arrays.asList(cocheBlancoBarato, cocheNegroCaro, cocheBlancoMedio);
        java.util.List<Coche> ordenados = new java.util.ArrayList<>(coches);
        ordenados.sort(porPrecioYHp);
        System.out.println("Orden coche: " + ordenados);

        Predicate<Coche> esBlanco = coche -> "white".equals(coche.color());
        Predicate<Coche> noBlancoBarato = esBlanco.negate().and(coche -> coche.precio() < 20000);

        System.out.println("cocheBlancoBarato cumple noBlancoBarato: " + noBlancoBarato.test(cocheBlancoBarato));
        System.out.println("cocheNegroCaro cumple noBlancoBarato: " + noBlancoBarato.test(cocheNegroCaro));
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 OptionalIntro",
        },
        {
          kind: "p",
          texto: "Que es Optional? Un contenedor que puede llevar un valor o estar vacio.\r\nRepresenta explicitamente \"puede que no haya dato\" sin usar null en APIs publicas.",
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
          texto: "Menos olvidos de comprobar null antes de usar un resultado.",
        },
        {
          kind: "code",
          archivo: "U01_OptionalIntro.java",
          codigo: `import java.util.Optional;

public class U01_OptionalIntro {

    public static void main(String[] args) {
        Optional<String> conValor = Optional.of("hello");
        Optional<String> vacio = Optional.empty();

        System.out.println("isPresent: " + conValor.isPresent());
        if (conValor.isPresent()) {
            System.out.println("get: " + conValor.get());
        }

        System.out.println("orElse en vacio: " + vacio.orElse("Default value"));

        Optional<Integer> longitud = conValor.map(String::length);
        System.out.println("map length: " + longitud.orElse(-1));

        Optional<String> email = buscarEmail("ana");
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
          kind: "ejercicio",
          titulo: "Ejercicio10 IfPresentOrElse",
          dificultad: "Medio",
          enunciado: "Ejercicio 10 (Optional): ifPresentOrElse.\r\n\r\nProposito:\r\nEjecutar accion distinta segun presencia o ausencia de valor sin if/else explicito sobre isPresent.\r\n\r\nObjetivos de aprendizaje:\r\n  - Optional con valor.\r\n  - ifPresentOrElse Consumer, Runnable.\r\n  - Probar tambien Optional empty.\r\n\r\nTu tarea:\r\nCon dato presente imprime \"Valor: PF\"; con empty imprime \"vacio\". Usa ifPresentOrElse en ambos casos.\r\n\r\nSalida esperada al ejecutar main:\r\nValor: PF\r\nvacio",
          solucion: `// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class Ejercicio10_IfPresentOrElse_RESUELTO {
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
        {
          kind: "ejercicio",
          titulo: "Ejercicio11 UniPredicateDeMorgan",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja3 ej.3): Predicate De Morgan.\r\n\r\nProposito:\r\nComprobar leyes De Morgan con Predicate.\r\n\r\nOrigen:\r\n  TPP Hoja3 ej.3\r\n\r\nTu tarea:\r\np: x>5, q: par; mostrar equivalencias para varios x.\r\n\r\nSalida esperada al ejecutar main:\r\n(tabla booleana)",
          solucion: `// Predicate
import java.util.function.Predicate;

public class Ejercicio11_UniPredicateDeMorgan_RESUELTO {
    public static void main(String[] args) {
        // p
        java.util.function.Predicate<Integer> p = x -> x > 5;
        // q
        java.util.function.Predicate<Integer> q = x -> x % 2 == 0;
        // casos
        int[] valores = {3, 4, 6, 9, 10};
        // bucle
        for (int x : valores) {
        // ley1
            System.out.println("x=" + x + " !(p&&q)= " + p.and(q).negate().test(x) + " !p||!q= " + (p.negate().or(q.negate()).test(x)));
        // ley2
            System.out.println("x=" + x + " !(p||q)= " + p.or(q).negate().test(x) + " !p&&!q= " + (p.negate().and(q.negate()).test(x)));
        // fin bucle
        }
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio12 UniConsumerAndThenOrden",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja3 ej.4): Consumer andThen orden.\r\n\r\nProposito:\r\nOrden importa en Consumer.andThen.\r\n\r\nOrigen:\r\n  TPP Hoja3 ej.4\r\n\r\nTu tarea:\r\nprint con prefijo y upper; comparar orden.\r\n\r\nSalida esperada al ejecutar main:\r\n(dos salidas distintas)",
          solucion: `// Consumer
import java.util.function.Consumer;

public class Ejercicio12_UniConsumerAndThenOrden_RESUELTO {
    public static void main(String[] args) {
        // print
        java.util.function.Consumer<String> print = s -> System.out.print("<<" + s + ">>");
        // upper
        java.util.function.Consumer<String> upper = s -> System.out.println(s.toUpperCase());
        // dato
        String texto = "hola";
        // cabecera
        System.out.println("printThenUpper:");
        // orden1
        print.andThen(upper).accept(texto);
        // cabecera2
        System.out.println("upperThenPrint:");
        // orden2
        upper.andThen(print).accept(texto);
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio13 UniComparatorNullsLast",
          dificultad: "Medio",
          enunciado: "Ejercicio universidad (TPP Hoja3 ej.7): Comparator nullsLast.\r\n\r\nProposito:\r\nOrdenar cadenas por longitud con null al final.\r\n\r\nOrigen:\r\n  TPP Hoja3 ej.7\r\n\r\nTu tarea:\r\nComparator.nullsLast(byLength).\r\n\r\nSalida esperada al ejecutar main:\r\n[pf, java, stream, null]",
          solucion: `// mutable
import java.util.ArrayList;
// Comparator
import java.util.Comparator;
// List
import java.util.List;

public class Ejercicio13_UniComparatorNullsLast_RESUELTO {
    public static void main(String[] args) {
        // lista
        java.util.ArrayList<String> palabras = new java.util.ArrayList<>();
        // datos
        palabras.add("stream"); palabras.add(null); palabras.add("java"); palabras.add("pf");
        // by length
        java.util.Comparator<String> porLongitud = java.util.Comparator.comparing(s -> s.length());
        // nulls last
        palabras.sort(java.util.Comparator.nullsLast(porLongitud));
        // salida
        System.out.println(palabras);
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
      orden: 34,
      titulo: "Principios funcionales",
      resumen: "Que es currying? Transformar una funcion de varios argumentos f(a,b) en\r\nuna cadena de funciones de un argumento: f(a) devuelve una funcion que recibe b.\r\nEn no",
      lecturaMin: 27,
      bloques: [
        {
          kind: "h3",
          texto: "U01 CurrificacionIntro",
        },
        {
          kind: "p",
          texto: "Que es currying? Transformar una funcion de varios argumentos f(a,b) en\r\nuna cadena de funciones de un argumento: f(a) devuelve una funcion que recibe b.\r\nEn notacion: f(A,B) -> C se escribe f(A) -> (B -> C).",
        },
        {
          kind: "p",
          texto: "Por que se usa en lenguajes funcionales? Todas las funciones tienen un\r\nsolo parametro; facilita composicion y reutilizacion parcial (fijar a y obtener\r\nuna funcion que solo falta b).",
        },
        {
          kind: "p",
          texto: "En Java: no hay currying nativo; se simula con Function anidadas\r\no metodos que devuelven funciones (sumarN).",
        },
        {
          kind: "p",
          texto: "Ventaja pedagogica: conecta con HOF y con patrones como \"sumarUno =\r\nsumarN.apply(1)\".",
        },
        {
          kind: "code",
          archivo: "U01_CurrificacionIntro.java",
          codigo: `import java.util.function.Function;

public class U01_CurrificacionIntro {

    public static int suma(int sumandoA, int sumandoB) {
        return sumandoA + sumandoB;
    }

    public static Function<Integer, Function<Integer, Integer>> sumaCurry() {
        return sumandoA -> sumandoB -> sumandoA + sumandoB;
    }

    public static void main(String[] args) {
        System.out.println("suma(2,3): " + suma(2, 3));

        Function<Integer, Integer> suma2 = sumaCurry().apply(2);
        System.out.println("sumaCurry apply 2 then 3: " + suma2.apply(3));

        Function<Integer, Function<Integer, Integer>> sumarN = incremento -> valor -> valor + incremento;
        Function<Integer, Integer> sumarUno = sumarN.apply(1);
        System.out.println("sumarUno(5): " + sumarUno.apply(5));
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 FuncionesOrdenSuperiorIntro",
        },
        {
          kind: "p",
          texto: "Que es una funcion de orden superior (HOF)? Una funcion que recibe otra\r\nfuncion como parametro, o que devuelve una funcion como resultado.",
        },
        {
          kind: "p",
          texto: "Que es \"funcion de primera clase\"? Las funciones se tratan como valores:\r\nlas guardas en variables, las pasas a metodos, las devuelves. En Java esto llego\r\nde forma explicita con lambda e interfaces funcionales.",
        },
        {
          kind: "p",
          texto: "Por que se usa? Parametrizas comportamiento: un mismo metodo\r\ncheckNumberFor puede probar \"mayor que 3\", \"par\", etc. cambiando solo el\r\nPredicate que le pasas.",
        },
        {
          kind: "p",
          texto: "Ventaja frente a copiar-pegar ifs: menos duplicacion; reglas reutilizables;\r\ncodigo alineado con streams (filter recibe Predicate).",
        },
        {
          kind: "code",
          archivo: "U01_FuncionesOrdenSuperiorIntro.java",
          codigo: `import java.util.function.Function;
import java.util.function.Predicate;

public class U01_FuncionesOrdenSuperiorIntro {

    public static boolean checkNumberFor(double valor, Predicate<Double> pred) {
        return pred.test(valor);
    }

    public static void main(String[] args) {
        System.out.println("checkNumberFor(3.5, n>3): "
                + checkNumberFor(3.5, valor -> valor > 3.0));

        Function<Integer, Function<Integer, Integer>> sumarN = incremento -> valor -> valor + incremento;
        Function<Integer, Integer> sumarUno = sumarN.apply(1);

        Function<String, Integer> textoAEntero = Integer::parseInt;
        Function<Integer, Integer> incrementarUno = numero -> numero + 1;

        System.out.println("textoAEntero: " + textoAEntero.apply("3"));
        System.out.println("sumarUno: " + sumarUno.apply(6));
        System.out.println("incrementarUno: " + incrementarUno.apply(6));
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 FuncionesPurasyInmutabilidadIntro",
        },
        {
          kind: "p",
          texto: "Que es una funcion pura? Depende solo de sus parametros, no lee ni modifica\r\nestado global, y no produce efectos secundarios (imprimir, escribir fichero, mutar\r\nlistas externas). Misma entrada -> misma salida siempre.",
        },
        {
          kind: "p",
          texto: "Que es inmutabilidad? Datos que no cambian despues de crearse. List.of\r\ndevuelve lista inmutable; transformar con stream+collect crea otra lista en lugar\r\nde alterar la original.",
        },
        {
          kind: "p",
          texto: "Por que importa en PF? Codigo mas facil de razonar, testear y paralelizar.\r\nSi no hay estado compartido mutando, dos hilos no se pisan.",
        },
        {
          kind: "p",
          texto: "Anti-patron mostrado: forEach que hace add en lista externa. Funciona en\r\nsecuencial pero es fragil y incorrecto en parallelStream.",
        },
        {
          kind: "code",
          archivo: "U01_FuncionesPurasyInmutabilidadIntro.java",
          codigo: `import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class U01_FuncionesPurasyInmutabilidadIntro {

    public static int cuadrado(int x) {
        return x * x;
    }

    private static int contadorGlobal = 0;

    public static int fImpura() {
        return 2 * contadorGlobal;
    }

    public static void gImpura() {
        contadorGlobal++;
    }

    public static void main(String[] args) {
        System.out.println("Pura cuadrado(5): " + cuadrado(5));

        List<String> nombres = List.of("ana", "bob");
        List<String> mal = new ArrayList<>();
        nombres.stream()
                .map(String::toUpperCase)
                .forEach(mal::add);
        System.out.println("Impuro (forEach + add externo): " + mal);

        List<String> bien = nombres.stream()
                .map(String::toUpperCase)
                .collect(Collectors.toList());
        System.out.println("Preferible collect: " + bien);

        final List<String> inmutable = List.of("John");
        System.out.println("List.of es inmutable: " + inmutable);
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 MonadasIntro",
        },
        {
          kind: "p",
          texto: "Que es una monada (idea practica)? Un patron para encadenar computaciones\r\ncuando cada paso puede \"fallar\" o producir un contexto especial: valor opcional,\r\nasincronia, error... Sin anidar if-null o callbacks infinitos.",
        },
        {
          kind: "p",
          texto: "- valor que puede faltar.",
        },
        {
          kind: "p",
          texto: "- valor que llegara mas tarde (async).",
        },
        {
          kind: "p",
          texto: "Operaciones tipicas: \"envolver\" un valor, \"map\" transformarlo dentro del\r\ncontexto, \"flatMap\" encadenar otro paso que tambien devuelve el contexto.",
        },
        {
          kind: "code",
          archivo: "U01_MonadasIntro.java",
          codigo: `import java.util.Optional;
import java.util.concurrent.CompletableFuture;

public class U01_MonadasIntro {

    public static void main(String[] args) {
        Optional<String> nombre = Optional.of("Ana");
        Optional<String> saludo = nombre.map(texto -> "Hola, " + texto);
        System.out.println("Optional map: " + saludo.orElse("?"));

        CompletableFuture<String> futuro = CompletableFuture
                .supplyAsync(() -> "datos")
                .thenApply(d -> d.toUpperCase());
        System.out.println("CompletableFuture: " + futuro.join());
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 ParadigmaFuncionalIntro",
        },
        {
          kind: "p",
          texto: "Que es el paradigma funcional? Un enfoque donde el programa se entiende\r\ncomo evaluacion de funciones y transformacion de datos inmutables, minimizando\r\nestado mutable y efectos secundarios ocultos.",
        },
        {
          kind: "p",
          texto: "Funciones puras - misma entrada, misma salida; sin sorpresas globales.",
        },
        {
          kind: "p",
          texto: "Inmutabilidad - preferir datos que no cambian (List.of, final).",
        },
        {
          kind: "p",
          texto: "Transparencia referencial - puedo sustituir una expresion por su valor.",
        },
        {
          kind: "code",
          archivo: "U01_ParadigmaFuncionalIntro.java",
          codigo: `public class U01_ParadigmaFuncionalIntro {

    private U01_ParadigmaFuncionalIntro() {
    }

    public static void main(String[] args) {
        System.out.println("=== Principios del paradigma funcional ===");
        System.out.println("Funciones puras e inmutabilidad -> U01_FuncionesPurasyInmutabilidadIntro.java");
        System.out.println("Transparencia referencial        -> U01_TransparenciaReferencialIntro.java");
        System.out.println("Funciones de orden superior      -> U01_FuncionesOrdenSuperiorIntro.java");
        System.out.println("Monadas (Optional, Future)       -> U01_MonadasIntro.java");
        System.out.println("Currying                         -> U01_CurrificacionIntro.java");
        System.out.println("Recursion declarativa            -> U01_RecursionFuncionalIntro.java");
        System.out.println();
        System.out.println("Lee el JavaDoc de cada archivo antes de ejecutar la demo.");
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 RecursionFuncionalIntro",
        },
        {
          kind: "p",
          texto: "Que es? Resolver un problema describiendo el caso base y el caso recursivo\r\n(el problema se reduce a una version mas pequena del mismo problema). En PF puro\r\nsustituye muchos bucles while/for.",
        },
        {
          kind: "p",
          texto: "Por que se usa? Expresividad sobre estructuras recursivas (arboles, listas\r\nenlazadas conceptuales) y definiciones matematicas directas (factorial, fibonacci).",
        },
        {
          kind: "p",
          texto: "En Java vs Haskell: Java no garantiza tail-call optimization (TCO). Recursion\r\nprofunda puede lanzar StackOverflowError; para n grande usa bucle o stream.",
        },
        {
          kind: "p",
          texto: "Demo: factorial y suma de array por recursion con indice.",
        },
        {
          kind: "code",
          archivo: "U01_RecursionFuncionalIntro.java",
          codigo: `public class U01_RecursionFuncionalIntro {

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
        System.out.println("factorial(5): " + factorial(5));
        System.out.println("sumaLista: " + sumaLista(new int[] {1, 2, 3, 4}, 0));
    }
}`,
        },
        {
          kind: "h3",
          texto: "U01 TransparenciaReferencialIntro",
        },
        {
          kind: "p",
          texto: "Que es? Si una expresion es pura, puedes reemplazarla por su valor calculado\r\nsin cambiar el comportamiento del programa. Ejemplo: sumaPura(3,4) es\r\nintercambiable por 7 en cualquier sitio.",
        },
        {
          kind: "p",
          texto: "Por que importa? Facilita optimizacion del compilador, razonamiento humano\r\ny paralelismo: no dependes de \"cuando\" se evaluo si el resultado es fijo.",
        },
        {
          kind: "p",
          texto: "Contraejemplo: Math.random() no es transparente: dos llamadas no\r\nproducen el mismo valor; no puedes sustituir la llamada por una constante.",
        },
        {
          kind: "p",
          texto: "Relacion con pureza: las funciones puras suelen ser transparentes; las\r\nimpuras (I/O, reloj, random, estado global) no.",
        },
        {
          kind: "code",
          archivo: "U01_TransparenciaReferencialIntro.java",
          codigo: `public class U01_TransparenciaReferencialIntro {

    public static int sumaPura(int sumandoA, int sumandoB) {
        return sumandoA + sumandoB;
    }

    public static int aleatorioImpuro() {
        return (int) (Math.random() * 100);
    }

    public static void main(String[] args) {
        int sumandoA = 3;
        int sumandoB = 4;
        int resultadoLlamada = sumaPura(sumandoA, sumandoB);
        int resultadoEsperado = 7;
        System.out.println("sumaPura(3,4) == 7 (intercambiable): " + (resultadoLlamada == resultadoEsperado));

        System.out.println("aleatorioImpuro cambia en cada llamada (no transparente): "
                + aleatorioImpuro() + " vs " + aleatorioImpuro());
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio10 PredicateCompuesto",
          dificultad: "Medio",
          enunciado: "Ejercicio 10 (Principios): Predicate compuesto.\r\n\r\nProposito:\r\nFiltrar con condicion compuesta reutilizando predicados unidos por and, aplicado en stream sobre lista de palabras.\r\n\r\nObjetivos de aprendizaje:\r\n  - Predicados largo y empiezaA.\r\n  - and para combinar.\r\n  - filter en stream e imprimir matches.\r\n\r\nTu tarea:\r\nFiltra palabras con al menos 3 letras que empiecen por \"a\" usando predicado compuesto e imprime resultado.\r\n\r\nSalida esperada al ejecutar main:\r\n[ana, arte]",
          solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Predicate<T> devuelve boolean; se usa en filter, removeIf y composicion con and/or.
import java.util.function.Predicate;

public class Ejercicio10_PredicateCompuesto_RESUELTO {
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
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 CollectSinEfectosSecundarios",
          dificultad: "Medio",
          enunciado: "Ejercicio 1 (Principios): collect sin efectos secundarios.\r\n\r\nProposito:\r\nTransformar datos produciendo nueva coleccion sin mutar fuente ni usar variables externas en forEach, principio central del estilo funcional en Java.\r\n\r\nObjetivos de aprendizaje:\r\n  - stream + map + collect toList.\r\n  - No modificar lista original names.\r\n  - Imprimir resultado y verificar original intacta.\r\n\r\nTu tarea:\r\nPasa nombres a mayusculas con stream/collect (NO forEach con add externo). Imprime mayusculas y luego l",
          solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class Ejercicio1_CollectSinEfectosSecundarios_RESUELTO {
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
          titulo: "Ejercicio2 FuncionPuraCuadrado",
          dificultad: "Medio",
          enunciado: "Ejercicio 2 (Principios): funcion pura cuadrado.\r\n\r\nProposito:\r\nIdentificar funcion pura: mismo argumento siempre mismo resultado, sin leer ni modificar estado externo ni producir efectos secundarios.\r\n\r\nObjetivos de aprendizaje:\r\n  - Metodo estatico cuadrado(int numero).\r\n  - Solo return numero * numero.\r\n  - Llamar dos veces con mismo argumento.\r\n\r\nTu tarea:\r\nImplementa cuadrado(int) puro e imprime cuadrado(4) dos veces (debe salir 16 ambas).\r\n\r\nSalida esperada al ejecutar main:\r\n16\r\n16",
          solucion: `public class Ejercicio2_FuncionPuraCuadrado_RESUELTO {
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
          titulo: "Ejercicio3 ForEachMaloACollect",
          dificultad: "Medio",
          enunciado: "Ejercicio 3 (Principios): reescribir forEach malo a collect.\r\n\r\nProposito:\r\nAnti-patron: usar forEach para llenar lista externa; solucion idiomatica con map + collect expresando transformacion.\r\n\r\nObjetivos de aprendizaje:\r\n  - Evitar dst.add dentro de forEach.\r\n  - map toUpperCase + collect.\r\n  - Imprimir lista destino.\r\n\r\nTu tarea:\r\nTransforma src a mayusculas creando dst solo con map+collect (sin forEach que muta dst).\r\n\r\nSalida esperada al ejecutar main:\r\n[A, B]",
          solucion: `// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

public class Ejercicio3_ForEachMaloACollect_RESUELTO {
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
      ],
    },
    {
      evaluacion: "EV3",
      unidad: "UT9 · Programación funcional",
      nivel: "Avanzado",
      slug: "repaso-funcional",
      orden: 35,
      titulo: "Repaso de programación funcional",
      resumen: "Para que sirve este archivo? Checklist de conceptos antes de\r\n05-repaso/ejercicios/. Los PDF de toda la UT9 (diapos EV3 y hojas TPP) estan en\r\n05-repaso/teoria/",
      lecturaMin: 8,
      bloques: [
        {
          kind: "h3",
          texto: "U01 RepasoProgramacionFuncionalIntro",
        },
        {
          kind: "p",
          texto: "Para que sirve este archivo? Checklist de conceptos antes de\r\n05-repaso/ejercicios/. Los PDF de toda la UT9 (diapos EV3 y hojas TPP) estan en\r\n05-repaso/teoria/ (01_functional_prog.pdf, universidad/).\r\nEl indice general de la UT esta en 01-lambda-y-sam/teoria/ProgramacionFuncionalIntro.java.",
        },
        {
          kind: "p",
          texto: "Lambda - que es, sintaxis, por que sustituye clase anonima.",
        },
        {
          kind: "p",
          texto: "Streams - pipeline, intermedias vs terminales, pereza, collect.",
        },
        {
          kind: "p",
          texto: "Optional - evitar null, orElse, map.",
        },
        {
          kind: "code",
          archivo: "U01_RepasoProgramacionFuncionalIntro.java",
          codigo: `public class U01_RepasoProgramacionFuncionalIntro {

    private U01_RepasoProgramacionFuncionalIntro() {
    }

    public static void main(String[] args) {
        System.out.println("=== Repaso UT9 Programacion funcional ===");
        System.out.println("[ ] LambdaIntro.java              - que es lambda y por que");
        System.out.println("[ ] StreamsFundamentosIntro.java  - stream vs bucles");
        System.out.println("[ ] OptionalIntro.java              - Optional vs null");
        System.out.println("[ ] FuncionesPurasyInmutabilidadIntro - pureza y collect");
        System.out.println();
        System.out.println("Extra: StreamsReduceIntro, ComposicionFuncionalIntro, StreamsParalelosIntro");
        System.out.println();
        System.out.println("Cuando marques todo, pasa a 05-repaso/ejercicios/");
    }
}`,
        },
        {
          kind: "ejercicio",
          titulo: "Ejercicio10 RepasoFinalCombinado2",
          dificultad: "Medio",
          enunciado: "Repaso 10: combinado Optional + stream.\r\n\r\nProposito:\r\nIntegrar busqueda en lista con stream/findFirst/orElse y posterior Optional sobre longitud de cadena.\r\n\r\nObjetivos de aprendizaje:\r\n  - stream filter findFirst orElse.\r\n  - Optional map length.\r\n  - Dos println en main.\r\n\r\nTu tarea:\r\nBusca usuario \"car\" en lista (no existe -> \"?\"). Imprime usuario y longitud o 0 si no hay valor util.\r\n\r\nSalida esperada al ejecutar main:\r\n?\r\n0",
          solucion: `// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Clase Optional para encadenar map/filter/flatMap sin NullPointerException.
import java.util.Optional;

public class Ejercicio10_RepasoFinalCombinado2_RESUELTO {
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
        {
          kind: "ejercicio",
          titulo: "Ejercicio1 RepasoMixto",
          dificultad: "Medio",
          enunciado: "Repaso 1: pipeline mixto filter, map y reduce.\r\n\r\nProposito:\r\nIntegrar tres operaciones stream en un ejercicio de repaso: filtrar, transformar y agregar numericamente.\r\n\r\nObjetivos de aprendizaje:\r\n  - filter numeros > 5.\r\n  - map cuadrado n*n.\r\n  - reduce suma e imprimir.\r\n\r\nTu tarea:\r\nCalcula suma de cuadrados de numeros mayores que 5 de la lista e imprime (6^2 + 8^2 + 9^2 = 36+64+81=181).\r\n\r\nSalida esperada al ejecutar main:\r\n181",
          solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class Ejercicio1_RepasoMixto_RESUELTO {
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
          titulo: "Ejercicio2 LambdaSort",
          dificultad: "Medio",
          enunciado: "Repaso 2: ordenacion con lambda.\r\n\r\nProposito:\r\nRepasar Collections.sort con lambda en enteros en orden ascendente.\r\n\r\nObjetivos de aprendizaje:\r\n  - ArrayList mutable.\r\n  - Comparator lambda a - b.\r\n  - Imprimir ordenado.\r\n\r\nTu tarea:\r\nOrdena nums ascendente con Collections.sort y lambda; imprime [1, 5, 9].\r\n\r\nSalida esperada al ejecutar main:\r\n[1, 5, 9]",
          solucion: `// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;

public class Ejercicio2_LambdaSort_RESUELTO {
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
          titulo: "Ejercicio3 StreamCount",
          dificultad: "Medio",
          enunciado: "Repaso 3: contar palabras largas.\r\n\r\nProposito:\r\nUsar count tras filter sobre Stream de String por criterio de longitud.\r\n\r\nObjetivos de aprendizaje:\r\n  - filter length >= 5.\r\n  - count terminal.\r\n  - Imprimir conteo.\r\n\r\nTu tarea:\r\nCuenta palabras con al menos 5 caracteres e imprime (programacion cumple).\r\n\r\nSalida esperada al ejecutar main:\r\n1",
          solucion: `// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

public class Ejercicio3_StreamCount_RESUELTO {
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
      ],
    },
  ],
};
