package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea una clase {@code Libro} con un constructor que reciba título y autor y
 * los guarde con {@code this}. En {@code main} crea un libro con ese constructor y
 * muestra título y autor.
 *
 * SOLUCIÓN: El constructor lleva el nombre de la clase y {@code this.titulo = titulo}
 * copia el parámetro al atributo. Al llamar a {@code new Libro(...)} el objeto nace ya
 * con sus datos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_ConstructoresBasicos_Resuelto {

    static class Libro {
        String titulo;
        String autor;

        Libro(String titulo, String autor) {
            this.titulo = titulo;
            this.autor = autor;
        }
    }

    public static void main(String[] args) {
        Libro libro = new Libro("Clean Code", "Robert C. Martin");

        System.out.println("Titulo: " + libro.titulo);
        System.out.println("Autor: " + libro.autor);
    }
}
