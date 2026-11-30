package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U04_Estatico;

/**
 * Modelo Usuario.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Usuario {
    static final String PREFIJO = "ID";
    static int contador = 0;
    String id;

    Usuario() {
        contador++;
        this.id = PREFIJO + contador;
    }

    static int getContador() {
        return contador;
    }
}
