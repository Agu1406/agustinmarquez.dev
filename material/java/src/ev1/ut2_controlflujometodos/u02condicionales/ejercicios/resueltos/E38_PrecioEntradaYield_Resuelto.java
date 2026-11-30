package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con el tipo de entrada JOVEN, usa un switch expresion sobre String para guardar el precio: NINO 5.0, JOVEN 8.5, ADULTO 12.0. Con otro tipo, escribe Tipo desconocido y el precio es 0.0. Muestra el precio.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Se hace switch sobre un {@code String}. La rama {@code default} abre un bloque, escribe el aviso y devuelve el valor con {@code yield}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E38_PrecioEntradaYield_Resuelto {
    public static void main(String[] args) {
        String tipoEntrada;
        double precio;

        tipoEntrada = "JOVEN";
        precio = switch (tipoEntrada) {
            case "NINO" -> 5.0;
            case "JOVEN" -> 8.5;
            case "ADULTO" -> 12.0;
            default -> {
                System.out.println("Tipo desconocido");
                yield 0.0;
            }
        };
        System.out.println("Precio: " + precio);
    }
}
