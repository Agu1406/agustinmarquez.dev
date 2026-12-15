package ev2.ut5_pooexcepcionesio.u05repaso.teoria.U02_RepasoFicherosIO;

import java.io.Serializable;

/**
 * Alumno serializable para el repaso de ficheros de objeto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Alumno implements Serializable {
    private static final long serialVersionUID = 1L;
    private final String nombre;
    private final int edad;

    public Alumno(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    @Override
    public String toString() {
        return nombre + " (" + edad + " anios)";
    }
}
