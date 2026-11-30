package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Crea una clase abstracta Animal con un metodo abstracto sonido y las subclases
 * Perro y Gato. Guarda varios animales en una {@code List<Animal>} y haz que cada uno diga su
 * sonido.
 *
 * SOLUCIÓN: Animal declara abstract String sonido(). Perro y Gato lo sobrescriben. El for-each
 * sobre {@code List<Animal>} llama a sonido y el polimorfismo elige la version correcta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_AnimalesPolimorfismo_Resuelto {

    abstract static class Animal {
        protected final String nombre;

        Animal(String nombre) {
            this.nombre = nombre;
        }

        abstract String sonido();
    }

    static class Perro extends Animal {
        Perro(String nombre) {
            super(nombre);
        }

        @Override
        String sonido() {
            return "guau";
        }
    }

    static class Gato extends Animal {
        Gato(String nombre) {
            super(nombre);
        }

        @Override
        String sonido() {
            return "miau";
        }
    }

    public static void main(String[] args) {
        List<Animal> animales;

        animales = new ArrayList<>();
        animales.add(new Perro("Toby"));
        animales.add(new Gato("Misi"));
        animales.add(new Perro("Rex"));

        for (Animal animal : animales) {
            System.out.println(animal.nombre + " dice " + animal.sonido());
        }
    }
}
