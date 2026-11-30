package ev1.ut2_controlflujometodos.u01operadoresybasicos.ejercicios.resueltos;

/**
 * OBJETIVO: Convierte 98 grados Fahrenheit a Celsius con {@code (f - 32) * 5 / 9}
 * y muestra también qué pasa si olvidas los paréntesis:
 * {@code f - 32 * 5 / 9}.
 *
 *
 * SOLUCIÓN: Sin paréntesis, {@code *} y {@code /} se resuelven antes que la resta.
 * Con paréntesis sale 36 y sin ellos sale 81.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E27_FahrenheitACelsius_Resuelto {
    public static void main(String[] args) {
        int fahrenheit = 98;
        int celsius;
        int malCelsius;

        celsius = (fahrenheit - 32) * 5 / 9;
        malCelsius = fahrenheit - 32 * 5 / 9;
        System.out.println(celsius);
        System.out.println(malCelsius);
    }
}
