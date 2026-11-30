package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el caracter e, usa un switch expresion para guardar y mostrar Vocal abierta (a, e, o), Vocal cerrada (i, u) o No es vocal.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> El switch evalua un {@code char}. Las vocales abiertas y cerradas se agrupan con comas en cada rama.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E37_TipoDeVocalExpresion_Resuelto {
    public static void main(String[] args) {
        char letra;
        String tipo;

        letra = 'e';
        tipo = switch (letra) {
            case 'a', 'e', 'o' -> "Vocal abierta";
            case 'i', 'u' -> "Vocal cerrada";
            default -> "No es vocal";
        };
        System.out.println(tipo);
    }
}
