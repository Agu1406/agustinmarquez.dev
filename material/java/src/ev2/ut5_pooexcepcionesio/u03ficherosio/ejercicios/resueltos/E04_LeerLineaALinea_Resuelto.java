package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;

/**
 * OBJETIVO: Lee {@code salida_lineas.txt} linea a linea con {@code BufferedReader} y muestra
 * cada linea por consola. Comprueba antes que el fichero existe. Ejecuta antes E02.
 *
 * SOLUCIÓN: {@code readLine()} devuelve {@code null} cuando no quedan lineas, por eso se usa
 * el {@code while} clasico. {@code File.exists()} evita un {@code FileNotFoundException} si
 * E02 no se ha ejecutado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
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
}
