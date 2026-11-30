package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * OBJETIVO: Anade una linea al final de {@code salida_lineas.txt} sin borrar lo que ya hay.
 * Usa el segundo parametro {@code true} (modo append) de {@code FileWriter}. Ejecuta antes
 * E02.
 *
 * SOLUCIÓN: {@code new FileWriter(ruta, true)} abre el fichero en modo append: escribe al
 * final en lugar de sobrescribir. Si el fichero no existe, lo crea.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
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
}
