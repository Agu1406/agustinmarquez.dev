package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Declara un String con Lunes, copia la referencia, reasigna la variable original a
 * Martes y muestra las dos. Aclara en un comentario que cambia la referencia, no el objeto.
 *
 * SOLUCIÓN: La reasignacion hace que dia apunte a otro String. El objeto Lunes sigue intacto y
 * la copia lo sigue viendo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ReasignarVariable_Resuelto {
    public static void main(String[] args) {
        String dia = "Lunes";
        String copia = dia;

        dia = "Martes";
        // Cambia la referencia de dia; el objeto Lunes no se modifica
        System.out.println("dia: " + dia);
        System.out.println("copia: " + copia);
    }
}
