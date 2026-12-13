package ev2.ut5_pooexcepcionesio.u05repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase Animal con nombre y un metodo hablar(), y dos subclases Perro y Gato
 * que lo sobrescriban. Lee por teclado el nombre de un perro y de un gato, guardalos en un
 * ArrayList<Animal> y recorre la lista llamando a hablar().
 *
 * SOLUCIÓN:Perro y Gato extienden Animal y sobrescriben hablar con @Override. La lista es de
 * tipo Animal pero en ejecucion cada objeto responde segun su clase real (polimorfismo).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_HerenciaYPolimorfismoAnimales_Resuelto {
    static class Animal {
        protected final String nombre;

        public Animal(String nombre) {
            this.nombre = nombre;
        }

        public String hablar() {
            return nombre + " hace un ruido";
        }
    }

    static class Perro extends Animal {
        public Perro(String nombre) {
            super(nombre);
        }

        @Override
        public String hablar() {
            return nombre + " dice guau";
        }
    }

    static class Gato extends Animal {
        public Gato(String nombre) {
            super(nombre);
        }

        @Override
        public String hablar() {
            return nombre + " dice miau";
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        ArrayList<Animal> animales;
        teclado = new Scanner(System.in);
        animales = new ArrayList<>();
        String nombrePerro, nombreGato;

        System.out.print("Nombre del perro: ");
        nombrePerro = teclado.nextLine();
        System.out.print("Nombre del gato: ");
        nombreGato = teclado.nextLine();

        animales.add(new Perro(nombrePerro));
        animales.add(new Gato(nombreGato));

        for (Animal animal : animales) {
            System.out.println(animal.hablar());
        }
    }
}
