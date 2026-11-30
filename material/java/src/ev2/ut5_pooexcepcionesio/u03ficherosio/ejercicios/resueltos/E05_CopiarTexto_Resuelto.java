package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

/**
 * OBJETIVO: Copia el contenido de {@code salida_lineas.txt} en {@code copia_lineas.txt}: lee
 * con {@code BufferedReader} y escribe con {@code BufferedWriter} en el mismo
 * {@code try-with-resources}. Ejecuta antes E02.
 *
 * SOLUCIÓN: Un solo {@code try} puede abrir dos recursos separados por punto y coma; ambos se
 * cierran al salir. Cada linea leida se escribe con su salto de linea.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_CopiarTexto_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        String linea;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (BufferedReader lector = new BufferedReader(new FileReader(origen));
                BufferedWriter escritor =
                        new BufferedWriter(new FileWriter(RUTA_BASE + "/copia_lineas.txt"))) {
            while ((linea = lector.readLine()) != null) {
                escritor.write(linea);
                escritor.newLine();
            }
            System.out.println("Copia creada: copia_lineas.txt");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}
