package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con la opcion 2, usa un switch expresion para guardar Nuevo archivo, Abrir archivo, Guardar o Salir. En la opcion 2 escribe antes Abriendo selector. Otra opcion: Opcion invalida. Muestra el texto.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> La rama del 2 usa un bloque con {@code yield}: primero escribe el aviso y luego devuelve el texto. El resto de ramas devuelven el valor directamente.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E40_MenuConYield_Resuelto {
    public static void main(String[] args) {
        int opcion;
        String texto;

        opcion = 2;
        texto = switch (opcion) {
            case 1 -> "Nuevo archivo";
            case 2 -> {
                System.out.println("Abriendo selector");
                yield "Abrir archivo";
            }
            case 3 -> "Guardar";
            case 4 -> "Salir";
            default -> "Opcion invalida";
        };
        System.out.println(texto);
    }
}
