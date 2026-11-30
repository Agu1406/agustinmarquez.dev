package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre los meses 1..12 y muestra su estacion con switch (diciembre, enero y febrero = Invierno).
 *
 * SOLUCIÓN: Un while recorre los meses; un switch con varios valores por caso agrupa los meses de cada estacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E15_WhileConSwitchEstaciones_Resuelto {

    public static void main(String[] args) {
        int mes;

        mes = 1;
        while (mes <= 12) {
            switch (mes) {
                case 12, 1, 2 -> System.out.println("Mes " + mes + ": Invierno");
                case 3, 4, 5 -> System.out.println("Mes " + mes + ": Primavera");
                case 6, 7, 8 -> System.out.println("Mes " + mes + ": Verano");
                case 9, 10, 11 -> System.out.println("Mes " + mes + ": Otono");
                default -> System.out.println("Mes invalido");
            }
            mes++;
        }
    }
}
