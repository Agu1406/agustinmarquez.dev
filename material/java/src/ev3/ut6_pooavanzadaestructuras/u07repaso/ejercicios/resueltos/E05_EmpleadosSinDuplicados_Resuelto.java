package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

/**
 * OBJETIVO: Crea la clase Empleado con dni y nombre. Sobrescribe equals y hashCode usando solo
 * el dni y comprueba con un HashSet que dos empleados con el mismo dni no se guardan dos veces.
 *
 * SOLUCIÓN: equals compara el dni y hashCode usa Objects.hash(dni). El HashSet descarta el
 * segundo empleado con dni repetido, por lo que size es 2.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_EmpleadosSinDuplicados_Resuelto {

    static class Empleado {
        private final String dni;
        private final String nombre;

        Empleado(String dni, String nombre) {
            this.dni = dni;
            this.nombre = nombre;
        }

        @Override
        public boolean equals(Object objeto) {
            Empleado otro;

            if (this == objeto) {
                return true;
            }
            if (objeto == null || getClass() != objeto.getClass()) {
                return false;
            }
            otro = (Empleado) objeto;
            return dni.equals(otro.dni);
        }

        @Override
        public int hashCode() {
            return Objects.hash(dni);
        }

        @Override
        public String toString() {
            return nombre + " (" + dni + ")";
        }
    }

    public static void main(String[] args) {
        Set<Empleado> plantilla;
        boolean anadido;

        plantilla = new HashSet<>();
        plantilla.add(new Empleado("11111111A", "Ana"));
        plantilla.add(new Empleado("22222222B", "Luis"));
        anadido = plantilla.add(new Empleado("11111111A", "Ana Lopez"));

        System.out.println("Se anadio el repetido: " + anadido);
        System.out.println("Empleados distintos: " + plantilla.size());
    }
}
