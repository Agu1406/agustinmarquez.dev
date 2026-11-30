package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * OBJETIVO: Crea la carpeta de trabajo y un fichero de texto {@code salida_una_linea.txt} con
 * una sola linea: "Hola fichero". Usa {@code BufferedWriter} con {@code try-with-resources} y
 * captura {@code IOException}.
 *
 * SOLUCIÓN: {@code Files.createDirectories} prepara la carpeta. {@code FileWriter} abre el
 * fichero (lo sobrescribe si existe) y {@code BufferedWriter} escribe. El
 * {@code try-with-resources} cierra el fichero solo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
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
}
