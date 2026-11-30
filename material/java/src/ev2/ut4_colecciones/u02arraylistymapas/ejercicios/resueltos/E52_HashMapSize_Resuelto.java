package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Mapa con tres claves. Muestra size despues de los put.
 *
 * SOLUCIÓN: size cuenta pares clave-valor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E52_HashMapSize_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> notas = new HashMap<>();
                    notas.put("Ana", 7);
                    notas.put("Luis", 5);
                    notas.put("Sara", 9);
                    System.out.println("Pares: " + notas.size());
        }
}
