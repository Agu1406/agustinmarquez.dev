package ev3.ut6_pooavanzadaestructuras.u01herencia.ejercicios.resueltos;

/**
 * OBJETIVO: Muestra que protected es visible en la subclase y private no.
 *
 * SOLUCIÓN: Campo protected usado en metodo de subclase.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_ProtectedVsPrivate_Resuelto {
    public static void main(String[] args) {
        Hija hija = new Hija();
        System.out.println(hija.leerProtegido());
    }

    static class Padre {
        protected String visible;
        private String oculto;
        visible = "ok";
        oculto = "secret";
        String getOculto() { return oculto; }
    }

    static class Hija extends Padre {
        String leerProtegido() {
            return visible + " / " + getOculto();
        }
    }
}
