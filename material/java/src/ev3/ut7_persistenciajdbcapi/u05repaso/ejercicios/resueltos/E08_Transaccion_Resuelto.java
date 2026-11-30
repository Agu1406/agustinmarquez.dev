package ev3.ut7_persistenciajdbcapi.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Simula commit/rollback en dos cuentas (como u03 E05).
 *
 * SOLUCION: Misma idea sin SQLException.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E08_Transaccion_Resuelto {

    public static void main(String[] args) {
        int cuentaA;
        int cuentaB;
        int antesA;
        int antesB;
        int movimiento;
        cuentaA = 100;
        cuentaB = 0;
        movimiento = 40;
        antesA = cuentaA;
        antesB = cuentaB;
        if (cuentaA >= movimiento) {
            cuentaA = cuentaA - movimiento;
            cuentaB = cuentaB + movimiento;
            System.out.println("COMMIT A=" + cuentaA + " B=" + cuentaB);
        } else {
            cuentaA = antesA;
            cuentaB = antesB;
            System.out.println("ROLLBACK");
        }
    }
}
