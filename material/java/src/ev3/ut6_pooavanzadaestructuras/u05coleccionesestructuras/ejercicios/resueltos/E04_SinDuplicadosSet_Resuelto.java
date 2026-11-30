package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.LinkedHashSet;
import java.util.Set;

/**
 * OBJETIVO: Dado un array de correos con repetidos, guarda solo los distintos respetando el
 * orden de llegada y cuenta cuantos duplicados se han descartado.
 *
 * SOLUCIÓN: Un LinkedHashSet respeta el orden. El metodo add devuelve false cuando el elemento
 * ya existe, y en ese caso se suma uno al contador de duplicados.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_SinDuplicadosSet_Resuelto {

    public static void main(String[] args) {
        String[] correos;
        Set<String> unicos;
        int duplicados;

        correos = new String[]{"a@mail.es", "b@mail.es", "a@mail.es", "c@mail.es", "b@mail.es"};
        unicos = new LinkedHashSet<>();
        duplicados = 0;

        for (String correo : correos) {
            if (!unicos.add(correo)) {
                duplicados++;
            }
        }

        System.out.println("Correos unicos: " + unicos);
        System.out.println("Duplicados descartados: " + duplicados);
    }
}
