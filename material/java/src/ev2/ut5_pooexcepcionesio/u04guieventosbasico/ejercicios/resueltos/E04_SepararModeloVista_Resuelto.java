package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Modelo con contador; vista solo muestra; controlador enlaza.
 *
 * SOLUCION: Sin mezclar logica en la vista.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E04_SepararModeloVista_Resuelto {
    static class ModeloContador {
        private int valor;

        void incrementar() {
            valor = valor + 1;
        }

        int getValor() {
            return valor;
        }
    }

    static class VistaConsola {
        void mostrar(int valor) {
            System.out.println("Vista muestra: " + valor);
        }
    }
    public static void main(String[] args) {
        ModeloContador modelo;
        VistaConsola vista;
        modelo = new ModeloContador();
        vista = new VistaConsola();
        modelo.incrementar();
        vista.mostrar(modelo.getValor());
    }
}
