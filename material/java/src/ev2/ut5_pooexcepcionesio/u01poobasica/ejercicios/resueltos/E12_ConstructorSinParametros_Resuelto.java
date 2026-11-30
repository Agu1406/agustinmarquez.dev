package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea una clase {@code Configuracion} con {@code idioma} (String),
 * {@code volumen} (int) y {@code modoOscuro} (boolean). Su constructor sin parámetros
 * debe dar los valores por defecto "es", 50 y true. Crea un objeto y muéstralos.
 *
 * SOLUCIÓN: Un constructor sin parámetros inicializa el objeto con valores fijos. Así
 * {@code new Configuracion()} ya sale listo para usar con idioma es, volumen 50 y modo
 * oscuro activo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_ConstructorSinParametros_Resuelto {

    static class Configuracion {
        String idioma;
        int volumen;
        boolean modoOscuro;

        Configuracion() {
            this.idioma = "es";
            this.volumen = 50;
            this.modoOscuro = true;
        }
    }

    public static void main(String[] args) {
        Configuracion configuracion = new Configuracion();

        System.out.println("Idioma: " + configuracion.idioma);
        System.out.println("Volumen: " + configuracion.volumen);
        System.out.println("Modo oscuro: " + configuracion.modoOscuro);
    }
}
