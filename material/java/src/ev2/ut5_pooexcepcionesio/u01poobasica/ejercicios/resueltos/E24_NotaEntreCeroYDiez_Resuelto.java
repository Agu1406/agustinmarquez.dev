package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Examen} con {@code nota} privada (double).
 * {@code setNota} solo acepta de 0 a 10. Añade el método {@code esAprobado} (nota mayor o
 * igual que 5). Prueba una nota válida y otra fuera de rango.
 *
 * SOLUCIÓN: El setter protege el rango. {@code esAprobado} usa el atributo privado desde
 * dentro de la clase. Con 7.5 aprueba, y el intento con 12 no cambia nada.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E24_NotaEntreCeroYDiez_Resuelto {

    static class Examen {
        private double nota;

        public double getNota() {
            return nota;
        }

        public void setNota(double nota) {
            if (nota >= 0 && nota <= 10) {
                this.nota = nota;
            }
        }

        public boolean esAprobado() {
            return nota >= 5;
        }
    }

    public static void main(String[] args) {
        Examen examen = new Examen();

        examen.setNota(7.5);
        examen.setNota(12);

        System.out.println("Nota: " + examen.getNota());
        System.out.println("Aprobado: " + examen.esAprobado());
    }
}
