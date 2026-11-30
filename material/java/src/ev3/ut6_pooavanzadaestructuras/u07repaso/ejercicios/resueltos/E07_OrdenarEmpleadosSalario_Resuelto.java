package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * OBJETIVO: Ordena una lista de empleados por salario descendente y, si empatan, por nombre
 * ascendente. Usa Comparator con thenComparing.
 *
 * SOLUCIÓN: list.sort con
 * Comparator.comparingDouble(Empleado::getSalario).reversed().thenComparing(Empleado::getNombre)
 * y un for-each para mostrar el resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_OrdenarEmpleadosSalario_Resuelto {

    static class Empleado {
        private final String nombre;
        private final double salario;

        Empleado(String nombre, double salario) {
            this.nombre = nombre;
            this.salario = salario;
        }

        String getNombre() {
            return nombre;
        }

        double getSalario() {
            return salario;
        }
    }

    public static void main(String[] args) {
        List<Empleado> empleados;

        empleados = new ArrayList<>();
        empleados.add(new Empleado("Marta", 2000));
        empleados.add(new Empleado("Luis", 2500));
        empleados.add(new Empleado("Ana", 2000));
        empleados.add(new Empleado("Pedro", 1800));

        empleados.sort(Comparator.comparingDouble(Empleado::getSalario).reversed().thenComparing(Empleado::getNombre));

        for (Empleado empleado : empleados) {
            System.out.println(empleado.getNombre() + " - " + empleado.getSalario());
        }
    }
}
