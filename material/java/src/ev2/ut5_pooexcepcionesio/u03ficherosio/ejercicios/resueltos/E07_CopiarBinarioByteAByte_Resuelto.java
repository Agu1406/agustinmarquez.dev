package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

/**
 * OBJETIVO: Copia {@code salida_lineas.txt} en {@code copia_byte.dat} leyendo y escribiendo UN
 * byte cada vez con {@code FileInputStream} y {@code FileOutputStream}. La tecnica es la misma
 * para una imagen {@code .jpg}: solo cambia la ruta. Ejecuta antes E02.
 *
 * SOLUCIÓN: {@code read()} devuelve un entero de 0 a 255 o {@code -1} al terminar. Cada byte
 * leido se escribe con {@code write()}. Funciona con cualquier tipo de fichero, aunque es
 * lento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_CopiarBinarioByteAByte_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        File origen;
        int unByte;

        origen = new File(RUTA_BASE + "/salida_lineas.txt");
        if (!origen.exists()) {
            System.out.println("No existe " + origen.getName() + ". Ejecuta antes E02.");
            return;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(RUTA_BASE + "/copia_byte.dat")) {
            while ((unByte = entrada.read()) != -1) {
                salida.write(unByte);
            }
            System.out.println("Copia byte a byte creada: copia_byte.dat");
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
        }
    }
}
