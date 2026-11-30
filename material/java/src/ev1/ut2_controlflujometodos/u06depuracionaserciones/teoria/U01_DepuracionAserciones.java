package ev1.ut2_controlflujometodos.u06depuracionaserciones.teoria;

/**
 * Teoria: depuracion y aserciones en Java (RA3.i).
 *
 * Objetivo: encontrar y prevenir errores durante el desarrollo usando
 * {@code assert} y mensajes por consola ({@code System.out}).
 *
 * Que es una asercion:
 *
 *   - Sintaxis simple: {@code assert condicion;}
 *   - Sintaxis con mensaje: {@code assert condicion : "mensaje si falla";}
 *   - Si la condicion es true, no pasa nada y el programa sigue.
 *   - Si la condicion es false, se lanza un {@link AssertionError} y el programa se detiene.
 *
 * IMPORTANTE: las aserciones vienen DESACTIVADAS por defecto. Solo se comprueban
 * si ejecutas la JVM con la opcion {@code -ea} (enable assertions).
 *
 *   - Consola: {@code java -ea NombreDeLaClase}
 *   - IDE: en la configuracion de ejecucion, campo VM options, escribe {@code -ea}
 *   - Desactivar a proposito: {@code -da} (disable assertions)
 *
 * Cuando usar {@code assert}:
 *
 *   - Precondiciones: lo que debe ser cierto ANTES de hacer el calculo.
 *   - Postcondiciones: lo que debe ser cierto DESPUES (el resultado tiene sentido).
 *   - Errores de programador que "no deberian pasar nunca".
 *
 * Cuando NO usar {@code assert}:
 *
 *   - Para validar lo que escribe el usuario (eso se valida con if o con bucles).
 *   - Con efectos secundarios dentro de la condicion (si se desactiva, desaparecen).
 *
 * Errores comunes que conviene saber reconocer:
 *
 *   - Off-by-one: el bucle da una vuelta de mas o de menos ({@code <=} en lugar de {@code <}).
 *   - Punto y coma tras el if: {@code if (cond);} deja el bloque siguiente siempre activo.
 *   - Division entera: {@code 7 / 2} da 3, no 3.5.
 *   - Desbordamiento: {@code Integer.MAX_VALUE + 1} da un numero negativo.
 *
 * Depuracion basica con {@code System.out}:
 *
 *   - Imprime el valor de las variables clave dentro del bucle (traza).
 *   - Usa un prefijo reconocible, por ejemplo {@code [TRAZA]}, para borrarlas despues.
 *   - Lee con calma el mensaje de la excepcion: indica el tipo, la causa y la linea.
 *
 * En este main, las demos capturan {@link AssertionError} solo para que puedas verlas todas
 * seguidas. En un programa real NO se captura: la asercion debe detener el programa.
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_DepuracionAserciones {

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

        assert base > 0 && altura > 0 : "Base y altura deben ser positivas";
        area = base * altura;
        assert area > 0 : "El area debe ser positiva";
        return area;
    }

    public static void main(String[] args) {
        System.out.println("--- 1. Estan activadas las aserciones? ---");
        demoAsercionesActivas();

        System.out.println("\n--- 2. assert que se cumple ---");
        demoAssertBasico();

        System.out.println("\n--- 3. assert que falla (con -ea) o error normal (sin -ea) ---");
        demoAssertFalla();

        System.out.println("\n--- 4. Precondicion y postcondicion ---");
        demoPrePost();

        System.out.println("\n--- 5. Error comun: off-by-one ---");
        demoOffByOne();

        System.out.println("\n--- 6. Error comun: punto y coma tras el if ---");
        demoPuntoYComa();

        System.out.println("\n--- 7. Error comun: division entera ---");
        demoDivisionEntera();

        System.out.println("\n--- 8. Error comun: desbordamiento ---");
        demoDesbordamiento();

        System.out.println("\n--- 9. Depuracion basica con System.out ---");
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
        int suma = 0;
        int indice;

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
        int dividendo = 7;
        int divisor = 2;

        System.out.println("7 / 2 = " + (dividendo / divisor));
        System.out.println("7 / 2.0 = " + ((double) dividendo / divisor));
    }

    /**
     * Al pasarse del maximo, el int da la vuelta y se vuelve negativo, sin avisar.
     */
    public static void demoDesbordamiento() {
        int maximo = Integer.MAX_VALUE;
        int siguiente;

        siguiente = maximo + 1;
        System.out.println("MAX_VALUE = " + maximo);
        System.out.println("MAX_VALUE + 1 = " + siguiente);
    }

    /**
     * Traza: imprimir variables clave en cada vuelta para ver que pasa realmente.
     */
    public static void demoTrazaPrintln() {
        int limite = 4;
        int acumulado = 0;
        int numero;

        for (numero = 1; numero <= limite; numero++) {
            acumulado += numero;
            System.out.println("[TRAZA] numero=" + numero + " acumulado=" + acumulado);
        }
        System.out.println("Suma de 1 a " + limite + " = " + acumulado);
    }
}
