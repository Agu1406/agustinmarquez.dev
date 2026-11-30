package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Alumno} con un contador {@code private static int total}
 * y el método estático {@code getTotal()}. El constructor suma 1 al total. Crea cuatro
 * alumnos y muestra el total con {@code getTotal()}.
 *
 * SOLUCIÓN: El contador es privado, así que se lee con un getter estático. Un método
 * estático puede usar atributos estáticos. Tras cuatro {@code new} el total es 4.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E37_MetodoEstaticoAccesoContador_Resuelto {

    static class Alumno {
        private static int total = 0;

        Alumno() {
            total++;
        }

        static int getTotal() {
            return total;
        }
    }

    public static void main(String[] args) {
        new Alumno();
        new Alumno();
        new Alumno();
        new Alumno();

        System.out.println("Alumnos creados: " + Alumno.getTotal());
    }
}
