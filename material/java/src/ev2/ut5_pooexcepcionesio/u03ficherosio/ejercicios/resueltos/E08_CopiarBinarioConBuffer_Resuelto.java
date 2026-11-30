package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

/**
 * OBJETIVO: Copia {@code salida_lineas.txt} en {@code copia_buffer.dat} con un {@code byte[]}
 * de 4096 posiciones. Escribe solo los bytes realmente leidos. Ejecuta antes E02.
 *
 * SOLUCIÓN: {@code read(buffer)} rellena el array y devuelve cuantos bytes leyo (o
 * {@code -1}). {@code write(buffer, 0, leidos)} evita escribir basura al final. Es mucho mas
 * rapido que byte a byte.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_CopiarBinarioConBuffer_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        byte[] buffer;
        int bytesLeidos;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        buffer = new byte[4096];
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(RUTA_BASE + "/copia_buffer.dat")) {
            while ((bytesLeidos = entrada.read(buffer)) != -1) {
                salida.write(buffer, 0, bytesLeidos);
            }
            System.out.println("Copia con buffer creada: copia_buffer.dat");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}
