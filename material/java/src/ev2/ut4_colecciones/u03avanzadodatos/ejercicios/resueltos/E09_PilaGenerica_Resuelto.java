package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO:Crea una clase generica Pila<T> con apilar(T), desapilar() y estaVacia() apoyada en
 * un ArrayList. Apila tres palabras leidas por teclado y desapilalas todas: saldran en orden
 * inverso.
 *
 * SOLUCIÓN:La pila guarda los elementos en un ArrayList<T>. apilar anade al final y desapilar
 * quita el ultimo con remove(size - 1), por eso el orden de salida es LIFO.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_PilaGenerica_Resuelto {
    static class Pila<T> {
        private final ArrayList<T> elementos = new ArrayList<>();

        public void apilar(T elemento) {
            elementos.add(elemento);
        }

        public T desapilar() {
            return elementos.remove(elementos.size() - 1);
        }

        public boolean estaVacia() {
            return elementos.isEmpty();
        }
    }

    public static void main(String[] args) {
        Scanner teclado;
        Pila<String> pila;
        teclado = new Scanner(System.in);
        pila = new Pila<>();
        int contador;

        for (contador = 1; contador <= 3; contador++) {
            System.out.print("Palabra " + contador + ": ");
            pila.apilar(teclado.nextLine());
        }

        System.out.println("Desapilando:");
        while (!pila.estaVacia()) {
            System.out.println(pila.desapilar());
        }
    }
}
