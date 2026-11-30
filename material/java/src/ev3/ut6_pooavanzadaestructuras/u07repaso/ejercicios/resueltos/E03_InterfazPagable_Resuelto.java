package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Crea la interfaz Pagable con importe(). Haz que Empleado (salario mensual) y
 * Factura (base mas IVA del 21 por ciento) la implementen. Suma lo que hay que pagar en total
 * de una {@code List<Pagable>}.
 *
 * SOLUCIÓN: Dos clases sin relacion de herencia comparten el contrato Pagable. La lista guarda
 * ambos tipos y un for-each acumula importe().
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_InterfazPagable_Resuelto {

    interface Pagable {
        double importe();
    }

    static class Empleado implements Pagable {
        private final double salarioMensual;

        Empleado(double salarioMensual) {
            this.salarioMensual = salarioMensual;
        }

        @Override
        public double importe() {
            return salarioMensual;
        }
    }

    static class Factura implements Pagable {
        private final double base;

        Factura(double base) {
            this.base = base;
        }

        @Override
        public double importe() {
            return base * 1.21;
        }
    }

    public static void main(String[] args) {
        List<Pagable> pagos;
        double total;

        pagos = new ArrayList<>();
        pagos.add(new Empleado(1800));
        pagos.add(new Factura(200));
        pagos.add(new Empleado(2100));
        total = 0;

        for (Pagable pago : pagos) {
            total += pago.importe();
        }

        System.out.println("Total a pagar: " + String.format("%.2f", total));
    }
}
