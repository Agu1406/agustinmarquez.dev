package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Sobrescribe toString en la subclase.
 *
 * SOLUCIÓN: @Override toString en Gato.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_OverrideToString_Resuelto {
    public static void main(String[] args) {
        System.out.println(new Gato("Misu"));
    }

    static class Animal {
        protected final String nombre;
        Animal(String nombre) { this.nombre = nombre; }
        @Override public String toString() { return "Animal " + nombre; }
    }

    static class Gato extends Animal {
        Gato(String nombre) { super(nombre); }
        @Override public String toString() { return "Gato " + nombre; }
    }
}
