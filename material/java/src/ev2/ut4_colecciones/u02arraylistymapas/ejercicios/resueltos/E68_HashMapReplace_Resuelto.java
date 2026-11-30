package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: replace cambia el valor de una clave existente.
 *
 * SOLUCIÓN: replace no inserta si la clave falta.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E68_HashMapReplace_Resuelto {

    public static void main(String[] args) {
            HashMap<String, String> estados = new HashMap<>();
                    estados.put("pedido", "nuevo");
                    estados.replace("pedido", "enviado");
                    System.out.println(estados.get("pedido"));
        }
}
