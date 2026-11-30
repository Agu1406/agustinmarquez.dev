/**
 * OBJETIVO: Commit y rollback en cuentas en memoria.
 *
 * SOLUCION: Restaurar saldos si falla.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

package ev3.ut7_persistenciajdbcapi.u03pooavanzado.ejercicios.resueltos;

public class E05_TransaccionIdea_Resuelto {
    static class Cuenta { int saldo; Cuenta(int s) { saldo = s; } }
    public static void main(String[] args) {
        Cuenta origen;
        Cuenta destino;
        int importe;
        int antesO;
        int antesD;
        boolean ok;
        origen = new Cuenta(50);
        destino = new Cuenta(10);
        importe = 30;
        System.out.println("autoCommit = false (simulacion)");
        antesO = origen.saldo;
        antesD = destino.saldo;
        ok = origen.saldo >= importe;
        if (ok) {
            origen.saldo -= importe;
            destino.saldo += importe;
            System.out.println("COMMIT: origen=" + origen.saldo + " destino=" + destino.saldo);
        } else {
            origen.saldo = antesO;
            destino.saldo = antesD;
            System.out.println("ROLLBACK");
        }
    }
}
