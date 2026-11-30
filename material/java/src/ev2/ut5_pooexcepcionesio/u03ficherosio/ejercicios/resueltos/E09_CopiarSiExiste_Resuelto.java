package ev2.ut5_pooexcepcionesio.u03ficherosio.ejercicios.resueltos;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

/**
 * OBJETIVO: Crea un metodo {@code copiarSiExiste(String origen, String destino)} que devuelva
 * {@code boolean}: {@code false} si el origen no existe y {@code true} si copia el fichero con
 * buffer. Pruebalo con {@code salida_lineas.txt} y con {@code no_existe.dat}.
 *
 * SOLUCIÓN: El metodo comprueba {@code File.exists()} antes de abrir streams y devuelve
 * {@code false} sin lanzar excepcion. Una {@code IOException} real tambien devuelve
 * {@code false}. El {@code main} solo interpreta el resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_CopiarSiExiste_Resuelto {

    private static final String RUTA_BASE =
            "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/datos_demo";

    public static void main(String[] args) {
        boolean copiado;

        copiado = copiarSiExiste(RUTA_BASE + "/salida_lineas.txt", RUTA_BASE + "/copia_segura.dat");
        System.out.println("salida_lineas.txt copiado? " + copiado);

        copiado = copiarSiExiste(RUTA_BASE + "/no_existe.dat", RUTA_BASE + "/copia_inexistente.dat");
        System.out.println("no_existe.dat copiado? " + copiado);
    }

    private static boolean copiarSiExiste(String rutaOrigen, String rutaDestino) {
        File origen;
        byte[] buffer;
        int bytesLeidos;

        origen = new File(rutaOrigen);
        buffer = new byte[4096];
        if (!origen.exists()) {
            System.out.println("No existe: " + origen.getName());
            return false;
        }
        try (FileInputStream entrada = new FileInputStream(origen);
                FileOutputStream salida = new FileOutputStream(rutaDestino)) {
            while ((bytesLeidos = entrada.read(buffer)) != -1) {
                salida.write(buffer, 0, bytesLeidos);
            }
            return true;
        } catch (IOException e) {
            System.out.println("Error de E/S: " + e.getMessage());
            return false;
        }
    }
}
