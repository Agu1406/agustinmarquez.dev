package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;
import java.util.HashSet;

/**
 * OBJETIVO: Set de emails unicos y mapa email->dominio (parte tras @).
 *
 * SOLUCIÓN: Procesar cadenas al insertar en mapa.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E115_RepasoSetMapa_Resuelto {

    public static void main(String[] args) {
            HashSet<String> emails = new HashSet<>();
                    HashMap<String, String> dominios = new HashMap<>();
                    String correo;
                    int arroba;
                    emails.add("a@b.es");
                    emails.add("c@b.es");
                    for (String email : emails) {
                        arroba = email.indexOf('@');
                        if (arroba >= 0) {
                            correo = email.substring(0, arroba);
                            dominios.put(correo, email.substring(arroba + 1));
                        }
                    }
                    System.out.println(dominios);
        }
}
