package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.FileWriter;
import java.io.IOException;

/**
 * OBJETIVO: Tras copiar {@code salida_lineas.txt} en {@code copia_reporte.dat}, crea
 * {@code reporte_copia.txt} con dos lineas: el nombre de la copia y su tamano en bytes
 * ({@code File.length()}). Ejecuta antes E02.
 *
 * SOLUCIÓN: Primero se copia con buffer; despues se consulta {@code getName()} y
 * {@code length()} del fichero copiado y se escriben en un TXT con {@code BufferedWriter}. Une
 * binario, texto y {@code File} en un solo flujo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_ReporteTrasCopiar_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        File copia;
        byte[] buffer;
        int bytesLeidos;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        copia = new File(RUTA_BASE + "/copia_reporte.dat");
        buffer = new byte[4096];
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(copia)) {
            while ((bytesLeidos = entrada.read(buffer)) != -1) {
                salida.write(buffer, 0, bytesLeidos);
            }
        } catch (IOException e) {
            System.out.println("Error al copiar: " + e.getMessage());
            return;
        }
        try (BufferedWriter escritor =
                new BufferedWriter(new FileWriter(RUTA_BASE + "/reporte_copia.txt"))) {
            escritor.write("Nombre: " + copia.getName());
            escritor.newLine();
            escritor.write("Tamano en bytes: " + copia.length());
            escritor.newLine();
            System.out.println("Reporte creado: reporte_copia.txt");
        } catch (IOException e) {
            System.out.println("Error al escribir el reporte: " + e.getMessage());
        }
    }
}
