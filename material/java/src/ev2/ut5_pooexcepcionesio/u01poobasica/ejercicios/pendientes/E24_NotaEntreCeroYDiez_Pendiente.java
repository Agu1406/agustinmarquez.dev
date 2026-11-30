package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.pendientes;

/**
 * OBJETIVO: Crea la clase {@code Examen} con {@code nota} privada (double).
 * {@code setNota} solo acepta de 0 a 10. Añade el método {@code esAprobado} (nota mayor o
 * igual que 5). Prueba una nota válida y otra fuera de rango.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E24_NotaEntreCeroYDiez_Pendiente {

    static class Examen {
        private double nota;

        public double getNota() {
            return nota;
        }

        public void setNota(double nota) {
            // TODO: aceptar solo de 0 a 10.
        }

        public boolean esAprobado() {
            // TODO: devolver true si nota >= 5.
            return false;
        }
    }

    public static void main(String[] args) {
        // TODO 1: crear un Examen.
        // TODO 2: poner la nota 7.5 y despues 12.
        // TODO 3: mostrar la nota y si esta aprobado.
    }
}
