package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Pelicula} con {@code titulo} y {@code duracion}
 * (minutos) y su constructor. Crea tres películas, suma sus duraciones y muestra el total
 * en minutos.
 *
 * SOLUCIÓN: Cada película se crea con su constructor y la suma se acumula en una variable
 * aparte. Con 120, 95 y 150 minutos el total es 365.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E20_VariosObjetosConConstructor_Resuelto {

    static class Pelicula {
        String titulo;
        int duracion;

        Pelicula(String titulo, int duracion) {
            this.titulo = titulo;
            this.duracion = duracion;
        }
    }

    public static void main(String[] args) {
        Pelicula pelicula1 = new Pelicula("Matrix", 120);
        Pelicula pelicula2 = new Pelicula("Up", 95);
        Pelicula pelicula3 = new Pelicula("Interstellar", 150);
        int total = pelicula1.duracion + pelicula2.duracion + pelicula3.duracion;

        System.out.println("Duracion total: " + total + " minutos");
    }
}
