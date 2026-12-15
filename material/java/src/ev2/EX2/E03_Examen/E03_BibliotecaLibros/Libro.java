package ev2.EX2.E03_Examen.E03_BibliotecaLibros;

/**
 * Libro de la biblioteca.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Libro {
    private String isbn;
    private String titulo;
    private boolean prestado;

    public Libro(String isbn, String titulo) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.prestado = false;
    }

    public String getIsbn() {
        return isbn;
    }

    public boolean isPrestado() {
        return prestado;
    }

    public void prestar() throws YaPrestadoException {
        if (prestado) {
            throw new YaPrestadoException(isbn);
        }
        prestado = true;
    }

    public void devolver() throws NoPrestadoException {
        if (!prestado) {
            throw new NoPrestadoException(isbn);
        }
        prestado = false;
    }

    public String toString() {
        return isbn + " " + titulo + (prestado ? " (prestado)" : " (libre)");
    }
}
