package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * OBJETIVO: Con la opcion 2, usa un switch expresion para guardar Nuevo archivo, Abrir archivo, Guardar o Salir. En la opcion 2 escribe antes Abriendo selector. Otra opcion: Opcion invalida. Muestra el texto.
 *
 *
 * SOLUCION: Con opcion 2 se imprime el aviso antes del switch; cada rama devuelve el texto con flecha.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_MenuConYield_Resuelto {
    public static void main(String[] args) {
        int opcion;
        String texto;

        opcion = 2;
        if (opcion == 2) {
            System.out.println("Abriendo selector");
        }
        texto = switch (opcion) {
            case 1 -> "Nuevo archivo";
            case 2 -> "Abrir archivo";
            case 3 -> "Guardar";
            case 4 -> "Salir";
            default -> "Opcion invalida";
        };
        System.out.println(texto);
    }
}
