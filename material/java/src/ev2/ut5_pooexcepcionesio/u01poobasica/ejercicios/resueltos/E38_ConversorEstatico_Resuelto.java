package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code ConversorTemperatura} con los métodos estáticos
 * {@code celsiusAFahrenheit(double)} y {@code fahrenheitACelsius(double)}. Convierte 100
 * grados Celsius y 32 grados Fahrenheit sin crear objetos.
 *
 * SOLUCIÓN: Fahrenheit es {@code celsius * 9 / 5 + 32} y la inversa es
 * {@code (fahrenheit - 32) * 5 / 9}. Salen 212.0 y 0.0.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E38_ConversorEstatico_Resuelto {

    static class ConversorTemperatura {
        static double celsiusAFahrenheit(double celsius) {
            return celsius * 9 / 5 + 32;
        }

        static double fahrenheitACelsius(double fahrenheit) {
            return (fahrenheit - 32) * 5 / 9;
        }
    }

    public static void main(String[] args) {
        System.out.println("100 C = " + ConversorTemperatura.celsiusAFahrenheit(100) + " F");
        System.out.println("32 F = " + ConversorTemperatura.fahrenheitACelsius(32) + " C");
    }
}
