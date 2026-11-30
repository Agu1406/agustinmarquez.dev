package ev3.ut9_programacionfuncional.pf.u04principios.teoria;

/**
 * Teoria: transparencia referencial (PDF diapos 32).
 *
 * Que es: si una expresion es pura, puedes reemplazarla por su valor calculado sin
 * cambiar el comportamiento del programa. Ejemplo: {@code sumaPura(3, 4)} es
 * intercambiable por {@code 7} en cualquier sitio.
 *
 * Por que importa: facilita la optimizacion del compilador, el razonamiento humano y el
 * paralelismo. No dependes de "cuando" se evaluo si el resultado es fijo.
 *
 * Contraejemplo: {@code Math.random()} no es transparente. Dos llamadas no producen el
 * mismo valor y no puedes sustituir la llamada por una constante.
 *
 * Relacion con la pureza: las funciones puras suelen ser transparentes. Las impuras
 * (entrada y salida, reloj, random, estado global) no lo son.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U03_TransparenciaReferencial {

    public static int sumaPura(int sumandoA, int sumandoB) {
        return sumandoA + sumandoB;
    }

    public static int aleatorioImpuro() {
        return (int) (Math.random() * 100);
    }

    public static void main(String[] args) {
        int sumandoA;
        int sumandoB;
        int resultadoLlamada;
        int resultadoEsperado;

        sumandoA = 3;
        sumandoB = 4;
        resultadoLlamada = sumaPura(sumandoA, sumandoB);
        resultadoEsperado = 7;

        System.out.println("sumaPura(3, 4) == 7 (intercambiable): " + (resultadoLlamada == resultadoEsperado));

        System.out.println("aleatorioImpuro cambia en cada llamada (no transparente): "
                + aleatorioImpuro() + " frente a " + aleatorioImpuro());
    }
}
