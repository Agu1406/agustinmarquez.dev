package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Crea una clase HiloSaludo que extienda Thread, reciba un nombre y un saludo y los
 * imprima tres veces. Lanza dos hilos distintos y espera a que terminen.
 *
 * SOLUCIÓN: La clase interna sobrescribe run con un for de tres pasos. En main se crean dos
 * objetos, se arrancan con start y se espera con join.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_HiloExtendsThread_Resuelto {

    static class HiloSaludo extends Thread {
        private final String saludo;

        HiloSaludo(String nombre, String saludo) {
            super(nombre);
            this.saludo = saludo;
        }

        @Override
        public void run() {
            int paso;

            for (paso = 1; paso <= 3; paso++) {
                System.out.println(getName() + ": " + saludo + " " + paso);
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        HiloSaludo hiloUno;
        HiloSaludo hiloDos;

        hiloUno = new HiloSaludo("Hilo-A", "hola");
        hiloDos = new HiloSaludo("Hilo-B", "adios");
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();
        System.out.println("Fin de los dos hilos");
    }
}
