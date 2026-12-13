package ev3.ut6_pooavanzadaestructuras.u01herencia.teoria.U01_Herencia;

/**
 * OBJETIVO: Herencia con extends — reutilizar y especializar.
 *
 * Animal es la base; Perro redefine describir().
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Animal generico;
        Perro rex;
        generico = new Animal("criatura");
        rex = new Perro("Rex");
        System.out.println(generico.describir());
        System.out.println(rex.describir());
    }

    static class Animal {
        protected final String nombre;

        Animal(String nombre) {
            this.nombre = nombre;
        }

        String describir() {
            return "Animal: " + nombre;
        }
    }

    static class Perro extends Animal {
        Perro(String nombre) {
            super(nombre);
        }

        @Override
        String describir() {
            return "Perro: " + nombre;
        }
    }
}
