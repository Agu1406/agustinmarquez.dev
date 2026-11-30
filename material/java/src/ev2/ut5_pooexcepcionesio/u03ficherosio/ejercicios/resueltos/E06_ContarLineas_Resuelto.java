package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;

/**
 * OBJETIVO: Cuenta cuantas lineas tiene {@code salida_lineas.txt} y muestra el total. Usa un
 * contador descriptivo y {@code readLine()}. Ejecuta antes E02.
 *
 * SOLUCIÓN: Cada {@code readLine()} que no devuelve {@code null} es una linea mas. Se
 * incrementa {@code contadorLineas} y al final se imprime el total.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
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
}
