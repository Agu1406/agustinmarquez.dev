package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Repaso BDOO: store, retrieve y contraste con una fila SQL.
 *
 * SOLUCION: Usa mapa en memoria.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E10_RepasoBdoo_Resuelto {
    static class Nota {
        String texto;

        Nota(String texto) {
            this.texto = texto;
        }
    }
    public static void main(String[] args) {
        java.util.Map<Integer, Nota> bdoo;
        Nota nota;
        bdoo = new java.util.HashMap<>();
        nota = new Nota("Persistida");
        bdoo.put(1, nota);
        System.out.println("BDOO retrieve: " + bdoo.get(1).texto);
        System.out.println("SQL equivalente: SELECT texto FROM notas WHERE id = 1");
    }
}
