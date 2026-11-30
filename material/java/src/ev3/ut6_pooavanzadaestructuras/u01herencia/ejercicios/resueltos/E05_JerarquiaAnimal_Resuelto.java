package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Jerarquia Animal <- Perro y Gato; imprime ambos.
 *
 * SOLUCIÓN: Dos subclases y un bucle for-each.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_JerarquiaAnimal_Resuelto {
    public static void main(String[] args) {
        Animal[] animales = { new Perro("Rex"), new Gato("Misu") };
        for (Animal animal : animales) {
            System.out.println(animal.sonido());
        }
    }

    static class Animal {
        String sonido() { return "..."; }
    }
    static class Perro extends Animal {
        private final String nombre;
        Perro(String nombre) { this.nombre = nombre; }
        @Override String sonido() { return nombre + ": guau"; }
    }
    static class Gato extends Animal {
        private final String nombre;
        Gato(String nombre) { this.nombre = nombre; }
        @Override String sonido() { return nombre + ": miau"; }
    }
}
