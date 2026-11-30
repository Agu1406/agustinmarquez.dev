package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * OBJETIVO: Escribe cinco lineas ("Linea 1" a "Linea 5") en {@code salida_lineas.txt} con
 * {@code BufferedWriter} y un bucle. Este fichero lo usaran los ejercicios E03 a E10.
 *
 * SOLUCIÓN: Un {@code for} con contador descriptivo escribe cada linea y {@code newLine()}
 * agrega el salto. El fichero se sobrescribe entero en cada ejecucion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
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
}
