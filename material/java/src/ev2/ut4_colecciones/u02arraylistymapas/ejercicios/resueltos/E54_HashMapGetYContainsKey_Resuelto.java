package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Mapa de notas: Ana 8.5 y Luis 6.0. Busca a Pedro con containsKey y, si no esta,
 *
 * SOLUCIÓN: containsKey de Pedro es false, asi que no se llama a get y se imprime que no
 * existe.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E54_HashMapGetYContainsKey_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Double> notas;
            String buscado;
            notas = new HashMap<>();
            buscado = "Pedro";

            notas.put("Ana", 8.5);
            notas.put("Luis", 6.0);

            if (notas.containsKey(buscado)) {
                System.out.println(buscado + ": " + notas.get(buscado));
            } else {
                System.out.println("No existe el alumno: " + buscado);
            }
        }
}
