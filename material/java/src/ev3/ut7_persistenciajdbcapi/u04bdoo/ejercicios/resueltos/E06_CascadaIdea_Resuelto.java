package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Simula borrado en cascada: al quitar un Curso se quitan sus Alumno hijos del mapa.
 *
 * SOLUCION: Lista de hijos asociada al padre.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E06_CascadaIdea_Resuelto {
    static class Alumno {
        int id;

        Alumno(int id) {
            this.id = id;
        }
    }

    static class Curso {
        int id;
        java.util.List<Alumno> alumnos = new java.util.ArrayList<>();
    }

    static void borrarCursoEnCascada(java.util.Map<Integer, Curso> cursos, int idCurso) {
        Curso curso;
        Alumno alumno;
        curso = cursos.remove(idCurso);
        if (curso != null) {
            for (Alumno hijo : curso.alumnos) {
                alumno = hijo;
                System.out.println("Cascada: alumno " + alumno.id + " eliminado con el curso");
            }
        }
    }
    public static void main(String[] args) {
        java.util.Map<Integer, Curso> cursos;
        Curso curso;
        cursos = new java.util.HashMap<>();
        curso = new Curso();
        curso.id = 1;
        curso.alumnos.add(new Alumno(10));
        curso.alumnos.add(new Alumno(11));
        cursos.put(1, curso);
        borrarCursoEnCascada(cursos, 1);
    }
}
