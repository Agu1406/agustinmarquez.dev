package ev2.ut5_pooexcepcionesio.u03ficherosio.teoria;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * OBJETIVO: Repaso I/O — escribir y leer un fichero de texto con NIO.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_Repaso {

    public static void main(String[] args) throws IOException {
        Path ruta = Path.of(System.getProperty("java.io.tmpdir"), "repaso-ficheros-ut5.txt");
        Files.writeString(ruta, "linea uno\nlinea dos\n", StandardCharsets.UTF_8);
        String contenido = Files.readString(ruta, StandardCharsets.UTF_8);
        System.out.println(contenido);
        Files.deleteIfExists(ruta);
    }
}
