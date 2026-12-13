package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * OBJETIVO: Con el tipo de entrada JOVEN, usa un switch expresion sobre String para guardar el precio: NINO 5.0, JOVEN 8.5, ADULTO 12.0. Con otro tipo, escribe Tipo desconocido y el precio es 0.0. Muestra el precio.
 *
 *
 * SOLUCION: Si el tipo no es valido, se avisa y el precio queda en 0.0; si es valido, switch expresion con flechas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E38_PrecioEntradaYield_Resuelto {
    public static void main(String[] args) {
        String tipoEntrada;
        double precio;

        tipoEntrada = "JOVEN";
        if (tipoEntrada.equals("NINO") || tipoEntrada.equals("JOVEN") || tipoEntrada.equals("ADULTO")) {
            precio = switch (tipoEntrada) {
            case "NINO" -> 5.0;
            case "JOVEN" -> 8.5;
            case "ADULTO" -> 12.0;
            default -> 0.0;
            };
        } else {
            System.out.println("Tipo desconocido");
            precio = 0.0;
        }
        System.out.println("Precio: " + precio);
    }
}
