package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U02_Constructores;

/**
 * Un constructor se ejecuta al crear el objeto con {@code new}.
 * Practica en ejercicios, de E11 a E20.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Libro libro1 = new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 863);
        Libro libro2 = new Libro("La granja animal", "George Orwell");
        System.out.println(libro1.titulo + " / " + libro1.autor + " / " + libro1.paginas);
        System.out.println(libro2.titulo + " / " + libro2.autor + " / " + libro2.paginas);
    }
}
