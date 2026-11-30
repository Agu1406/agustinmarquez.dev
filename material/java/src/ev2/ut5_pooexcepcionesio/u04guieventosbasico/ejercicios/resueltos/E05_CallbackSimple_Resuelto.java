package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Interfaz Callback con onExito; el servicio lo invoca al terminar.
 *
 * SOLUCION: Callback como interfaz funcional.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E05_CallbackSimple_Resuelto {
    interface Callback {
        void onExito(String mensaje);
    }

    static class DescargaSimulada {
        void ejecutar(Callback callback) {
            System.out.println("Descargando...");
            callback.onExito("Archivo listo");
        }
    }
    public static void main(String[] args) {
        DescargaSimulada descarga;
        descarga = new DescargaSimulada();
        descarga.ejecutar(msg -> System.out.println("Callback: " + msg));
    }
}
