package ev3.ut7_persistenciajdbcapi.u04bdoo.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra == frente a equals con dos referencias al mismo objeto guardado.
 *
 * SOLUCION: Tras store, dos variables apuntan al mismo objeto.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E05_IdentidadObjeto_Resuelto {
    static class Etiqueta {
        String texto;

        Etiqueta(String texto) {
            this.texto = texto;
        }
    }
    public static void main(String[] args) {
        Etiqueta una;
        Etiqueta otra;
        java.util.Map<Integer, Etiqueta> mapa;
        mapa = new java.util.HashMap<>();
        una = new Etiqueta("A");
        mapa.put(1, una);
        otra = mapa.get(1);
        System.out.println("misma referencia (==): " + (una == otra));
        System.out.println("mismo texto (equals): " + una.texto.equals(otra.texto));
    }
}
