package ev2.ut5_pooexcepcionesio.u04guieventosbasico.ejercicios.resueltos;

/**
 * OBJETIVO: Simula formulario con campos nombre y boton Enviar por teclado.
 *
 * SOLUCION: Scanner teclado lee nombre y el listener imprime envio.

 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */

public class E09_FormularioConcepto_Resuelto {
    static class FormularioConsola {
        java.util.function.Consumer<String> alEnviar;

        void enviar(String nombre) {
            if (alEnviar != null) {
                alEnviar.accept(nombre);
            }
        }
    }
    public static void main(String[] args) {
        java.util.Scanner teclado;
        FormularioConsola formulario;
        String nombre;
        teclado = new java.util.Scanner(System.in);
        formulario = new FormularioConsola();
        formulario.alEnviar = n -> System.out.println("Enviado: " + n);
        System.out.print("Nombre: ");
        nombre = teclado.nextLine();
        formulario.enviar(nombre);
    }
}
