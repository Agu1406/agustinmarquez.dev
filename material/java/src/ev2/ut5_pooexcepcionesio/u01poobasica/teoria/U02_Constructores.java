package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Un constructor es un método especial que se ejecuta al crear el objeto con
 * {@code new}. Lleva el mismo nombre que la clase y no declara tipo de retorno.
 * Sirve para dar valores iniciales a los atributos.
 *
 * La palabra {@code this} apunta al objeto que se está creando y permite distinguir el
 * atributo del parámetro cuando se llaman igual. Una clase puede tener varios
 * constructores con distintos parámetros (sobrecarga) y uno puede llamar a otro con
 * {@code this(...)}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E11 a E20.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_Constructores {

    static class Libro {
        String titulo;
        String autor;
        int paginas;

        Libro(String titulo, String autor, int paginas) {
            this.titulo = titulo;
            this.autor = autor;
            this.paginas = paginas;
        }

        Libro(String titulo, String autor) {
            this(titulo, autor, 0);
        }
    }

    public static void main(String[] args) {
        Libro libro1 = new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 863);
        Libro libro2 = new Libro("La granja animal", "George Orwell");

        System.out.println(
                "¡Datos del primer libro!\n"
                        + "- Titulo: " + libro1.titulo + ".\n"
                        + "- Autor: " + libro1.autor + ".\n"
                        + "- Paginas: " + libro1.paginas + ".\n");
        System.out.println(
                "¡Datos del segundo libro!\n"
                        + "- Titulo: " + libro2.titulo + ".\n"
                        + "- Autor: " + libro2.autor + ".\n"
                        + "- Paginas: " + libro2.paginas + ".\n");
    }
}
