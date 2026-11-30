package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Anade 10, 20 y 30 a un ArrayList de Integer. Imprime el primero con get(0) y el
 * ultimo con get(size()-1).
 *
 * SOLUCIÓN: get accede por indice. El ultimo indice es size() menos uno.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_ArrayListPrimerUltimo_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> valores = new ArrayList<>();
                    int ultimoIndice;
                    valores.add(10);
                    valores.add(20);
                    valores.add(30);
                    ultimoIndice = valores.size() - 1;
                    System.out.println("Primero: " + valores.get(0));
                    System.out.println("Ultimo: " + valores.get(ultimoIndice));
        }
}
