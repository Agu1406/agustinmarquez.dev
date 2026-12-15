package ev2.EX2.E03_Examen.E03_BibliotecaLibros;

/**
 * ISBN no encontrado en el catalogo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class LibroNoExisteException extends Exception {
    public LibroNoExisteException(String isbn) {
        super("No existe el libro " + isbn);
    }
}
